import { useState } from "react";

const UserForm = ({ onSubmit, initialData, buttonText }) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    email: initialData?.email || "",
    password: initialData?.password || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await onSubmit(formData);

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  console.log(formData, "DATA");

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full border p-3 rounded-lg"
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
        required
        className="w-full border p-3 rounded-lg"
      />

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        value={formData.password}
        onChange={handleChange}
        // required={!initialData}
        className="w-full border p-3 rounded-lg"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 cursor-pointer text-white p-3 rounded-lg"
      >
        {buttonText}
      </button>
    </form>
  );
};

export default UserForm;
