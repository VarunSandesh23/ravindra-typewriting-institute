// Vercel Serverless Function: POST /api/inquiry
// Free-first instant delivery to the institute owner's phone/email when deployed on Vercel.
// Configure any combination of these env vars in Vercel Dashboard -> Settings -> Environment Variables:
//   NTFY_TOPIC        (100% free instant push notification to Android/iOS via ntfy app)
//   WEB3FORMS_KEY     (100% free email delivery to your inbox via web3forms.com)
//   FAST2SMS_API_KEY  (optional paid Indian carrier SMS to 9014715198 via fast2sms.com)
//   OWNER_PHONE       (defaults to 9014715198)

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const goal = String(body.goal || '').trim();
    const batch = String(body.batch || '').trim();
    const courses = Array.isArray(body.courses) ? body.courses.join(', ') : '';
    const estimatedFee = body.estimatedFee ? `₹${body.estimatedFee}` : '';
    const message = String(body.message || '').trim();
    const ownerPhone = process.env.OWNER_PHONE || '9014715198';

    if (!name || !phone) {
      return res.status(400).json({ ok: false, error: 'Name and phone are required' });
    }

    const summaryLines = [
      `New inquiry — Ravindra Typewriting Institute`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      goal ? `Goal: ${goal}` : '',
      batch ? `Batch: ${batch}` : '',
      courses ? `Courses: ${courses} (${estimatedFee})` : '',
      message ? `Message: ${message}` : '',
    ].filter(Boolean);
    const summary = summaryLines.join('\n');

    const deliveredVia: string[] = [];
    const errors: string[] = [];

    // 1. Free instant phone push notification via ntfy.sh
    if (process.env.NTFY_TOPIC) {
      try {
        const r = await fetch(`https://ntfy.sh/${encodeURIComponent(process.env.NTFY_TOPIC)}`, {
          method: 'POST',
          headers: {
            Title: `New Student Inquiry: ${name}`,
            Priority: 'high',
            Tags: 'memo,telephone_receiver',
          },
          body: summary,
        });
        if (r.ok) deliveredVia.push('ntfy');
        else errors.push(`ntfy HTTP ${r.status}`);
      } catch (e: any) {
        errors.push(`ntfy: ${e?.message || 'error'}`);
      }
    }

    // 2. Free email delivery via Web3Forms
    if (process.env.WEB3FORMS_KEY) {
      try {
        const r = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: process.env.WEB3FORMS_KEY,
            subject: `New Inquiry: ${name} (${phone}) — Ravindra Typewriting`,
            from_name: 'Ravindra Institute Website',
            name,
            phone,
            goal,
            batch,
            courses: courses || 'Not specified',
            estimatedFee: estimatedFee || '-',
            message: message || '-',
          }),
        });
        if (r.ok) deliveredVia.push('email');
        else errors.push(`web3forms HTTP ${r.status}`);
      } catch (e: any) {
        errors.push(`web3forms: ${e?.message || 'error'}`);
      }
    }

    // 3. Optional real carrier SMS to 9014715198 via Fast2SMS (requires API key + credits)
    if (process.env.FAST2SMS_API_KEY) {
      try {
        const r = await fetch('https://www.fast2sms.com/dev/bulkV2', {
          method: 'POST',
          headers: {
            authorization: process.env.FAST2SMS_API_KEY,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            route: 'q',
            message: `Ravindra Inquiry: ${name} (${phone}) | ${goal} | ${batch}${message ? ` | ${message}` : ''}`.slice(0, 160),
            numbers: ownerPhone,
          }),
        });
        if (r.ok) deliveredVia.push('sms');
        else errors.push(`fast2sms HTTP ${r.status}`);
      } catch (e: any) {
        errors.push(`fast2sms: ${e?.message || 'error'}`);
      }
    }

    return res.status(200).json({
      ok: true,
      deliveredVia,
      configured: deliveredVia.length > 0,
      errors: errors.length ? errors : undefined,
    });
  } catch (err: any) {
    return res.status(500).json({ ok: false, error: err?.message || 'Server error' });
  }
}
