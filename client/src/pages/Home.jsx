
import { useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";
import { createUser } from "../services/userService";
import { toast } from "react-toastify";

const Home = () => {
  const navigate = useNavigate();

  const handleCreate = async (userData) => {
    try {
      const data = await createUser(userData);

      const user = data.users;

      // Save user in LocalStorage
      localStorage.setItem("createdUser", JSON.stringify(user));

      toast.success("User created successfully");

      // Navigate to UserCard page
      navigate("/user-card", { state: { user } });

      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.msg || "Something went wrong"
      );
      return false;
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center">
        Create User
      </h1>

      <div className="border p-5 rounded-xl">
        <UserForm
          onSubmit={handleCreate}
          buttonText="Create User"
        />
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => navigate("/users")}
          className="bg-gray-900 w-full cursor-pointer text-white px-4 py-2 rounded-lg"
        >
          View All Users
        </button>
      </div>
    </div>
  );
};

export default Home;
