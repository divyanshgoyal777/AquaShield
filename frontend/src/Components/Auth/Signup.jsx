import {React, useEffect, useState} from 'react'
import axios from 'axios'
import toast, { Toaster, ToastBar } from 'react-hot-toast';

const Signup = () => {
  const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
      });
    
      const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
      };
    
      const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
    
        try {
          const response = await axios.post('http://localhost:5000/api/auth/signup', formData);
          console.log(response.data);
    
          if (response.status === 201) {
            // Clear form data
            setFormData({ name: '', email: '', password: '' });
            // Redirect to login page
            window.location.href = '/login';
          }
        } catch (error) {
          setIsLoading(false);
    
          if (error.response) {
            // Check if the error response has a status code
            if (error.response.status === 400) {
              // Handle specific 400 error
              toast.error(error.response.data.message || 'Email already exists');
            } else {
              // Handle other errors
              toast.error('Error registering user');
            }
            console.log(error.response.data);
          } else {
            // Handle network errors or other unexpected errors
            toast.error('Network error, please try again later');
          }
        } finally {
          setIsLoading(false);
        }
      };
    
    
      return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
          <div className="bg-white p-8 rounded-lg shadow-md w-96">
            <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700" htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-500"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700" htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-500"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700" htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-500 text-white font-semibold py-2 rounded-md hover:bg-blue-600 transition duration-200"
              >
               {isLoading ? 'Signing Up...' : 'Sign Up'}
              </button>
            </form>
          </div>
        </div>
      );
}

export default Signup
