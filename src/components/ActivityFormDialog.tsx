import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ActivityEntry } from "@/types/equipment";

interface ActivityFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (entry: Omit<ActivityEntry, "id"> & { id?: string }) => void;
  editEntry?: ActivityEntry | null;
}

const emptyForm = {
  data: new Date().toISOString().slice(0, 10),
  equipe: "",
  integrantes: "",
  subestacao: "",
  alimentador: "",
  equipamento: "",
  atividadeProgramada: "",
  horarioPrevisto: "",
  observacao: "",
  status: "pendente" as ActivityEntry["status"],
};

const ActivityFormDialog = ({
  open,
  onOpenChange,
  onSave,
  editEntry,
}: ActivityFormDialogProps) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editEntry) {
      setForm({
        data: editEntry.data || new Date().toISOString().slice(0, 10),
        equipe: editEntry.equipe,
        integrantes: editEntry.integrantes,
        subestacao: editEntry.subestacao,
        alimentador: editEntry.alimentador,
        equipamento: editEntry.equipamento,
        atividadeProgramada: editEntry.atividadeProgramada,
        horarioPrevisto: editEntry.horarioPrevisto,
        observacao: editEntry.observacao,
        status: editEntry.status,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editEntry, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(editEntry ? { ...form, id: editEntry.id } : form);
    onOpenChange(false);
  };

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {editEntry ? "Editar Atividade" : "Nova Atividade"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="data">Data</Label>
            <Input
              id="data"
              type="date"
              value={form.data}
              onChange={(e) => update("data", e.target.value)}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="equipe">Equipe</Label>
              <Input
                id="equipe"
                value={form.equipe}
                onChange={(e) => update("equipe", e.target.value)}
                placeholder="THE-EQP001"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="integrantes">Integrantes</Label>
              <Input
                id="integrantes"
                value={form.integrantes}
                onChange={(e) => update("integrantes", e.target.value)}
                placeholder="Nome e Nome"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="subestacao">Subestação</Label>
              <Input
                id="subestacao"
                value={form.subestacao}
                onChange={(e) => update("subestacao", e.target.value)}
                placeholder="CPM"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="alimentador">Alimentador</Label>
              <Input
                id="alimentador"
                value={form.alimentador}
                onChange={(e) => update("alimentador", e.target.value)}
                placeholder="CPM01C2"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="equipamento">Equipamento</Label>
              <Input
                id="equipamento"
                value={form.equipamento}
                onChange={(e) => update("equipamento", e.target.value)}
                placeholder="074844-7"
                required
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="atividade">Atividade Programada</Label>
            <Input
              id="atividade"
              value={form.atividadeProgramada}
              onChange={(e) => update("atividadeProgramada", e.target.value)}
              placeholder="FALHA DE COMUNICAÇÃO"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="horario">Horário Previsto</Label>
              <Input
                id="horario"
                value={form.horarioPrevisto}
                onChange={(e) => update("horarioPrevisto", e.target.value)}
                placeholder="10:00 às 12:00"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="status">Status</Label>
              <Select
                value={form.status}
                onValueChange={(v) => update("status", v)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pendente">Pendente</SelectItem>
                  <SelectItem value="em_andamento">Em Andamento</SelectItem>
                  <SelectItem value="concluido">Concluído</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="obs">Observação</Label>
            <Input
              id="obs"
              value={form.observacao}
              onChange={(e) => update("observacao", e.target.value)}
              placeholder="NDS - 45"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit">
              {editEntry ? "Salvar" : "Adicionar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ActivityFormDialog;
