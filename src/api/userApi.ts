import axios from "axios";

export interface User {
  id: number;
  name: string;
  email?: string;
}

export const getUsers = async (): Promise<User[]> => {
  const res = await axios.get<User[]>(
    "https://jsonplaceholder.typicode.com/users"
  );
  return res.data; // ✅ Không còn lỗi
};
