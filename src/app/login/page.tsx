"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function LoginPage() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [buttonDisabled, setButtonDisabled] = useState(true);

  const onLogin = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/login", user);

      toast.success("Login successful 🎉");
      console.log("Login successful", response.data);

      router.push("/profile");
    } catch (error: any) {
      console.error(error);
      toast.error(
        error?.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.email && user.password) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-full max-w-md p-8 border border-black rounded-2xl shadow-sm">
        <h1 className="text-2xl font-semibold text-center text-black mb-6">
          {loading ? "Logging in..." : "Log In"}
        </h1>
        <hr className="mb-6 border-black" />

        <div className="flex flex-col space-y-4">
          <div className="flex flex-col">
            <label
              htmlFor="email"
              className="mb-1 text-sm font-medium text-black"
            >
              Email
            </label>
            <input
              type="text"
              id="email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              placeholder="Enter email"
              className="px-3 py-2 border border-black rounded-lg focus:outline-none focus:ring-1 focus:ring-black bg-white text-black"
              disabled={loading}
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="mb-1 text-sm font-medium text-black"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              placeholder="Enter password"
              className="px-3 py-2 border border-black rounded-lg focus:outline-none focus:ring-1 focus:ring-black bg-white text-black"
              disabled={loading}
            />
          </div>

          <button
            disabled={buttonDisabled || loading}
            className={`w-full mt-4 py-2 rounded-lg transition ${
              buttonDisabled || loading
                ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                : "bg-black text-white hover:bg-white hover:text-black hover:border hover:border-black"
            }`}
            onClick={onLogin}
          >
            {loading
              ? "Logging in..."
              : buttonDisabled
              ? "Fill all fields"
              : "Log In"}
          </button>

          <p className="text-center text-sm text-black mt-2">
            Don’t have an account?{" "}
            <Link
              href="/signup"
              className="font-medium hover:underline hover:text-black"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
