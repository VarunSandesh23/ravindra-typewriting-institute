import { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import { INSTITUTE_CONTACT } from '../data/institute';
import { typewriterAudio } from '../utils/sound';

const KEY_LABELS = ['A', 'S', 'D', 'F', 'J', 'K', 'L', 'R', 'T', '⏎', '45', 'WPM', 'C', 'E', 'Z'];
const KEY_COLORS = ['#141210', '#D92B1E', '#F2B705', '#135E3A', '#1D4ED8', '#F5EFE1'];

export function PhysicsFooter() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const addKeyRef = useRef<((x?: number) => void) | null>(null);

  useEffect(() => {
    const container = sceneRef.current;
    if (!container) return;

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 360;

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.15 },
    });
    engineRef.current = engine;

    const ground = Matter.Bodies.rectangle(width / 2, height + 24, width + 200, 48, { isStatic: true });
    const leftWall = Matter.Bodies.rectangle(-30, height / 2, 60, height * 3, { isStatic: true });
    const rightWall = Matter.Bodies.rectangle(width + 30, height / 2, 60, height * 3, { isStatic: true });
    Matter.Composite.add(engine.world, [ground, leftWall, rightWall]);

    interface KeyNode {
      body: Matter.Body;
      el: HTMLDivElement;
    }
    const nodes: KeyNode[] = [];

    const spawnKey = (x?: number) => {
      if (nodes.length > 26) {
        const old = nodes.shift()!;
        Matter.Composite.remove(engine.world, old.body);
        old.el.remove();
      }
      const radius = width < 640 ? 22 : 28;
      const minX = radius + 24;
      const maxX = Math.max(minX + 40, width - radius - 24);
      const rawX = x ?? minX + Math.random() * (maxX - minX);
      const startX = Math.max(minX, Math.min(maxX, rawX));
      const startY = -radius * 2 - Math.random() * 90;
      const body = Matter.Bodies.circle(startX, startY, radius, {
        restitution: 0.56,
        friction: 0.2,
        frictionAir: 0.012,
        density: 0.0022,
      });
      Matter.Body.setVelocity(body, { x: (Math.random() - 0.5) * 2.2, y: 1.5 });
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.2);
      Matter.Composite.add(engine.world, body);

      const color = KEY_COLORS[Math.floor(Math.random() * KEY_COLORS.length)];
      const label = KEY_LABELS[Math.floor(Math.random() * KEY_LABELS.length)];
      const textColor = color === '#F2B705' || color === '#F5EFE1' ? '#141210' : '#F5EFE1';

      const el = document.createElement('div');
      el.className = 'absolute top-0 left-0 rounded-full flex items-center justify-center font-mono font-bold select-none pointer-events-none border-[3px] border-[#C9C2B5] shadow-xl';
      el.style.width = `${radius * 2}px`;
      el.style.height = `${radius * 2}px`;
      el.style.backgroundColor = color;
      el.style.color = textColor;
      el.style.fontSize = label.length > 1 ? '11px' : '18px';
      el.style.willChange = 'transform';
      el.style.transform = `translate3d(${startX - radius}px, ${startY - radius}px, 0)`;
      el.textContent = label;
      container.appendChild(el);
      nodes.push({ body, el });
    };

    addKeyRef.current = spawnKey;

    // Initial rain of vintage round keycaps
    const count = width < 640 ? 10 : 16;
    for (let i = 0; i < count; i++) {
      window.setTimeout(() => spawnKey(), i * 110);
    }

    let rafId = 0;
    const step = () => {
      Matter.Engine.update(engine, 1000 / 60);
      for (const n of nodes) {
        const r = (n.body.circleRadius || 28);
        n.el.style.transform = `translate3d(${n.body.position.x - r}px, ${n.body.position.y - r}px, 0) rotate(${n.body.angle}rad)`;
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      nodes.forEach((n) => n.el.remove());
      Matter.Engine.clear(engine);
    };
  }, []);

  return (
    <footer className="relative bg-[#E8D9BF] text-[#141210] overflow-hidden paper-grain">
      {/* Interactive physics stage with giant extruded 3D RAVINDRA letters */}
      <div
        ref={sceneRef}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          addKeyRef.current?.(e.clientX - rect.left);
          typewriterAudio.keyClack(0.9 + Math.random() * 0.3);
        }}
        className="relative h-[300px] sm:h-[380px] flex items-center justify-center cursor-pointer overflow-hidden"
        title="Click anywhere to drop more keycaps"
      >
        <div
          className="poster-type select-none text-center pointer-events-none leading-none"
          style={{
            fontSize: 'clamp(4rem, 16.5vw, 15.5rem)',
            color: '#D92B1E',
            textShadow:
              '0 3px 0 #A81E14, 0 6px 0 #8F1810, 0 9px 0 #76120B, 0 12px 0 #5E0D08, 0 22px 30px rgba(20,18,16,0.35)',
          }}
        >
          RAVINDRA
        </div>

        <span className="absolute top-4 right-5 font-mono text-[10px] uppercase tracking-widest bg-[#141210] text-[#F2B705] px-3 py-1 rounded-full pointer-events-none">
          Click to drop keys
        </span>
      </div>

      {/* Bottom info strip */}
      <div className="border-t-2 border-[#141210] bg-[#141210] text-[#F5EFE1]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs">
          <div>
            <strong className="text-[#F2B705]">{INSTITUTE_CONTACT.name}</strong>
            <span className="block sm:inline sm:ml-3 opacity-75">
              Mon – Sat • 06:30 AM – 08:00 PM •{' '}
              <a
                href={`https://wa.me/${INSTITUTE_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5EFE1] underline hover:text-[#F2B705]"
              >
                {INSTITUTE_CONTACT.phoneDisplay}
              </a>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 opacity-85">
            <a href="#machine" className="hover:text-[#F2B705] transition-colors">Anatomy</a>
            <a href="#syllabus" className="hover:text-[#F2B705] transition-colors">Syllabus</a>
            <a href="#speed-test" className="hover:text-[#F2B705] transition-colors">Speed Test</a>
            <a href="#batches" className="hover:text-[#F2B705] transition-colors">Batches</a>
            <a href="#enroll" className="text-[#F2B705] font-bold hover:underline">Enroll →</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
