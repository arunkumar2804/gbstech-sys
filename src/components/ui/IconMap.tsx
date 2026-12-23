import {
  Cloud,
  Compass,
  Cpu,
  Code2,
  Database,
  Globe,
  Layers,
  Lock,
  ShieldCheck,
  Terminal,
  Users,
  Workflow,
  type LucideProps,
} from "lucide-react";
import type { IconKey } from "@/data/site-content";

const ICON_MAP = {
  cloud: Cloud,
  database: Database,
  shield: ShieldCheck,
  terminal: Terminal,
  code: Code2,
  compass: Compass,
  users: Users,
  layers: Layers,
  cpu: Cpu,
  workflow: Workflow,
  lock: Lock,
  globe: Globe,
} as const;

interface DomainIconProps extends LucideProps {
  name: IconKey;
}

export function DomainIcon({ name, className = "h-5 w-5", ...props }: DomainIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon aria-hidden="true" className={className} {...props} />;
}
