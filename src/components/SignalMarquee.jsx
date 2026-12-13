import { useEffect, useRef } from 'react';
import { Cpu, Network, Radio, Server, ShieldCheck, Wifi } from 'lucide-react';

const MARQUEE_ITEMS = [
  { label: 'Fiber Optik & FTTH', Icon: Network },
  { label: 'OTDR · OLS · OPM', Icon: Radio },
  { label: 'Cisco CCNA Certified', Icon: ShieldCheck },
  { label: 'MikroTik & VLAN Routing', Icon: Wifi },
  { label: 'Linux Debian Server', Icon: Server },
  { label: 'IoT · LoRa & MQTT', Icon: Cpu },
];

export default function SignalMarquee() {
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let offset = 0;
    let lastTime = performance.now();
    let halfWidth = track.scrollWidth / 2;
    let rafId = null;

    const updateMetrics = () => {
      if (trackRef.current) {
        halfWidth = trackRef.current.scrollWidth / 2;
      }
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && halfWidth > 0) {
        offset += 44 * dt;
        if (offset >= halfWidth) {
          offset -= halfWidth;
        }
        track.style.transform = `translate3d(-${offset.toFixed(2)}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', updateMetrics);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateMetrics);
    };
  }, []);

  const handleMouseEnter = () => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      pausedRef.current = true;
    }
  };

  const handleMouseLeave = () => {
    pausedRef.current = false;
  };

  return (
    <div
      className="signal-marquee-wrap"
      aria-label="Ringkasan kompetensi teknis"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={trackRef} className="signal-marquee-track">
        {repeated.map(({ label, Icon }, idx) => (
          <span className="signal-marquee-item glass-pill" key={`${label}-${idx}`}>
            <Icon size={15} color="#FB7185" />
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
