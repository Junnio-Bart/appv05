import { useState } from "react";
import BottomNav from "./components/BottomNav.jsx";
import Library from "./screens/Library.jsx";
import Progress from "./screens/Progress.jsx";
import Timer from "./screens/Timer.jsx";
import Journal from "./screens/Journal.jsx";
import LogoButton from "./components/LogoButton.jsx";   // <- NOVO

export default function App(){
  const [tab, setTab] = useState("library");

  return (
    <div className="app" data-tab={tab}>   {/* <- adiciona o data-tab */}
      <main className="app-main">
        <header className="app-header">
          <LogoButton onClick={() => setTab("library")} />
        </header>

        {/* Biblioteca com callback para ir ao Progresso */}
        {tab === "library"  && <Library onGoProgress={() => setTab("progress")} />}
        {tab === "progress" && <Progress />}
        {tab === "timer"    && <Timer />}
        {tab === "journal"  && <Journal />}
      </main>

      {/* Só mostra o menu se NÃO for a Biblioteca */}
      {tab !== "library" && (
        <BottomNav current={tab} onChange={setTab} />
      )}
    </div>
  );
}

