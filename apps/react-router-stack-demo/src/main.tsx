import React from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  useLocation,
  useNavigate,
  useNavigationType
} from "react-router-dom";
import { Feed } from "./pages/Feed";
import { PostDetail } from "./pages/PostDetail";
import { Profile } from "./pages/Profile";
import "./styles.css";

type StackScreen = { key: string; path: string };

function renderScreen(path: string, navigate: ReturnType<typeof useNavigate>) {
  if (path.startsWith("/post/")) {
    const id = path.split("/")[2] ?? "unknown";
    return <PostDetail id={id} onOpenProfile={() => navigate("/profile")} />;
  }
  if (path === "/profile") return <Profile />;
  return <Feed onOpenPost={(id) => navigate(`/post/${id}`)} />;
}

function StackRouterApp() {
  const location = useLocation();
  const navigate = useNavigate();
  const navType = useNavigationType();
  const [stack, setStack] = React.useState<StackScreen[]>([{ key: "root", path: "/" }]);

  React.useEffect(() => {
    const path = location.pathname;
    setStack((prev) => {
      if (navType === "POP") {
        const idx = prev.findIndex((s) => s.path === path);
        return idx >= 0 ? prev.slice(0, idx + 1) : [{ key: crypto.randomUUID(), path }];
      }
      if (prev[prev.length - 1]?.path === path) return prev;
      return [...prev, { key: crypto.randomUUID(), path }];
    });
  }, [location.pathname, navType]);

  return (
    <main>
      <h2>React Router + Custom Stack Cache</h2>
      <button onClick={() => navigate(-1)}>뒤로가기</button>
      {stack.map((screen, index) => (
        <section
          key={screen.key}
          style={{
            display: index === stack.length - 1 ? "block" : "none"
          }}
        >
          {renderScreen(screen.path, navigate)}
        </section>
      ))}
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <StackRouterApp />
    </BrowserRouter>
  </React.StrictMode>
);
