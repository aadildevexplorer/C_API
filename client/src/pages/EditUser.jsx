import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import UserForm from "../components/UserForm";

import { getSingleUser, updateUser } from "../services/userService";

import { toast } from "react-toastify";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getSingleUser(id);
        setUser(data);
      } catch (error) {
        toast.error("User not found");
        navigate("/");
      }
    };

    fetchUser();
  }, [id, navigate]);

const handleUpdate = async (userData) => {
  try {
    const updatedUser = await updateUser(id, userData);

    const savedUser = JSON.parse(
      localStorage.getItem("createdUser")
    );

    if (savedUser && savedUser._id === id) {
      const updatedLocalUser = {
        ...savedUser,
        ...updatedUser,
      };

      setUser(updatedUser);

      localStorage.setItem(
        "createdUser",
        JSON.stringify(updatedLocalUser)
      );
    }

    toast.success("User updated successfully");
    navigate("/");
    return true;
  } catch (error) {
    toast.error(
      error.response?.data?.msg || "Update failed"
    );
    return false;
  }
};
  if (!user) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-5">Edit User</h1>

      <UserForm
        initialData={user}
        onSubmit={handleUpdate}
        buttonText="Update User"
      />
    </div>
  );
};

export default EditUser;
