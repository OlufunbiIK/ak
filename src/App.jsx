import { useEffect } from "react";
import { markup } from "./markup.js";

export default function App() {
  useEffect(() => {
    if (document.getElementById("programme-js")) return;
    const s = document.createElement("script");
    s.id = "programme-js";
    s.src = "/programme.js";
    document.body.appendChild(s);
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
