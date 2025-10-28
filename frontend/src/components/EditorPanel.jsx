import React from "react";
import { Sandpack } from "@codesandbox/sandpack-react";

function EditorPanel() {
  return (
    <div style={{ flex: 1, padding: "10px" }}>
      <Sandpack
        template="react"
        theme="light"
        options={{
          showTabs: true,
          showLineNumbers: true,
          editorHeight: 500,
          autorun: true,
          recompileMode: "delayed",
        }}
      />
    </div>
  );
}

export default EditorPanel;