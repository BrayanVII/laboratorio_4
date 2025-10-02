import React, { useState, useEffect } from "react";
import "./App.css";

type ImagenType = {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
};

function App() {
  const [contador, setContador] = useState<number>(0);
  const [datos, setDatos] = useState<ImagenType[]>([]);

  const obtenerDatos = async () => {
    try {
      const resultado = await fetch("https://picsum.photos/v2/list?page=2&limit=25")
        .then((res) => res.json());
      setDatos(resultado);
    } catch (error) {
      console.log("Existe un error al obtener datos", error);
    }
  };

  useEffect(() => {
    obtenerDatos();
  }, []);

  return (
    <div
      style={{
        padding: 24,
        border: "4px solid red",
        background: "#fffbe6",
        color: "#111",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
      }}
      className="container"
    >
      <h1 className="display-5">✅CODESANDBOX Vite + React {contador}</h1>
      <p>Si ves este bloque con borde rojo, la app está montando bien.</p>
      <button className="btn btn-primary" onClick={() => setContador(contador + 1)}>
        Botón Bootstrap
      </button>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "24px" }}>
        {datos.map((dato) => (
          <div key={dato.id} style={{ border: "1px solid #ccc", padding: 10 }}>
            <h3>{dato.author}</h3>
            <img
              src={dato.download_url}
              alt={`Foto por ${dato.author}`}
              style={{ width: 200, height: "auto", objectFit: "cover" }}
            />
            <p>AUTOR: {dato.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

