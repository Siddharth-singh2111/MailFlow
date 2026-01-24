import http from "@/services/http";

export const login = (email: string, password: string) =>
  http.post("/auth/login", { email, password }).then(res => res.data);

export const register = (email: string, password: string) =>
  http.post("/auth/register", { email, password }).then(res => res.data);
