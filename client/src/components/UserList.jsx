import { Trash2, Pencil, LoaderCircle } from "lucide-react";

const UserList = ({ users, onDelete, onEdit, loading }) => {
  if (loading) {
    return <p className="text-center text-red-500 py-10">Loading...</p>;
  }

  return (
    <div className="space-y-3">
      {users.map((user) => (
        <div
          key={user._id}
          className="flex justify-between items-center border p-4 rounded-lg"
        >
          <div>
            <h3 className="font-semibold">{user.name}</h3>
            <p className="text-gray-500">{user.email}</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => onEdit(user._id)}
              className="text-blue-600 cursor-pointer"
            >
              <Pencil size={20} />
            </button>

            <button
              onClick={() => onDelete(user._id)}
              className="text-red-600 cursor-pointer"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;
