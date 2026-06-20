import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import { MemberProvider } from "./app/context/MemberContext";
import { syncMembersFromServer } from "./app/lib/memberStore";
  import "./styles/index.css";

syncMembersFromServer();

  createRoot(document.getElementById("root")!).render(<App />);