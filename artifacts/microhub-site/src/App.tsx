import { useEffect } from "react";

function App() {
  useEffect(() => {
    const base = import.meta.env.BASE_URL || "/";
    const path = window.location.pathname;
    if (path === base || path === base.replace(/\/$/, "") || path === "/") {
      window.location.replace(base + "index.html");
    }
  }, []);

  return null;
}

export default App;
