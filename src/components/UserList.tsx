import { useQuery } from "@tanstack/react-query";
import { getUsers, User } from "../api/userApi";
import { useUserStore } from "../store/userStore";
import { useState } from "react";
import UserDetailPage from "./UserDetailPage";

export default function UserList() {
  const { count } = useUserStore();
  const [selected, setSelected] = useState<User | null>(null);

  const { data, isLoading, error } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  if (isLoading)
    return <p style={{ textAlign: "center", marginTop: 20 }}>Đang tải...</p>;
  if (error)
    return <p style={{ textAlign: "center", marginTop: 20 }}>Có lỗi xảy ra</p>;

  if (selected)
    return <UserDetailPage user={selected} onBack={() => setSelected(null)} />;

  return (
    <div
  style={{ display: "flex",justifyContent: "center", alignItems: "center",minHeight: "100vh",padding: 20, fontFamily: "Arial, sans-serif",  backgroundColor: "#f0f2f5",}}>
  <div
    style={{ width: "100%",maxWidth: 720, }} >
    <div
      style={{ background: "#fff", borderRadius: 10,padding: 16, boxShadow: "0 8px 20px rgba(2,6,23,0.04)", }}>
      <ul
        style={{ listStyle: "none", margin: 0, padding: 0,display: "flex",  flexDirection: "column",    alignItems: "center",}}>
        {data?.map((user) => (
          <li
            key={user.id}
            style={{ cursor: "pointer",padding: "12px 20px",marginBottom: 8, borderRadius: 5, width: "100%", maxWidth: 300,  textAlign: "center",border: "1px solid #f1f5f9", transition: "background-color 0.2s",
            }}
            onClick={() => setSelected(user)}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#f3f4f6")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "white")
            }> {user.name}
          </li>
        ))}
      </ul>
    </div>
  </div>
</div>
    );
}
