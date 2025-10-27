import React, { useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import {
  LOGIN_FIELDS,
  BUTTONCLASSES,
  Inputwrapper,
  BUTTON_CLASSES,
} from "../assets/dummy";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:4000";
const INITIAL_FORM = { email: "", password: "" };

const Login = ({ onAuthSubmit, onSwitchMode }) => {
  const [showPassword, setShowPassword] = React.useState(false); //doubt need to clear hook why use
  const [rememberMe, setRememberMe] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [formData, setFormData] = React.useState(INITIAL_FORM);
  const [message, setMessage] = React.useState({ text: "", type: "" });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (token) {
      (async () => {
        try {
          const { data } = await axios.get(`${API_URL}/api/user/me`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (data.success) {
            debugger;
            onAuthSubmit?.({ token, userId, ...data.user }); // ✅ fixed typo
            toast.success("Session restored. Redirecting...");
            navigate("/");
          } else {
            localStorage.clear();
          }
        } catch (error) {
          localStorage.clear();
          console.error("Error restoring session:", error);
        }
      })(); // ✅ immediately invoked
    }
  }, [navigate, onAuthSubmit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rememberMe) {
      toast.error("Please enable Remember Me to proceed");
      return;
    }
    setLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/api/user/login`, formData);
      debugger;
      if (!data.token) {
        throw new Error(data.message || "Login failed, please try again");
      }
      console.log("Login successful:", data);
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.user.id);
      setFormData(INITIAL_FORM);
      debugger;
      onAuthSubmit?.({
        token: data.token,
        userId: data.user.id,
        ...data.user,
      });
      debugger;
      toast.success("Login Successful!");
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error) {
      console.error("Error during login:", error);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Error Occured during login please try again"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSwitchMode = () => {
    toast.dismiss();
    onSwitchMode?.();
  };

  return (
    <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-purple-100">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
      <div className="mb-6 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-fuchsia-500 to-purple-600 rounded-full mx-auto flex items-center justify-center mb-4">
          <LogIn className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
        <p className="text-gray-500 text-sm mt-1">
          Sign In to continue to TaskManager
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        {LOGIN_FIELDS.map(
          ({ name, type, placeholder, icon: Icon, isPassword }) => (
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
              {isPassword && (
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="ml-2 text-gray-500 hover:text-purple-500 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              )}
            </div>
          )
        )}
        <div className="flex items-center">
          <input
            type="checkbox"
            id="rememberMe"
            checked={rememberMe}
            onChange={() => setRememberMe(!rememberMe)}
            className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
            required
          />
          <label htmlFor="rememberMe" className="ml-2 blck text-gray-700">
            Remember Me
          </label>
        </div>
        <button type="submit" className={BUTTON_CLASSES} disabled={loading}>
          {loading ? (
            "Logging In..."
          ) : (
            <>
              <LogIn className="w-4 h-4" />
              Log In
            </>
          )}
        </button>
      </form>
      <p className="text-center text-sm text-gray-600 mt-6">
        Don't have an account?{" "}
        <button
          onClick={handleSwitchMode}
          className="text-purple-600 hover:text-purple-700 hover:underline font-medium transition-colors"
        >
          Sign Up
        </button>
      </p>
    </div>
  );
};

export default Login;
