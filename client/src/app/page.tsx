"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Dashboard } from "@/components/Dashboard/Dashbaord";
import { useEffect } from "react";
import Loader from "@/components/Loader/Loader";

export default function Home() {
  const router = useRouter();
  const { user, loading, isAuthenticated, logout } = useAuth();


  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [loading, isAuthenticated, router]);


  if (loading) {
    return <Loader />;
  }


  if (!isAuthenticated) {
    return null;
  }

  return (
    <Dashboard
      userName={user?.fullName ?? "User"}
      onLogout={logout}
    />
  );
}