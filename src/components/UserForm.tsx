import React from "react";
import { useForm } from "react-hook-form";
import { useUserStore } from "../store/userStore";
import { useQueryClient } from "@tanstack/react-query";
import { User } from "../api/userApi";

type FormData = {
  name: string;
  email: string;
};

export default function UserForm(): React.ReactElement {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const { increase } = useUserStore();
  const queryClient = useQueryClient();

  const onSubmit = (data: FormData) => {
    console.log("Thêm user:", data);
    const newUser: User = {
      id: Date.now(),
      name: data.name,
      email: data.email,
    };

    queryClient.setQueryData<User[] | undefined>(["users"], (old) => {
      return old ? [newUser, ...old] : [newUser];
    });

    increase();
    reset();
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "30px",
      }}
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          display: "flex",
          gap: "10px",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          backgroundColor: "#f9f9f9",
          alignItems: "center",
        }}
      >
        <input
          {...register("name", { required: true })}
          placeholder="Tên"
          style={{
            padding: "10px 15px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px",
            flex: 1,
          }}
        />
        <input
          {...register("email", { required: true })}
          placeholder="Email"
          style={{
            padding: "10px 15px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px",
            flex: 1,
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#4CAF50",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
            transition: "background-color 0.3s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#45a049")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#4CAF50")}
        >
          Thêm
        </button>
      </form>
    </div>
  );
}
