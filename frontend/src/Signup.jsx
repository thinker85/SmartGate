import { useState } from "react";
import axios from "axios";

function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    flatNumber: "",
    tower: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log(formData);
    
    const response=await axios.post(
      "http://localhost:5000/api/auth/signup",formData
    );

    console.log(response.data);

    setFormData({
  fullName: "",
  email: "",
  phone: "",
  flatNumber: "",
  tower: "",
  password: "",
  confirmPassword: "",
});


    // API call will come here later
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          MyGate Signup
        </h2>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
          required
        />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
          required
        />
        <br />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
          required
        />
        <br />

        <input
          type="text"
          name="tower"
          placeholder="Tower"
          value={formData.tower}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />
        <br />

        <input
          type="text"
          name="flatNumber"
          placeholder="Flat Number"
          value={formData.flatNumber}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
          required
        />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
          required
        />
        <br />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-6"
          required
        />
        <br />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700"
        >
          <br />

          Sign Up
        </button>
      </form>
    </div>
  );
}

export default Signup;