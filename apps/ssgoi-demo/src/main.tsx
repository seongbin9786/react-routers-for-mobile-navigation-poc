import React from "react";
import { createRoot } from "react-dom/client";
import { Feed } from "./pages/Feed";
import { PostDetail } from "./pages/PostDetail";
import { Profile } from "./pages/Profile";
import "./styles.css";

type Screen =
  | { key: string; name: "feed" }
  | { key: string; name: "post"; id: string }
  | { key: string; name: "profile" };

const createKey = () => crypto.randomUUID();

function renderScreen(screen: Screen, push: (s: Screen) => void) {
  switch (screen.name) {
    case "feed":
      return <Feed onOpenPost={(id) => push({ key: createKey(), name: "post", id })} />;
    case "post":
      return <PostDetail id={screen.id} onOpenProfile={() => push({ key: createKey(), name: "profile" })} />;
    case "profile":
      return <Profile />;
  }
}

function App() {
  const [stack, setStack] = React.useState<Screen[]>([{ key: createKey(), name: "feed" }]);
  const push = (screen: Screen) => setStack((prev) => [...prev, screen]);
  const pop = () => setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));

  return (
    <main>
      <h2>SSGOI 스타일 상태 스택 라우터 (POC)</h2>
      <button onClick={pop}>뒤로가기</button>
      {stack.map((screen, idx) => (
        <section key={screen.key} style={{ display: idx === stack.length - 1 ? "block" : "none" }}>
          {renderScreen(screen, push)}
        </section>
      ))}
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
