import { useAuth } from "@/hooks/useAuth";
import Loading from "../components/Loading";

const Home = () => {
  const { user, loading } = useAuth();

  if (loading) return <Loading />;

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      {user ? (
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {user.name || "there"}!</h1>
          <p className="text-gray-500 capitalize">Logged in as {user.role}</p>
        </div>
      ) : (
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">Welcome to Nexus</h1>
          <p className="text-gray-500">Please log in to continue.</p>
        </div>
      )}
    </div>
  );
};

export default Home;