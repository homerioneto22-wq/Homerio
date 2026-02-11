import { Pencil, Trash2 } from "lucide-react";
import type { ActivityEntry } from "@/types/equipment";
import { Button } from "@/components/ui/button";

interface ActivityTableProps {
  data: ActivityEntry[];
  onEdit: (entry: ActivityEntry) => void;
  onDelete: (id: string) => void;
}

const statusLabel: Record<ActivityEntry["status"], string> = {
  pendente: "Pendente",
  em_andamento: "Em Andamento",
  concluido: "Concluído",
};

const statusClass: Record<ActivityEntry["status"], string> = {
  pendente: "status-badge-pending",
  em_andamento: "status-badge-active",
  concluido: "status-badge-done",
};

const ActivityTable = ({ data, onEdit, onDelete }: ActivityTableProps) => {
  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="table-header-cell text-left">Data</th>
              <th className="table-header-cell text-left">Equipe</th>
              <th className="table-header-cell text-left">Integrantes</th>
              <th className="table-header-cell text-left">Subestação</th>
              <th className="table-header-cell text-left">Alimentador</th>
              <th className="table-header-cell text-left">Equipamento</th>
              <th className="table-header-cell text-left">Atividade Programada</th>
              <th className="table-header-cell text-left">Horário</th>
              <th className="table-header-cell text-left">Obs.</th>
              <th className="table-header-cell text-center">Status</th>
              <th className="table-header-cell text-center">Ações</th>
            </tr>
          </thead>
          <tbody>
            {data.map((entry) => (
              <tr
                key={entry.id}
                className="table-row-alt border-b border-border hover:bg-muted/50 transition-colors"
              >
                <td className="px-4 py-3 text-xs whitespace-nowrap">
                  {entry.data ? new Date(entry.data + "T00:00:00").toLocaleDateString("pt-BR") : "—"}
                </td>
                <td className="px-4 py-3 font-mono text-xs font-medium">
                  {entry.equipe}
                </td>
                <td className="px-4 py-3">{entry.integrantes}</td>
                <td className="px-4 py-3 font-mono text-xs">{entry.subestacao}</td>
                <td className="px-4 py-3 font-mono text-xs">{entry.alimentador}</td>
                <td className="px-4 py-3 font-mono text-xs">{entry.equipamento}</td>
                <td className="px-4 py-3 max-w-[220px]">
                  <span className="line-clamp-1">{entry.atividadeProgramada}</span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-xs">
                  {entry.horarioPrevisto}
                </td>
                <td className="px-4 py-3 text-xs text-muted-foreground">
                  {entry.observacao}
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={statusClass[entry.status]}>
                    {statusLabel[entry.status]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onEdit(entry)}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => onDelete(entry.id)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={11} className="px-4 py-12 text-center text-muted-foreground">
                  Nenhuma atividade registrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityTable;
