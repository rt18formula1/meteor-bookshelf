import React from "react";
import { createRoot } from "react-dom/client";
import { AppProvider } from "./store.jsx";
import App from "./App.jsx";
import DomainMigrationBanner from "./components/DomainMigrationBanner.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppProvider>
      <DomainMigrationBanner />
      <App />
    </AppProvider>
  </React.StrictMode>
);
