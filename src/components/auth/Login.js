import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import "../../css/auth.css";

const PasswordInput = ({ placeholder, value, onChange }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="password-input-container">
      <input
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
      />
      <button
        type="button"
        className="password-toggle"
        onClick={() => setShowPassword(!showPassword)}
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        <span className="material-icons">
          {showPassword ? "visibility_off" : "visibility"}
        </span>
      </button>
    </div>
  );
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        navigate("/home");
      }
    };
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        navigate("/home");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert("❌ Login failed: " + error.message);
      setLoading(false);
      return;
    }

    const user = data.user;
    if (!user) {
      alert("Unexpected: no user found after login.");
      setLoading(false);
      return;
    }

    // ✅ Check if profile exists
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (profileError && profileError.code === "PGRST116") {
      // no row found → create one
      console.log("Creating missing profile for user:", user.id);
      const { error: insertError } = await supabase.from("profiles").insert([
        {
          id: user.id,
          username: user.user_metadata?.username || "",
          email: user.email,
          phone_number: user.user_metadata?.phone_number || "",
        },
      ]);
      if (insertError) {
        console.error('Error creating profile:', insertError);
        throw insertError;
      }
    } else if (profileError) {
      console.error('Error fetching profile:', profileError);
      throw profileError;
    }

    alert("✅ Login successful!");
    setLoading(false);

    // redirect to lobby for first-time users or intro sequence
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-left">{/* placeholder for future image or animation */}</div>

      <div className="auth-right">
        <h2>Welcome Back</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <PasswordInput
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button disabled={loading} type="submit">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {errorMsg && <p className="error">{errorMsg}</p>}

        <p>
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
