"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

interface UserData {
  id: string;
  email: string;
  name: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserData | null>(null);
  const router = useRouter();

  // Fetch user details when page loads
  useEffect(() => {
    const getUserDetails = async () => {
      try {
        const response = await axios.get("/api/users/me");
        setUser(response.data); // expects { id, email, name }
      } catch (error: any) {
        console.log("Error fetching user:", error);
        router.push("/login"); // redirect if not logged in
      }
    };
    getUserDetails();
  }, [router]);

  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      router.push("/login");
    } catch (error: any) {
      console.log("Logout error:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      <h1 className="text-2xl font-semibold text-black mb-6">Profile Page</h1>

      {user ? (
        <div className="bg-gray-100 rounded-xl p-6 shadow-md text-center w-80">
          <p className="text-lg font-medium text-gray-800">
            Welcome, <span className="font-bold">{user.name}</span> 🎉
          </p>
          <p className="text-gray-600 mt-2">Email: {user.email}</p>
          <p className="text-gray-600">User ID: {user.id}</p>
        </div>
      ) : (
        <p className="text-gray-500">Loading user details...</p>
      )}

      <button
        onClick={logout}
        className="mt-6 px-6 py-2 rounded-2xl bg-black text-white font-medium shadow-md hover:bg-gray-800 transition-all"
      >
        Logout
      </button>
    </div>
  );
}
