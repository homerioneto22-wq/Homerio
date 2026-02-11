export interface ActivityEntry {
  id: string;
  data: string;
  equipe: string;
  integrantes: string;
  subestacao: string;
  alimentador: string;
  equipamento: string;
  atividadeProgramada: string;
  horarioPrevisto: string;
  observacao: string;
  status: "pendente" | "em_andamento" | "concluido";
}

export const MOCK_DATA: ActivityEntry[] = [
  {
    id: "1",
    data: "2026-02-10",
    equipe: "THE-EQP001",
    integrantes: "Francisco e Calebe",
    subestacao: "CPM",
    alimentador: "CPM01C2",
    equipamento: "074844-7",
    atividadeProgramada: "FALHA DE COMUNICAÇÃO",
    horarioPrevisto: "10:00 às 12:00",
    observacao: "NDS - 45",
    status: "pendente",
  },
  {
    id: "2",
    data: "2026-02-10",
    equipe: "THE-EQP001",
    integrantes: "Francisco e Calebe",
    subestacao: "JFR",
    alimentador: "JFR01C1",
    equipamento: "145607-5",
    atividadeProgramada: "FALHA DE COMUNICAÇÃO",
    horarioPrevisto: "15:30 às 16:30",
    observacao: "NDS - 44",
    status: "em_andamento",
  },
  {
    id: "3",
    data: "2026-02-10",
    equipe: "THE-EQP002",
    integrantes: "Matheus e Wellington",
    subestacao: "MQP",
    alimentador: "MPQ01N4",
    equipamento: "090341-8",
    atividadeProgramada: "FAZER INSPEÇÃO MINUCIOSA NO RL",
    horarioPrevisto: "08:30 às 09:30",
    observacao: "NDS - 70",
    status: "concluido",
  },
  {
    id: "4",
    data: "2026-02-10",
    equipe: "THE-EQP002",
    integrantes: "Matheus e Wellington",
    subestacao: "IGA",
    alimentador: "IGA01Z3",
    equipamento: "145967-8",
    atividadeProgramada: "MUDANÇA DE COMUNICAÇÃO (FIBRA)",
    horarioPrevisto: "09:45 às 10:45",
    observacao: "NDS - 71",
    status: "pendente",
  },
  {
    id: "5",
    data: "2026-02-10",
    equipe: "THE-EQP002",
    integrantes: "Matheus e Wellington",
    subestacao: "SAT",
    alimentador: "SAT01L8",
    equipamento: "162001-0",
    atividadeProgramada: "MUDANÇA DE COMUNICAÇÃO (FIBRA)",
    horarioPrevisto: "11:00 às 12:00",
    observacao: "NDS - 72",
    status: "em_andamento",
  },
  {
    id: "6",
    data: "2026-02-10",
    equipe: "THE-EQP002",
    integrantes: "Matheus e Wellington",
    subestacao: "JCK",
    alimentador: "JCK01X3",
    equipamento: "153569-2",
    atividadeProgramada: "MUDANÇA DE COMUNICAÇÃO (FIBRA)",
    horarioPrevisto: "14:30 às 15:30",
    observacao: "NDS - 73",
    status: "pendente",
  },
];
