import { User, UserPlus } from "lucide-react";
import React from "react";
import {
  FIELDS,
  Inputwrapper,
  MESSAGE_SUCCESS,
  MESSAGE_ERROR,
  BUTTONCLASSES,
} from "../assets/dummy";
import axios from "axios";

const API_URL = "http://localhost:4000";
const INITIAL_FORM = { name: "", email: "", password: "" };
const SignUp = ({ onSwitchMode }) => {
  const [formData, setFormData] = React.useState(INITIAL_FORM);
  const [loading, setLoading] = React.useState(false);
  const [message, setMessage] = React.useState({ text: "", type: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });
    try {
      const data = await axios.post(`${API_URL}/api/user/register`, formData);
      console.log("Sign up successful:", data);
      setMessage({
        text: "Registration successful! Please log in.",
        type: "success",
      });
      setFormData(INITIAL_FORM);
    } catch (error) {
      console.error("Error during sign up:", error);
      setMessage({
        text:
          error.response?.data?.message ||
          "Error Occured during registration please try again",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-purple-100">
      <div className="mb-6 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-fuchsia-500 to-purple-600 rounded-full mx-auto flex items-center justify-center mb-4">
          <UserPlus className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
        <p className="text-sm text-gray-500 mt-1">
          Join Task Flow to manage your tasks
        </p>
      </div>
      {message.text && (
        <div
          className={
            message.type === "success" ? MESSAGE_SUCCESS : MESSAGE_ERROR
          }
        >
          {message.text}
        </div>
      )}
      <form action="" onSubmit={handleSubmit} className="space-y-4">
        {FIELDS.map(({ name, type, placeholder, icon: Icon }) => (
          <div key={name} className={Inputwrapper}>
            <Icon className="w-5 h-5 text-purple-500 mr-2" />
            <input
              type={type}
              placeholder={placeholder}
              value={formData[name]}
              onChange={(e) =>
                setFormData({ ...formData, [name]: e.target.value })
              }
              className="w-full focus:outline-none text-sm text-gray-700"
              required
            />
          </div>
        ))}
        <button type="submit" className={BUTTONCLASSES} disabled={loading}>
          {loading ? (
            "Signing Up..."
          ) : (
            <>
              <UserPlus className="w-4 h-4" />
              Sign Up
            </>
          )}
        </button>
      </form>
      <p className="text-center text-sm text-gray-600 mt-6">
        Already have an account?{" "}
        <button
          onClick={onSwitchMode}
          className="text-purple-600 hover:text-purple-700 hover:underline font-medium transition-colors"
        >
          Log In
        </button>
      </p>
    </div>
  );
};

export default SignUp;
