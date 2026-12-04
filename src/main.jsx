import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./index.css";
import routes from "./routes/routes";
import { ToastContainer } from "react-toastify";

const router = createBrowserRouter(routes);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
    <ToastContainer
      position="top-center"
      theme="dark"
      style={{ fontWeight: "bold", display: "flex", flexDirection: "column", gap: "5px" }}
    />
  </StrictMode>,
);
