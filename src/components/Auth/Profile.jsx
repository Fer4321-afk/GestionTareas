import { useContext } from "react";
import { AuthContext } from "./AuthContext";

const Profile = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
      <img
        src={user.picture}
        alt={user.name}
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          border: "2px solid #4caf50",
        }}
        referrerPolicy="no-referrer"
      />
      <div>
        <div style={{ fontWeight: "600", color: "#333" }}>{user.name}</div>
        <div style={{ fontSize: "12px", color: "#666" }}>{user.email}</div>
      </div>
      <button
        onClick={logout}
        style={{
          padding: "8px 16px",
          background: "#dc3545",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "600",
        }}
      >
        Cerrar Sesión
      </button>
    </div>
  );
};

export default Profile;
