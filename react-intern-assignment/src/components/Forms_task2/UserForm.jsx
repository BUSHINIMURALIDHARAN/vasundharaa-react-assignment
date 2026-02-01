import React, { useState } from 'react';

const UserForm = () => {
  //  Form data set object 
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  // Error messages store 
  const [errors, setErrors] = useState({});
  
  //  Password(Toggle visibility)
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  //  Form Validation Logic
  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    
    // Email Regex check
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(formData.email)) tempErrors.email = "Invalid email format";
    
    // Password length check
    if (formData.password.length < 8) tempErrors.password = "Password must be 8+ characters";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0; // Error illana true-nu varum
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form Submitted Successfully! 🎉");
      console.log(formData);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md border border-gray-100 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">User Registration</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div>
          <label className="block text-sm font-medium text-gray-600">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full p-2 border rounded-lg outline-none focus:ring-2 ${errors.name ? 'border-red-500' : 'border-gray-300 focus:ring-blue-400'}`}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

    
        <div>
          <label className="block text-sm font-medium text-gray-600">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full p-2 border rounded-lg outline-none focus:ring-2 ${errors.email ? 'border-red-500' : 'border-gray-300 focus:ring-blue-400'}`}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>

        <div className="relative">
          <label className="block text-sm font-medium text-gray-600">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`w-full p-2 border rounded-lg outline-none focus:ring-2 ${errors.password ? 'border-red-500' : 'border-gray-300 focus:ring-blue-400'}`}
          />
          <button 
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-8 text-xs text-blue-500 font-bold"
          >
            {showPassword ? "HIDE" : "SHOW"}
          </button>
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
        </div>

        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white p-2 rounded-lg font-bold hover:bg-blue-700 transition"
        >
          Register
        </button>

      </form>
    </div>
  );
};

export default UserForm;