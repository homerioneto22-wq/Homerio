import { AlertTriangle } from "lucide-react";

const ObservacoesGerais = () => {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle className="w-4 h-4 text-warning" />
        <h3 className="font-semibold text-sm">Observações Gerais</h3>
      </div>
      <ul className="space-y-1.5 text-xs text-muted-foreground leading-relaxed">
        <li>
          • Todas as equipes devem seguir <strong className="text-foreground">NR-10</strong> e{" "}
          <strong className="text-foreground">NR-35</strong> (trabalho em altura).
        </li>
        <li>
          • Antes de qualquer intervenção, informar o{" "}
          <strong className="text-foreground">Centro de Operações (COI)</strong> e solicitar a
          emissão da PT ou TR.
        </li>
        <li>
          • EPI obrigatório: capacete, luva dielétrica, cinto de segurança, botas
          de borracha.
        </li>
        <li>
          • Em caso de chuva forte, suspender atividades externas e reagendar.
        </li>
      </ul>
    </div>
  );
};

export default ObservacoesGerais;
