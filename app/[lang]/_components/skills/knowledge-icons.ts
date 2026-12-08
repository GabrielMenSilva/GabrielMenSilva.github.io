import { createElement } from "react";
import {
  Binary,
  Boxes,
  Database,
  FlaskConical,
  GitBranch,
  Headset,
  Kanban,
  LayoutGrid,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  Telescope,
  Users,
  Webhook,
  type LucideIcon,
} from "lucide-react";

/** Ícone de cada competência, pelo `id` do conteúdo (igual em pt e en). */
const KNOWLEDGE_ICONS: Record<string, LucideIcon> = {
  oop: Boxes,
  sql: Database,
  "rest-apis": Webhook,
  algorithms: Binary,
  agile: Kanban,
  testing: FlaskConical,
  git: GitBranch,
  "it-support": Headset,
  "microsoft-365": LayoutGrid,
  discipline: ShieldCheck,
  teamwork: Users,
  communication: MessagesSquare,
  curiosity: Telescope,
};

type KnowledgeIconProps = {
  /** `id` da competência no conteúdo. */
  id: string;
  className?: string;
};

/**
 * Ícone decorativo da competência; uma competência nova sem ícone mapeado ganha um genérico.
 * É um componente fixo (não devolve um componente novo a cada render).
 */
export function KnowledgeIcon({ id, className }: KnowledgeIconProps) {
  return createElement(KNOWLEDGE_ICONS[id] ?? Sparkles, { className, "aria-hidden": true });
}
