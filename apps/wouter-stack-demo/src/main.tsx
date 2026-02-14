import React from "react";
import { createRoot } from "react-dom/client";
import { useLocation } from "wouter";
import { Feed } from "./pages/Feed";
import { PostDetail } from "./pages/PostDetail";
import { Profile } from "./pages/Profile";
import "./styles.css";

type StackScreen = { key: string; path: string };

function App() {
  const [path, navigate] = useLocation();
  const [stack, setStack] = React.useState<StackScreen[]>([{ key: "root", path: "/" }]);

  React.useEffect(() => {
    setStack((prev) => {
      if (prev[prev.length - 1]?.path === path) return prev;
      const idx = prev.findIndex((s) => s.path === path);
      if (idx >= 0) return prev.slice(0, idx + 1);
      return [...prev, { key: crypto.randomUUID(), path }];
    });
  }, [path]);

  const render = (screenPath: string) => {
    if (screenPath.startsWith("/post/")) {
      const id = screenPath.split("/")[2] ?? "unknown";
      return <PostDetail id={id} onOpenProfile={() => navigate("/profile")} />;
    }
    if (screenPath === "/profile") return <Profile />;
    return <Feed onOpenPost={(id) => navigate(`/post/${id}`)} />;
  };

  return (
    <main>
      <h2>Wouter + Stack Cache</h2>
      <button onClick={() => window.history.back()}>뒤로가기</button>
      {stack.map((screen, idx) => (
        <section key={screen.key} style={{ display: idx === stack.length - 1 ? "block" : "none" }}>
          {render(screen.path)}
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
