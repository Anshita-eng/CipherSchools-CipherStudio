// utils/sandpackHelpers.js

export function getDefaultFiles() {
  return {
    "/App.js": {
      code: `export default function App() {
  return <h1>Hello from CipherStudio ⚡</h1>;
}`,
    },
    "/index.js": {
      code: `import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);`,
    },
  };
}
