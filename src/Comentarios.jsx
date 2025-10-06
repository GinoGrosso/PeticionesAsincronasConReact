import React, { useEffect, useState } from "react";

const Comentarios = () => {
  const [comentarios, setComentarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [nuevoComentario, setNuevoComentario] = useState({
    name: "",
    email: "",
    body: "",
  });

  // GET: obtener comentarios
  const fetchComentarios = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://jsonplaceholder.typicode.com/comments");
      const data = await res.json();
      setComentarios(data.slice(0, 10)); // tomamos solo los 10 primeros
    } catch (error) {
      console.error("Error al obtener comentarios:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComentarios();
  }, []);

  // POST: enviar nuevo comentario
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/comments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(nuevoComentario),
      });
      const data = await res.json();
      console.log("Comentario enviado:", data);
      alert("Comentario enviado correctamente!");
      // opcional: agregar a la lista localmente
      setComentarios([data, ...comentarios]);
      setNuevoComentario({ name: "", email: "", body: "" });
    } catch (error) {
      console.error("Error al enviar comentario:", error);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Comentarios</h1>

      {/* Formulario POST */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "2rem" }}>
        <input
          type="text"
          placeholder="Nombre"
          value={nuevoComentario.name}
          onChange={(e) => setNuevoComentario({ ...nuevoComentario, name: e.target.value })}
          required
        />
        <br />
        <input
          type="email"
          placeholder="Email"
          value={nuevoComentario.email}
          onChange={(e) => setNuevoComentario({ ...nuevoComentario, email: e.target.value })}
          required
        />
        <br />
        <textarea
          placeholder="Comentario"
          value={nuevoComentario.body}
          onChange={(e) => setNuevoComentario({ ...nuevoComentario, body: e.target.value })}
          required
        />
        <br />
        <button type="submit">Enviar Comentario</button>
      </form>

      {/* GET: lista de comentarios */}
      {loading ? (
        <p>Cargando comentarios...</p>
      ) : (
        <ul>
          {comentarios.map((c) => (
            <li key={c.id}>
              <strong>{c.name}</strong> ({c.email}): {c.body}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Comentarios;
