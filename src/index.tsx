import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Profile } from "./screens/Profile/Profile";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <Profile />
  </StrictMode>,
);
