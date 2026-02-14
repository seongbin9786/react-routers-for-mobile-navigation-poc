import React from "react";
import { createRoot } from "react-dom/client";
import { stackflow, useFlow } from "@stackflow/react";
import { basicRendererPlugin } from "@stackflow/plugin-renderer-basic";
import { historySyncPlugin } from "@stackflow/plugin-history-sync";
import { Feed } from "./pages/Feed";
import { PostDetail } from "./pages/PostDetail";
import { Profile } from "./pages/Profile";
import "./styles.css";

const FeedActivity = () => {
  const flow = useFlow();
  return (
    <main>
      <h2>Stackflow</h2>
      <Feed onOpenPost={(id) => flow.push("PostActivity", { id })} />
    </main>
  );
};

const PostActivity = ({ params }: { params: { id: string } }) => {
  const flow = useFlow();
  return (
    <main>
      <h2>Stackflow</h2>
      <button onClick={() => flow.pop()}>뒤로가기</button>
      <PostDetail id={params.id} onOpenProfile={() => flow.push("ProfileActivity", {})} />
    </main>
  );
};

const ProfileActivity = () => {
  const flow = useFlow();
  return (
    <main>
      <h2>Stackflow</h2>
      <button onClick={() => flow.pop()}>뒤로가기</button>
      <Profile />
    </main>
  );
};

const { Stack } = stackflow({
  activities: { FeedActivity, PostActivity, ProfileActivity },
  transitionDuration: 280,
  initialActivity: () => "FeedActivity",
  plugins: [
    basicRendererPlugin(),
    historySyncPlugin({
      routes: {
        FeedActivity: "/",
        PostActivity: "/post/:id",
        ProfileActivity: "/profile"
      }
    })
  ]
});

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Stack />
  </React.StrictMode>
);
