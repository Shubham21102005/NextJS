"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function SignupPage() {
  const router = useRouter();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(true);

  const onSignup = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/signup", user);

      toast.success("Account created successfully!");
      router.push("/login");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.name && user.email && user.password) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-full max-w-md p-8 border border-black rounded-2xl shadow-sm">
        <h1 className="text-2xl font-semibold text-center text-black mb-6">
          Sign Up
        </h1>
        <hr className="mb-6 border-black" />

        <div className="flex flex-col space-y-4">
          {/* Username */}
          <div className="flex flex-col">
            <label
              htmlFor="username"
              className="mb-1 text-sm font-medium text-black"
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              placeholder="Enter username"
              className="px-3 py-2 border border-black rounded-lg focus:outline-none focus:ring-1 focus:ring-black bg-white text-black"
            />
          </div>

          {/* Email */}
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
            />
          </div>

          {/* Password */}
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
            />
          </div>

          {/* Button */}
          <button
            disabled={buttonDisabled || loading}
            className={`w-full mt-4 py-2 rounded-lg transition flex items-center justify-center ${
              buttonDisabled || loading
                ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                : "bg-black text-white hover:bg-white hover:text-black hover:border hover:border-black"
            }`}
            onClick={onSignup}
          >
            {loading ? (
              <span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></span>
            ) : buttonDisabled ? (
              "Fill all fields"
            ) : (
              "Sign Up"
            )}
          </button>

          {/* Redirect */}
          <p className="text-center text-sm text-black mt-2">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium hover:underline hover:text-black"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
