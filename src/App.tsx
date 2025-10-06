import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import UserList from "./components/UserList";
import UserForm from "./components/UserForm";
const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div style={{ padding: 20 }}>
        <UserForm />
        <hr />
        <UserList />
      </div>
    </QueryClientProvider>
  );
}
