import { Smartphone, Globe, MessageCircle, CreditCard, ShieldCheck } from "lucide-react";

const MAP = {
  Smartphone,
  Globe,
  MessageCircle,
  CreditCard,
  ShieldCheck,
};

export default function ModuleIcon({ name, className = "w-8 h-8" }) {
  const Icon = MAP[name] || Smartphone;
  return <Icon className={className} />;
}
