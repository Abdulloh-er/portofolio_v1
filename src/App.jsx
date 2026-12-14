import { useEffect, useState } from "react";
import "./style.css";

export default function App() {
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;

    import("./portfolio.js").catch((error) => {
      if (!active) return;
      console.error("Failed to load the portfolio.", error);
      setLoadError(true);
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <div id="app" />
      {loadError && (
        <p className="app-error" role="alert">
          Portfolio gagal dimuat. Silakan muat ulang halaman.
        </p>
      )}
    </>
  );
}
