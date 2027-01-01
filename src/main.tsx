import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App.tsx";
import "./styles/tokens.css";
import "./styles/base.css";

const root = document.getElementById("root")!;
// The build contains the rendered page; the development server does not.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
