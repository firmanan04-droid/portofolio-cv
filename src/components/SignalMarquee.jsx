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
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="signal-marquee-wrap" aria-label="Ringkasan kompetensi teknis">
      <div className="signal-marquee-track">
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
