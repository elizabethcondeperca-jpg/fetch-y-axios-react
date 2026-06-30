import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [tipo, setTipo] = useState("");

  const cargarUsuarios = () => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setTipo("Usuarios Fetch");
      })
      .catch((err) => console.log(err));
  };

 
  const cargarPosts = () => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        setData(res.data);
        setTipo("Posts Axios");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container">
      <h1>Fetch / Axios</h1>

      <div className="buttons">
        <button onClick={cargarUsuarios}>Cargar Usuarios con Fetch</button>
        <button onClick={cargarPosts}>Cargar Posts con Axios</button>
      </div>

      {tipo && <h3 className="subtitulo">Mostrando: {tipo}</h3>}

      <div className="mostrar">
        {data.map((item) => (
          <div key={item.id} className="card">
            
            {item.name && <h3>{item.name}</h3>}
            {item.email && <p>{item.email}</p>}

            
            {item.title && <h3>{item.title}</h3>}
            {item.body && <p>{item.body}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;