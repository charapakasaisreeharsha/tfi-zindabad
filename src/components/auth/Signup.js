// Signup.js — DROP IN REPLACEMENT, keeps your exact UI & classes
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

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // if user already logged-in, redirect
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) navigate("/home");
    };
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) navigate("/home");
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    // 1) sign up user in Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
      return;
    }

    // If Supabase returns a user immediately (often on local dev)
    const user = data?.user ?? null;

    // 2) If user exists now, create profile row (profiles table must exist)
    if (user) {
      try {
        // Insert profile linking to auth.users id
        const { error: insertError } = await supabase.from('profiles').upsert({
          id: user.id,
          username: username || '',
          email: email,
          phone_number: phone || '',
          created_at: new Date().toISOString()
        }, { returning: 'minimal' });

        if (insertError) {
          console.error('Error creating profile:', insertError);
          throw insertError;
        }
      } catch (err) {
        console.error('Failed to create profile:', err);
        throw err;
      }
    }

    // 3) Inform user and send to login (or keep them on page if using magic link)
    alert("✅ Signup successful! If your project requires email confirmation, check your inbox.");
    setLoading(false);

    // If your expected post-signup route is /login, go there. Otherwise use /home if auto-confirmation.
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <div className="auth-left">{/* placeholder for future image or animation */}</div>

      <div className="auth-right">
        <h2>Create Account</h2>
        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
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
          <input
            type="tel"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <button disabled={loading} type="submit">
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        {errorMsg && <p className="error">{errorMsg}</p>}

        <p className="auth-link">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}
