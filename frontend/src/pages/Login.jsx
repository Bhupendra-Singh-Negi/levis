import { useState } from "react";
import api from "../services/auth";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

/* ─── inline styles (no external CSS needed) ─────────────────────────── */
const S = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#f5f3ef",
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
  },
  main: {
    flex: 1,
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    minHeight: "calc(100vh - 56px)",
  },
  /* ── left panel: brand image side ── */
  left: {
    position: "relative",
    background: "#111",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    padding: "48px",
  },
  leftImg: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    opacity: 0.45,
  },
  leftContent: { position: "relative", zIndex: 1 },
  redTag: {
    display: "inline-block",
    background: "#E63027",
    color: "#fff",
    fontSize: "10px",
    fontWeight: 800,
    letterSpacing: "0.2em",
    padding: "4px 10px",
    marginBottom: "20px",
    textTransform: "uppercase",
  },
  leftHeading: {
    color: "#fff",
    fontSize: "clamp(2.8rem, 5vw, 4.5rem)",
    fontWeight: 900,
    fontFamily: "'Arial Black', sans-serif",
    textTransform: "uppercase",
    letterSpacing: "-0.02em",
    lineHeight: 1,
    marginBottom: "16px",
  },
  leftSub: {
    color: "rgba(255,255,255,0.6)",
    fontSize: "14px",
    lineHeight: 1.6,
  },
  /* ── right panel: form side ── */
  right: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "48px clamp(32px, 8%, 80px)",
    background: "#fff",
  },
  logo: {
    fontSize: "1.6rem",
    fontWeight: 900,
    fontFamily: "'Arial Black', sans-serif",
    letterSpacing: "-0.02em",
    color: "#E63027",
    marginBottom: "40px",
  },
  eyebrow: {
    fontSize: "10px",
    fontWeight: 800,
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "#E63027",
    marginBottom: "10px",
  },
  heading: {
    fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
    fontWeight: 900,
    fontFamily: "'Arial Black', sans-serif",
    textTransform: "uppercase",
    letterSpacing: "-0.02em",
    color: "#111",
    marginBottom: "8px",
  },
  subtext: {
    fontSize: "14px",
    color: "#888",
    marginBottom: "36px",
  },
  label: {
    display: "block",
    fontSize: "10px",
    fontWeight: 800,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    color: "#111",
    marginBottom: "6px",
  },
  inputWrap: { marginBottom: "20px" },
  input: {
    width: "100%",
    padding: "13px 16px",
    fontSize: "14px",
    border: "1.5px solid #e0e0e0",
    outline: "none",
    background: "#fafafa",
    color: "#111",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
    borderRadius: "2px",
  },
  inputFocus: { borderColor: "#E63027", background: "#fff" },
  forgotRow: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "-12px",
    marginBottom: "28px",
  },
  forgot: {
    fontSize: "12px",
    color: "#888",
    textDecoration: "none",
    fontWeight: 600,
  },
  btn: {
    width: "100%",
    padding: "15px",
    background: "#111",
    color: "#fff",
    border: "none",
    fontSize: "12px",
    fontWeight: 800,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    cursor: "pointer",
    transition: "background 0.2s",
    marginBottom: "16px",
    borderRadius: "2px",
  },
  btnHover: { background: "#E63027" },
  divider: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    margin: "8px 0 16px",
    color: "#ccc",
    fontSize: "11px",
  },
  divLine: { flex: 1, height: "1px", background: "#e8e8e8" },
  googleBtn: {
    width: "100%",
    padding: "13px",
    background: "#fff",
    color: "#111",
    border: "1.5px solid #e0e0e0",
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "0.05em",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "28px",
    borderRadius: "2px",
    transition: "border-color 0.2s",
  },
  signupRow: {
    fontSize: "13px",
    color: "#888",
    textAlign: "center",
  },
  signupLink: {
    color: "#E63027",
    fontWeight: 700,
    textDecoration: "none",
  },
  errorBox: {
    background: "#fff0ef",
    border: "1px solid #E63027",
    color: "#E63027",
    fontSize: "13px",
    padding: "10px 14px",
    marginBottom: "20px",
    fontWeight: 600,
    borderRadius: "2px",
  },
};

/* ─── component ────────────────────────────────────────────────────────── */
function Login() {
  const navigate = useNavigate();

  const [form, setForm]           = useState({ email: "", password: "" });
  const [focusedField, setFocus]  = useState(null);
  const [btnHover, setBtnHover]   = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [showPass, setShowPass]   = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/login", form);
      localStorage.setItem("isLoggedIn", "true");
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div style={S.page}>
        <div style={S.main}>

          {/* ── LEFT: brand panel ── */}
          <div style={S.left}>
            <img
              src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900&q=80"
              alt="Levi's denim"
              style={S.leftImg}
            />
            <div style={S.leftContent}>
              <span style={S.redTag}>Member Exclusive</span>
              <h2 style={S.leftHeading}>
                Original<br />Since 1853
              </h2>
              <p style={S.leftSub}>
                Sign in to unlock RedTab rewards,<br />
                early sale access and order tracking.
              </p>
            </div>
          </div>

          {/* ── RIGHT: form panel ── */}
          <div style={S.right}>
            <div style={S.logo}>LEVI'S®</div>

            <p style={S.eyebrow}>Welcome back</p>
            <h1 style={S.heading}>Sign In</h1>
            <p style={S.subtext}>Access your account and RedTab rewards.</p>

            {/* Error message */}
            {error && <div style={S.errorBox}>{error}</div>}

            <form onSubmit={submitHandler} noValidate>
              {/* Email */}
              <div style={S.inputWrap}>
                <label style={S.label} htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocus("email")}
                  onBlur={() => setFocus(null)}
                  style={{
                    ...S.input,
                    ...(focusedField === "email" ? S.inputFocus : {}),
                  }}
                />
              </div>

              {/* Password */}
              <div style={S.inputWrap}>
                <label style={S.label} htmlFor="password">Password</label>
                <div style={{ position: "relative" }}>
                  <input
                    id="password"
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    required
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    onFocus={() => setFocus("password")}
                    onBlur={() => setFocus(null)}
                    style={{
                      ...S.input,
                      paddingRight: "44px",
                      ...(focusedField === "password" ? S.inputFocus : {}),
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    style={{
                      position: "absolute", right: "14px", top: "50%",
                      transform: "translateY(-50%)", background: "none",
                      border: "none", cursor: "pointer", padding: 0,
                      color: "#aaa", fontSize: "13px", fontWeight: 700,
                    }}
                    aria-label={showPass ? "Hide password" : "Show password"}
                  >
                    {showPass ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                onMouseEnter={() => setBtnHover(true)}
                onMouseLeave={() => setBtnHover(false)}
                style={{
                  ...S.btn,
                  ...(btnHover && !loading ? S.btnHover : {}),
                  opacity: loading ? 0.7 : 1,
                }}
              >
                {loading ? "Signing in…" : "Sign In"}
              </button>
            </form>


            {/* Sign up link */}
            <p style={S.signupRow}>
              New to Levi's?{" "}
              <Link to="/register" style={S.signupLink}>Create an account →</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;