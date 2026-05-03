import { useState } from "react";

function Estudiantes() {
  const [nombre, setNombre] = useState("");
  const [lista, setLista] = useState([]);

  // Agregar estudiante
  const agregar = () => {
    if (nombre.trim() === "") return;
    setLista([...lista, nombre]);
    setNombre("");
  };

  // Eliminar estudiante
  const eliminar = (index) => {
    const nuevaLista = lista.filter((_, i) => i !== index);
    setLista(nuevaLista);
  };

  return (
    <div>
      <h2>Registro de Estudiantes</h2>

      <input
        type="text"
        placeholder="Nombre del estudiante"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <button onClick={agregar}>Agregar</button>

      <ul>
        {lista.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => eliminar(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Estudiantes;