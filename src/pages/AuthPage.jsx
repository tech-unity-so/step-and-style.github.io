import { useState } from "react";
import { BrandMark } from "../components/Icons";

function readUsers() {
  try {
    const saved = JSON.parse(localStorage.getItem("stepStyleUsers") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setError("");
    const users = readUsers();
    const cleanEmail = email.trim().toLowerCase();

    if (mode === "register") {
      if (!name.trim()) return setError("Fadlan geli magacaaga.");
      if (password.length < 6) return setError("Password-ku waa inuu ugu yaraan 6 xaraf ahaadaa.");
      if (password !== confirm) return setError("Labada password isma laha.");
      if (users.some((user) => user.email === cleanEmail)) return setError("Email-kan horay ayaa loo diiwaangeliyey.");
      const user = { name: name.trim(), email: cleanEmail, password };
      localStorage.setItem("stepStyleUsers", JSON.stringify([...users, user]));
      onLogin({ name: user.name, email: user.email });
      return;
    }

    const user = users.find((item) => item.email === cleanEmail && item.password === password);
    if (!user) return setError("Email ama password waa khalad. Fadlan isku day mar kale.");
    onLogin({ name: user.name, email: user.email });
  };

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="auth-visual-content">
          <BrandMark size={54} />
          <span className="eyebrow eyebrow-light">STEP INTO YOUR STYLE</span>
          <h1>Walk with<br /><em>Confidence.</em></h1>
          <p>Discover shoes and bags that make every step unforgettable.</p>
          <div className="auth-visual-bottom">KU SOCO KALSOONI · MOGADISHU, SOMALIA</div>
        </div>
      </div>
      <div className="auth-panel">
        <div className="auth-form-wrap">
          <div className="auth-brand-mobile"><BrandMark size={38} /><span>Step &amp; Style</span></div>
          <span className="eyebrow">WELCOME TO STEP &amp; STYLE</span>
          <h2>{mode === "login" ? "Welcome back" : "Create your account"}</h2>
          <p className="auth-intro">{mode === "login" ? "Sign in to continue to your account." : "Join us and find your next favourite style."}</p>
          <div className="auth-tabs">
            <button className={mode === "login" ? "selected" : ""} onClick={() => { setMode("login"); setError(""); }}>Sign In</button>
            <button className={mode === "register" ? "selected" : ""} onClick={() => { setMode("register"); setError(""); }}>Create Account</button>
          </div>
          <form onSubmit={submit} className="auth-form">
            {mode === "register" && <label>Full name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" autoComplete="name" required /></label>}
            <label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" autoComplete="email" required /></label>
            <label>Password<div className="auth-password"><input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" autoComplete={mode === "login" ? "current-password" : "new-password"} required /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide" : "Show"}</button></div></label>
            {mode === "register" && <label>Confirm password<input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat your password" autoComplete="new-password" required /></label>}
            {error && <div className="auth-error" role="alert">{error}</div>}
            <button className="auth-submit" type="submit">{mode === "login" ? "Sign In" : "Create Account"}<span>→</span></button>
          </form>
          <p className="auth-switch">{mode === "login" ? "New to Step & Style?" : "Already have an account?"} <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>{mode === "login" ? "Create an account" : "Sign in"}</button></p>
          <p className="auth-note">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
        </div>
      </div>
    </div>
  );
}
