import React from "react";
import { User } from "../api/userApi";

type Props = {
  user: User;
  onBack: () => void;
};

export default function UserDetailPage({ user, onBack }: Props) {
  return (
    <div
      style={{ minHeight: "80vh", display: "flex",alignItems: "center", justifyContent: "center", padding: 20,background: "linear-gradient(180deg,#f5f7fb,#ffffff)",}} >
      <div style={{ width: "100%", maxWidth: 720 }}>
        <button onClick={onBack}style={{marginBottom: 16,background: "transparent", border: "none", color: "#333",cursor: "pointer", fontSize: 16,}}>Quay lại</button>

        <div
          style={{ background: "#7b7070ff", padding: 28,borderRadius: 12,boxShadow: "0 20px 40px rgba(2,6,23,0.08)",display: "flex", gap: 20, alignItems: "center",}}>
          <div
            style={{ width: 96, height: 96,  borderRadius: 12, background: "linear-gradient(135deg,#dfe9f3,#ffffff)",display: "flex", alignItems: "center",justifyContent: "center", fontSize: 32,color: "#1f2937",  flex: "0 0 96px", }}>
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div style={{ flex: 1 }}>
            <h2 style={{ margin: 0, fontSize: 22 }}>{user.name}</h2>
            <p style={{ margin: "8px 0", color: "#555" }}>
              <strong>Id:</strong> {user.id} • <strong>Email:</strong> {user.email ?? "(không có)"}
            </p>
            
          </div>
        </div>
      </div>
    </div>
  );
}
