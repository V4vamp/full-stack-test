"use client";

import { useState, useEffect } from "react";
import { authService } from "@/services/authService";
import { LoginPayload, SignupPayload, User } from "@/types/types";

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const data = await authService.getUser();
        setUser(data);
      } catch {
        localStorage.removeItem("auth_token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (data: LoginPayload) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authService.login(data);
      console.log("Full login response:", JSON.stringify(res, null, 2))
      console.log("Token being stored:", res.token);
      localStorage.setItem("auth_token", res.token);
      setUser(res);
      return res;
    } catch (err: any) {
      const message = err.response?.data?.message || "Login failed";
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const signup = async (data: SignupPayload) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authService.signup(data);
      localStorage.setItem("auth_token", res.token);
      setUser(res);
      return res;
    } catch (err: any) {
      const message = err.response?.data?.message || "Signup failed";
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch {
    } finally {
      localStorage.removeItem("auth_token");
      setUser(null);
    }
  };

  return {
    user,
    loading,
    error,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
  };
};