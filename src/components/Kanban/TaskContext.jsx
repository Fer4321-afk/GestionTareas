import { createContext, useState, useContext } from "react";
import { AuthContext } from "src/components/Auth/AuthContext";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const [columns, setColumns] = useState([
    {
      id: "todo",
      title: "Por Hacer",
      tasks: [],
    },
    {
      id: "inProgress",
      title: "En Progreso",
      tasks: [],
    },
    {
      id: "done",
      title: "Completado",
      tasks: [],
    },
  ]);

  const addTask = (taskData) => {
    if (!user) return;

    setColumns((prevColumns) =>
      prevColumns.map((column) => {
        if (column.id === taskData.columnId) {
          const newTask = {
            id: Date.now().toString(),
            title: taskData.title,
            description: taskData.description || "",
            author: user?.name || "Anónimo",
            userId: user?.email || "",
            createdAt: new Date().toISOString(),
          };

          return {
            ...column,
            tasks: [...column.tasks, newTask],
          };
        }
        return column;
      }),
    );
  };

  const moveTask = (taskId, fromColumnId, toColumnId) => {
    setColumns((prevColumns) => {
      const newColumns = [...prevColumns];
      let taskToMove = null;

      // Encontrar y remover la tarea
      const fromColumnIndex = newColumns.findIndex(
        (col) => col.id === fromColumnId,
      );
      if (fromColumnIndex !== -1) {
        const taskIndex = newColumns[fromColumnIndex].tasks.findIndex(
          (task) => task.id === taskId,
        );
        if (taskIndex !== -1) {
          taskToMove = newColumns[fromColumnIndex].tasks[taskIndex];
          newColumns[fromColumnIndex].tasks.splice(taskIndex, 1);
        }
      }

      // Añadir a la nueva columna
      if (taskToMove) {
        const toColumnIndex = newColumns.findIndex(
          (col) => col.id === toColumnId,
        );
        if (toColumnIndex !== -1) {
          newColumns[toColumnIndex].tasks.push(taskToMove);
        }
      }

      return newColumns;
    });
  };

  return (
    <TaskContext.Provider value={{ columns, addTask, moveTask }}>
      {children}
    </TaskContext.Provider>
  );
};
