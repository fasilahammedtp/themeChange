import { useState } from "react";

function App() {
  const [isDark, setIsDark] = useState(false);

  function switchTheme() {
    setIsDark(!isDark);
  }

  return (
    <div
      style={{
        backgroundColor: isDark ? "black" : "white",
        color: isDark ? "white" : "black",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <button onClick={switchTheme}>
        Switch Theme
      </button>
    </div>
  );
}

export default App;
