import { useState } from "react";
import api from "../services/auth";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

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
  /* ── left: brand panel ── */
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
    opacity: 0.4,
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
    fontSize: "clamp(2.4rem, 4.5vw, 4rem)",
    fontWeight: 900,
    fontFamily: "'Arial Black', sans-serif",
    textTransform: "uppercase",
    letterSpacing: "-0.02em",
    lineHeight: 1.05,
    marginBottom: "16px",
  },
  leftSub: {
    color: "rgba(255,255,255,0.55)",
    fontSize: "14px",
    lineHeight: 1.7,
  },
  perks: {
    marginTop: "28px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  perk: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "rgba(255,255,255,0.8)",
    fontSize: "13px",
    fontWeight: 500,
  },
  perkDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#E63027",
    flexShrink: 0,
  },
  /* ── right: form panel ── */
  right: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "40px clamp(28px, 7%, 72px)",
    background: "#fff",
    overflowY: "auto",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: 900,
    fontFamily: "'Arial Black', sans-serif",
    letterSpacing: "-0.02em",
    color: "#E63027",
    marginBottom: "32px",
  },
  eyebrow: {
    fontSize: "10px",
    fontWeight: 800,
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "#E63027",
    marginBottom: "8px",
  },
  heading: {
    fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
    fontWeight: 900,
    fontFamily: "'Arial Black', sans-serif",
    textTransform: "uppercase",
    letterSpacing: "-0.02em",
    color: "#111",
    marginBottom: "6px",
  },
  subtext: {
    fontSize: "13px",
    color: "#888",
    marginBottom: "28px",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },
  inputWrap: { marginBottom: "18px" },
  label: {
    display: "block",
    fontSize: "10px",
    fontWeight: 800,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    color: "#111",
    marginBottom: "6px",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    fontSize: "14px",
    border: "1.5px solid #e0e0e0",
    outline: "none",
    background: "#fafafa",
    color: "#111",
    boxSizing: "border-box",
    transition: "border-color 0.2s, background 0.2s",
    borderRadius: "2px",
  },
  inputFocus: { borderColor: "#E63027", background: "#fff" },
  inputError: { borderColor: "#E63027", background: "#fff8f8" },
  hint: { fontSize: "11px", color: "#bbb", marginTop: "4px" },
  errText: { fontSize: "11px", color: "#E63027", marginTop: "4px", fontWeight: 600 },
  /* password strength */
  strengthRow: { display: "flex", gap: "4px", marginTop: "8px" },
  strengthBar: (level, active) => ({
    flex: 1, height: "3px", borderRadius: "2px",
    background: active
      ? level <= 1 ? "#E63027" : level === 2 ? "#f59e0b" : "#22c55e"
      : "#e8e8e8",
    transition: "background 0.3s",
  }),
  strengthLabel: (level) => ({
    fontSize: "11px", marginTop: "4px", fontWeight: 700,
    color: level <= 1 ? "#E63027" : level === 2 ? "#f59e0b" : "#22c55e",
  }),
  checkRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    marginBottom: "24px",
    marginTop: "4px",
  },
  checkbox: {
    width: "16px", height: "16px", marginTop: "1px",
    accentColor: "#E63027", flexShrink: 0, cursor: "pointer",
  },
  checkLabel: { fontSize: "12px", color: "#888", lineHeight: 1.5 },
  checkLink: { color: "#E63027", fontWeight: 700, textDecoration: "none" },
  btn: {
    width: "100%",
    padding: "14px",
    background: "#111",
    color: "#fff",
    border: "none",
    fontSize: "12px",
    fontWeight: 800,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    cursor: "pointer",
    transition: "background 0.2s",
    marginBottom: "20px",
    borderRadius: "2px",
  },
  divider: {
    display: "flex", alignItems: "center",
    gap: "12px", margin: "4px 0 16px",
    color: "#ccc", fontSize: "11px",
  },
  divLine: { flex: 1, height: "1px", background: "#e8e8e8" },
  googleBtn: {
    width: "100%",
    padding: "12px",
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
    marginBottom: "24px",
    borderRadius: "2px",
    transition: "border-color 0.2s",
  },
  loginRow: { fontSize: "13px", color: "#888", textAlign: "center" },
  loginLink: { color: "#E63027", fontWeight: 700, textDecoration: "none" },
  errorBox: {
    background: "#fff0ef",
    border: "1px solid #E63027",
    color: "#E63027",
    fontSize: "13px",
    padding: "10px 14px",
    marginBottom: "18px",
    fontWeight: 600,
    borderRadius: "2px",
  },
  successBox: {
    background: "#f0fff4",
    border: "1px solid #22c55e",
    color: "#15803d",
    fontSize: "13px",
    padding: "10px 14px",
    marginBottom: "18px",
    fontWeight: 600,
    borderRadius: "2px",
  },
};

/* ── password strength scorer ─────────────────────────────── */
function scorePassword(pw) {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(s, 3);
}
const strengthLabel = ["", "Weak", "Fair", "Strong"];

/* ── component ─────────────────────────────────────────────── */
function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [confirmPass, setConfirmPass]   = useState("");
  const [agreed, setAgreed]             = useState(false);
  const [focusedField, setFocus]        = useState(null);
  const [showPass, setShowPass]         = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState("");
  const [success, setSuccess]           = useState("");
  const [btnHover, setBtnHover]         = useState(false);
  const [touched, setTouched]           = useState({});

  const strength = scorePassword(form.password);
  const passMatch = confirmPass === "" || form.password === confirmPass;
  const emailValid = !touched.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  const usernameValid = !touched.username || form.username.length >= 3;

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    if (!passMatch) { setError("Passwords do not match."); return; }
    if (!agreed)    { setError("Please accept the Terms & Privacy Policy."); return; }
    setLoading(true);
    try {
      await api.post("/register", form);
      setSuccess("Account created! Redirecting to login…");
      setTimeout(() => navigate("/login"), 1800);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const field = (name, opts = {}) => ({
    value: form[name] ?? opts.value,
    placeholder: opts.placeholder,
    type: opts.type || "text",
    autoComplete: opts.autoComplete,
    required: true,
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
    onFocus: () => setFocus(name),
    onBlur: () => { setFocus(null); setTouched((t) => ({ ...t, [name]: true })); },
    style: {
      ...S.input,
      ...(focusedField === name ? S.inputFocus : {}),
      ...(opts.hasError ? S.inputError : {}),
    },
  });

  return (
    <>
      <Navbar />
      <div style={S.page}>
        <div style={S.main}>

          {/* ── LEFT panel ── */}
          <div style={S.left}>
            <img
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=80"
              alt="Levi's lifestyle"
              style={S.leftImg}
            />
            <div style={S.leftContent}>
              <span style={S.redTag}>RedTab Members</span>
              <h2 style={S.leftHeading}>
                Join the<br />Levi's® Family
              </h2>
              <p style={S.leftSub}>
                Create your account and unlock a world of denim.
              </p>
              <div style={S.perks}>
                {[
                  "Early access to sales & new drops",
                  "Earn RedTab loyalty points",
                  "Free shipping on orders above ₹999",
                  "Exclusive member-only offers",
                ].map((p) => (
                  <div key={p} style={S.perk}>
                    <div style={S.perkDot} />
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT panel ── */}
          <div style={S.right}>
            <div style={S.logo}>LEVI'S®</div>

            <p style={S.eyebrow}>Get started</p>
            <h1 style={S.heading}>Create Account</h1>
            <p style={S.subtext}>It's free. Always will be.</p>

            {error   && <div style={S.errorBox}>⚠ {error}</div>}
            {success && <div style={S.successBox}>✓ {success}</div>}

            <form onSubmit={submitHandler} noValidate>

              {/* Username + Email row */}
              <div style={S.row}>
                <div style={S.inputWrap}>
                  <label style={S.label} htmlFor="username">Username</label>
                  <input id="username" {...field("username", {
                    placeholder: "levis_fan",
                    autoComplete: "username",
                    hasError: touched.username && !usernameValid,
                  })} />
                  {touched.username && !usernameValid
                    ? <p style={S.errText}>Min 3 characters</p>
                    : <p style={S.hint}>Visible on your profile</p>
                  }
                </div>

                <div style={S.inputWrap}>
                  <label style={S.label} htmlFor="email">Email</label>
                  <input id="email" {...field("email", {
                    placeholder: "you@example.com",
                    type: "email",
                    autoComplete: "email",
                    hasError: touched.email && !emailValid,
                  })} />
                  {touched.email && !emailValid
                    ? <p style={S.errText}>Enter a valid email</p>
                    : <p style={S.hint}>For order updates & offers</p>
                  }
                </div>
              </div>

              {/* Password */}
              <div style={S.inputWrap}>
                <label style={S.label} htmlFor="password">Password</label>
                <div style={{ position: "relative" }}>
                  <input
                    id="password"
                    type={showPass ? "text" : "password"}
                    placeholder="Create a strong password"
                    autoComplete="new-password"
                    required
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    onFocus={() => setFocus("password")}
                    onBlur={() => setFocus(null)}
                    style={{
                      ...S.input,
                      paddingRight: "52px",
                      ...(focusedField === "password" ? S.inputFocus : {}),
                    }}
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    style={{
                      position: "absolute", right: "12px", top: "50%",
                      transform: "translateY(-50%)", background: "none",
                      border: "none", cursor: "pointer", padding: 0,
                      color: "#aaa", fontSize: "11px", fontWeight: 800,
                      letterSpacing: "0.05em",
                    }}
                    aria-label={showPass ? "Hide password" : "Show password"}
                  >
                    {showPass ? "HIDE" : "SHOW"}
                  </button>
                </div>
                {/* Strength meter */}
                {form.password && (
                  <>
                    <div style={S.strengthRow}>
                      {[1, 2, 3].map((l) => (
                        <div key={l} style={S.strengthBar(strength, l <= strength)} />
                      ))}
                    </div>
                    <p style={S.strengthLabel(strength)}>
                      {strengthLabel[strength]} password
                    </p>
                  </>
                )}
              </div>

              {/* Confirm password */}
              <div style={S.inputWrap}>
                <label style={S.label} htmlFor="confirm">Confirm password</label>
                <div style={{ position: "relative" }}>
                  <input
                    id="confirm"
                    type={showConfirm ? "text" : "password"}
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    required
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    onFocus={() => setFocus("confirm")}
                    onBlur={() => setFocus(null)}
                    style={{
                      ...S.input,
                      paddingRight: "52px",
                      ...(focusedField === "confirm" ? S.inputFocus : {}),
                      ...(!passMatch && confirmPass ? S.inputError : {}),
                    }}
                  />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                    style={{
                      position: "absolute", right: "12px", top: "50%",
                      transform: "translateY(-50%)", background: "none",
                      border: "none", cursor: "pointer", padding: 0,
                      color: "#aaa", fontSize: "11px", fontWeight: 800,
                    }}
                    aria-label={showConfirm ? "Hide" : "Show"}
                  >
                    {showConfirm ? "HIDE" : "SHOW"}
                  </button>
                </div>
                {!passMatch && confirmPass && (
                  <p style={S.errText}>Passwords don't match</p>
                )}
                {passMatch && confirmPass && (
                  <p style={{ ...S.hint, color: "#22c55e", fontWeight: 700 }}>✓ Passwords match</p>
                )}
              </div>

              {/* Terms checkbox */}
              <div style={S.checkRow}>
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  style={S.checkbox}
                />
                <label htmlFor="terms" style={S.checkLabel}>
                  I agree to Levi's{" "}
                  <a href="/terms" style={S.checkLink}>Terms of Service</a>
                  {" "}and{" "}
                  <a href="/privacy" style={S.checkLink}>Privacy Policy</a>.
                  I'm okay receiving offers & updates by email.
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                onMouseEnter={() => setBtnHover(true)}
                onMouseLeave={() => setBtnHover(false)}
                style={{
                  ...S.btn,
                  ...(btnHover && !loading ? { background: "#E63027" } : {}),
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? "not-allowed" : "pointer",
                }}
              >
                {loading ? "Creating account…" : "Create My Account"}
              </button>
            </form>

            {/* Login link */}
            <p style={S.loginRow}>
              Already have an account?{" "}
               <Link
                to="/login"
                className="text-gray-700 hover:text-red-700 font-medium transition"
              >
                Sign in →
              </Link>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Register;