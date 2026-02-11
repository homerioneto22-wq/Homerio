import { ClipboardList, Clock, CheckCircle2, AlertTriangle } from "lucide-react";
import type { ActivityEntry } from "@/types/equipment";

interface StatsBarProps {
  data: ActivityEntry[];
}

const StatsBar = ({ data }: StatsBarProps) => {
  const total = data.length;
  const pendentes = data.filter((d) => d.status === "pendente").length;
  const emAndamento = data.filter((d) => d.status === "em_andamento").length;
  const concluidos = data.filter((d) => d.status === "concluido").length;

  const stats = [
    { label: "Total", value: total, icon: ClipboardList, color: "text-primary" },
    { label: "Pendentes", value: pendentes, icon: AlertTriangle, color: "text-warning" },
    { label: "Em Andamento", value: emAndamento, icon: Clock, color: "text-info" },
    { label: "Concluídos", value: concluidos, icon: CheckCircle2, color: "text-success" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="stat-card">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">
              {stat.label}
            </span>
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
          </div>
          <span className="text-2xl font-bold">{stat.value}</span>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
