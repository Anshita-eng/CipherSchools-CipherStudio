import React from "react";
import Topbar from "./components/Topbar";
import FileExplorer from "./components/FileExplorer";
import EditorPanel from "./components/EditorPanel";
import ProjectSettings from "./components/ProjectSettings";

function App() {
  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <Topbar />
      <div style={{ display: "flex", flex: 1 }}>
        <FileExplorer />
        <EditorPanel />
        <ProjectSettings />
      </div>
    </div>
  );
}

export default App;
