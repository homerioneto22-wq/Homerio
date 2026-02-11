import { useState } from "react";
import { Plus, Search, Download, Filter, X } from "lucide-react";
import * as XLSX from "xlsx";
import Header from "@/components/Header";
import StatsBar from "@/components/StatsBar";
import ActivityTable from "@/components/ActivityTable";
import ActivityFormDialog from "@/components/ActivityFormDialog";
import ObservacoesGerais from "@/components/ObservacoesGerais";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ActivityEntry } from "@/types/equipment";
import { MOCK_DATA } from "@/types/equipment";

const statusLabel: Record<ActivityEntry["status"], string> = {
  pendente: "Pendente",
  em_andamento: "Em Andamento",
  concluido: "Concluído",
};

const Index = () => {
  const [data, setData] = useState<ActivityEntry[]>(MOCK_DATA);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editEntry, setEditEntry] = useState<ActivityEntry | null>(null);
  const [search, setSearch] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("todos");
  const [filterEquipe, setFilterEquipe] = useState("todas");
  const [showFilters, setShowFilters] = useState(false);

  const equipes = [...new Set(data.map((d) => d.equipe))];

  const filtered = data.filter((entry) => {
    if (filterDate && entry.data !== filterDate) return false;
    if (filterStatus !== "todos" && entry.status !== filterStatus) return false;
    if (filterEquipe !== "todas" && entry.equipe !== filterEquipe) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        entry.equipe.toLowerCase().includes(q) ||
        entry.integrantes.toLowerCase().includes(q) ||
        entry.subestacao.toLowerCase().includes(q) ||
        entry.equipamento.toLowerCase().includes(q) ||
        entry.atividadeProgramada.toLowerCase().includes(q) ||
        entry.observacao.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const hasActiveFilters = filterDate || filterStatus !== "todos" || filterEquipe !== "todas";

  const clearFilters = () => {
    setFilterDate("");
    setFilterStatus("todos");
    setFilterEquipe("todas");
  };

  const handleExport = () => {
    const rows = filtered.map((e) => ({
      Data: e.data ? new Date(e.data + "T00:00:00").toLocaleDateString("pt-BR") : "",
      Equipe: e.equipe,
      Integrantes: e.integrantes,
      Subestação: e.subestacao,
      Alimentador: e.alimentador,
      Equipamento: e.equipamento,
      "Atividade Programada": e.atividadeProgramada,
      "Horário Previsto": e.horarioPrevisto,
      Observação: e.observacao,
      Status: statusLabel[e.status],
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Atividades");
    XLSX.writeFile(wb, "atividades.xlsx");
  };

  const handleSave = (entry: Omit<ActivityEntry, "id"> & { id?: string }) => {
    if (entry.id) {
      setData((prev) =>
        prev.map((d) => (d.id === entry.id ? (entry as ActivityEntry) : d))
      );
    } else {
      setData((prev) => [
        ...prev,
        { ...entry, id: crypto.randomUUID() } as ActivityEntry,
      ]);
    }
    setEditEntry(null);
  };

  const handleEdit = (entry: ActivityEntry) => {
    setEditEntry(entry);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setData((prev) => prev.filter((d) => d.id !== id));
  };

  const handleNew = () => {
    setEditEntry(null);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <StatsBar data={data} />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">Atividades do Dia</h2>
            <p className="text-sm text-muted-foreground">
              Planejamento diário de atividades das equipes de equipamentos
            </p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button
              variant={showFilters ? "secondary" : "outline"}
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
              className="shrink-0 relative"
            >
              <Filter className="w-4 h-4" />
              {hasActiveFilters && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-primary rounded-full" />
              )}
            </Button>
            <Button variant="outline" size="icon" onClick={handleExport} className="shrink-0" title="Exportar Excel">
              <Download className="w-4 h-4" />
            </Button>
            <Button onClick={handleNew} className="gap-2 shrink-0">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Nova Atividade</span>
            </Button>
          </div>
        </div>

        {showFilters && (
          <div className="glass-card p-4 flex flex-col sm:flex-row items-end gap-3">
            <div className="space-y-1.5 flex-1 w-full sm:w-auto">
              <label className="text-xs font-medium text-muted-foreground">Data</label>
              <Input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
              />
            </div>
            <div className="space-y-1.5 flex-1 w-full sm:w-auto">
              <label className="text-xs font-medium text-muted-foreground">Status</label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="pendente">Pendente</SelectItem>
                  <SelectItem value="em_andamento">Em Andamento</SelectItem>
                  <SelectItem value="concluido">Concluído</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5 flex-1 w-full sm:w-auto">
              <label className="text-xs font-medium text-muted-foreground">Equipe</label>
              <Select value={filterEquipe} onValueChange={setFilterEquipe}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas</SelectItem>
                  {equipes.map((eq) => (
                    <SelectItem key={eq} value={eq}>{eq}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1 shrink-0">
                <X className="w-3.5 h-3.5" />
                Limpar
              </Button>
            )}
          </div>
        )}

        <ActivityTable
          data={filtered}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <ObservacoesGerais />
      </main>

      <ActivityFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSave={handleSave}
        editEntry={editEntry}
      />
    </div>
  );
};

export default Index;
