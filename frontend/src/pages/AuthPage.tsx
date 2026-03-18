import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function AuthPage({ mode }: { mode: "login" | "register" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register } = useAuth();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    try {
      setLoading(true);
      setError("");

      if (mode === "login") {
        await login({
          email: String(formData.get("email")),
          password: String(formData.get("password"))
        });
      } else {
        await register({
          name: String(formData.get("name")),
          email: String(formData.get("email")),
          password: String(formData.get("password"))
        });
      }

      navigate(location.state?.from?.pathname || "/dashboard");
    } catch (submitError) {
      setError("Authentication failed. Please verify your details.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-[2rem] bg-white p-8 shadow-lg">
      <h1 className="text-3xl font-semibold text-civic-navy">{mode === "login" ? "Welcome back" : "Create account"}</h1>
      <p className="mt-2 text-sm text-slate-500">
        {mode === "login" ? "Sign in to track and manage complaints." : "Register as a citizen to report civic issues."}
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        {mode === "register" ? (
          <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" name="name" placeholder="Full name" required />
        ) : null}
        <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" name="email" type="email" placeholder="Email" required />
        <input className="w-full rounded-2xl border border-slate-200 px-4 py-3" name="password" type="password" placeholder="Password" required />
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
        <button className="w-full rounded-2xl bg-civic-navy px-4 py-3 text-white" disabled={loading} type="submit">
          {loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
        </button>
      </form>

      <p className="mt-4 text-sm text-slate-500">
        {mode === "login" ? "Need an account?" : "Already registered?"}{" "}
        <Link className="text-civic-teal" to={mode === "login" ? "/register" : "/login"}>
          {mode === "login" ? "Register here" : "Login here"}
        </Link>
      </p>
    </div>
  );
}

