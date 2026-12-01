import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./dashboard/page.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import { TooltipProvider } from "../components/ui/tooltip.tsx";

const root = document.getElementById("root") as HTMLElement;

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
]);

createRoot(root).render(
  <StrictMode>
    <TooltipProvider>
      <RouterProvider router={router} />
    </TooltipProvider>
  </StrictMode>,
);
