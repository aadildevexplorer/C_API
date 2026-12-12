
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { deleteUser } from "../services/userService";
import { toast } from "react-toastify";

const UserCard = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    return (
      location.state?.user ||
      JSON.parse(localStorage.getItem("createdUser")) ||
      null
    );
  });

  const handleDelete = async () => {
    try {
      await deleteUser(user._id);

      localStorage.removeItem("createdUser");
      setUser(null);

      toast.success("User deleted successfully");
      navigate("/");
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  if (!user) {
    return (
      <div className="text-center p-10">
        <h2 className="text-xl font-semibold">
          No User Found
        </h2>

        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-gray-900 text-white px-5 py-2 rounded-lg"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className="border rounded-xl p-6 space-y-5 shadow-sm">

        <h2 className="text-2xl font-bold text-green-600">
          User Created Successfully!
        </h2>

        <div className="space-y-3">
          <p>
            <strong>Name:</strong> {user.name}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>ID:</strong> {user._id}
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate(`/edit/${user._id}`)}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg cursor-pointer"
          >
            Edit
          </button>

          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-5 py-2 rounded-lg cursor-pointer"
          >
            Delete
          </button>
        </div>

        <button
          onClick={() => navigate("/")}
          className="w-full border px-5 py-2 hover:bg-black hover:text-white transition-all duration-300 rounded-lg cursor-pointer"
        >
          Back to Home
        </button>

      </div>
    </div>
  );
};

export default UserCard;
