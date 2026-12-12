import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import UserList from "../components/UserList";
import { getUsers, deleteUser } from "../services/userService";

import { toast } from "react-toastify";

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      toast.success("User deleted successfully");
      fetchUsers();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">All Users</h1>

      <UserList
        users={users}
        onDelete={handleDelete}
        loading={loading}
        onEdit={(id) => navigate(`/edit/${id}`)}
      />
    </div>
  );
};

export default AllUsers;
