import React, { useState, useEffect } from "react";
import "./App.css";
import "./index.css";

function App() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  // TU CLIENT ID
  const GOOGLE_CLIENT_ID =
    "886689481017-tg0g07g8pmobauhna48o6mp6ch493357.apps.googleusercontent.com";

  // Cargar script de Google
  useEffect(() => {
    const loadGoogleScript = () => {
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = () => {
        console.log("Google script cargado");
      };
      document.body.appendChild(script);
    };

    loadGoogleScript();

    // Cargar usuario guardado
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        localStorage.removeItem("user");
      }
    }

    // Cargar tareas guardadas
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        localStorage.removeItem("tasks");
      }
    }
  }, []);

  // Guardar tareas
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks]);

  // Función para login con Google
  const handleGoogleLogin = () => {
    if (!window.google) {
      alert(
        "Google script no cargado. Espera unos segundos e intenta de nuevo.",
      );
      return;
    }

    // Inicializar Google
    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: handleCredentialResponse,
    });

    // Abrir popup de login
    window.google.accounts.id.prompt();
  };

  // Manejar respuesta de Google
  const handleCredentialResponse = (response) => {
    console.log("Respuesta de Google:", response);

    // Decodificar el token manualmente
    try {
      const token = response.credential;
      const payload = token.split(".")[1];
      const decoded = JSON.parse(atob(payload));

      const userData = {
        name: decoded.name || "Usuario",
        email: decoded.email || "",
        picture: decoded.picture || "",
      };

      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
    } catch (error) {
      console.error("Error:", error);
      alert("Error al iniciar sesión. Intenta de nuevo.");
    }
  };

  // Función para logout
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  // Añadir tarea
  const addTask = () => {
    if (!newTask.trim() || !user) return;

    const task = {
      id: Date.now(),
      title: newTask,
      status: "todo",
      author: user.name,
    };

    setTasks([...tasks, task]);
    setNewTask("");
  };

  // Mover tarea
  const moveTask = (id, direction) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          if (direction === "right") {
            if (task.status === "todo")
              return { ...task, status: "inProgress" };
            if (task.status === "inProgress")
              return { ...task, status: "done" };
          } else {
            if (task.status === "inProgress")
              return { ...task, status: "todo" };
            if (task.status === "done")
              return { ...task, status: "inProgress" };
          }
        }
        return task;
      }),
    );
  };

  // Eliminar tarea
  const deleteTask = (id) => {
    if (window.confirm("¿Eliminar esta tarea?")) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  // Filtrar tareas
  const todoTasks = tasks.filter((t) => t.status === "todo");
  const inProgressTasks = tasks.filter((t) => t.status === "inProgress");
  const doneTasks = tasks.filter((t) => t.status === "done");

  return (
    <div className="App">
      <header className="header">
        <h1>📋 Kanban Board</h1>
        <div className="user-info">
          {user ? (
            <div className="user-info-logged">
              <img
                src={user.picture}
                alt={user.name}
                className="user-avatar"
                referrerPolicy="no-referrer"
              />
              <span>{user.name}</span>
              <button onClick={handleLogout} className="logout-btn">
                Cerrar Sesión
              </button>
            </div>
          ) : (
            <button onClick={handleGoogleLogin} className="login-btn">
              Iniciar sesión
            </button>
          )}
        </div>
      </header>

      <main className="main-content">
        {user ? (
          <div className="kanban-board">
            <h2>Bienvenido, {user.name}!</h2>
            <p>Gestiona tus tareas aquí</p>

            {/* Formulario nueva tarea */}
            <div className="new-task">
              <input
                type="text"
                placeholder="Nueva tarea..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addTask()}
              />
              <button onClick={addTask}>Añadir</button>
            </div>

            {/* Columnas Kanban */}
            <div className="columns">
              {/* Por hacer */}
              <div className="column">
                <h3>Por hacer ({todoTasks.length})</h3>
                <div className="tasks">
                  {todoTasks.map((task) => (
                    <div key={task.id} className="task-card">
                      <h4>{task.title}</h4>
                      <p>Creado por: {task.author}</p>
                      <div className="task-actions">
                        <button onClick={() => moveTask(task.id, "right")}>
                          →
                        </button>
                        <button onClick={() => deleteTask(task.id)}>X</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* En progreso */}
              <div className="column">
                <h3>En progreso ({inProgressTasks.length})</h3>
                <div className="tasks">
                  {inProgressTasks.map((task) => (
                    <div key={task.id} className="task-card">
                      <h4>{task.title}</h4>
                      <p>Creado por: {task.author}</p>
                      <div className="task-actions">
                        <button onClick={() => moveTask(task.id, "left")}>
                          ←
                        </button>
                        <button onClick={() => moveTask(task.id, "right")}>
                          →
                        </button>
                        <button onClick={() => deleteTask(task.id)}>X</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Completadas */}
              <div className="column">
                <h3>Completadas ({doneTasks.length})</h3>
                <div className="tasks">
                  {doneTasks.map((task) => (
                    <div key={task.id} className="task-card">
                      <h4>{task.title}</h4>
                      <p>Creado por: {task.author}</p>
                      <div className="task-actions">
                        <button onClick={() => moveTask(task.id, "left")}>
                          ←
                        </button>
                        <button onClick={() => deleteTask(task.id)}>X</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="login-container">
            <h2>Inicia sesión para usar el Kanban</h2>
            <p>Usa tu cuenta para acceder</p>
            <button onClick={handleGoogleLogin} className="login-btn">
              Iniciar sesión
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
