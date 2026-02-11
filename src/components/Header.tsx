import { Zap, Calendar } from "lucide-react";

const Header = () => {
  const today = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center">
              <Zap className="w-5 h-5 text-secondary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight tracking-tight">
                Gestão de Equipamentos
              </h1>
              <p className="text-xs opacity-75">
                Manutenção AT e Equipamentos
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm opacity-80">
            <Calendar className="w-4 h-4" />
            <span className="capitalize">{today}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
