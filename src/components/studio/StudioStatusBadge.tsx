import { Circle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { STUDIO_STATUS_LABEL, type StudioStatus } from "@/data/studios";

const statusTone: Record<StudioStatus, "success" | "warning" | "muted"> = {
  disponivel: "success",
  "ultimas-unidades": "warning",
  indisponivel: "muted",
};

/** Selo de disponibilidade (rotulo + icone, nao depende so de cor). */
export function StudioStatusBadge({ status }: { status: StudioStatus }) {
  return (
    <Badge
      tone={statusTone[status]}
      icon={<Circle className="h-2.5 w-2.5 fill-current" aria-hidden="true" />}
    >
      {STUDIO_STATUS_LABEL[status]}
    </Badge>
  );
}
