import Profile from "src/components/Auth/Profile";
import "src/components/Kanban/Header.css";

const Header = () => {
  return (
    <header className="kanban-header">
      <div className="header-left">
        <h1>📋 Kanban Board</h1>
        <p className="header-subtitle">
          Gestor de tareas con autenticación Google
        </p>
      </div>
      <div className="header-right">
        <Profile />
      </div>
    </header>
  );
};

export default Header;
