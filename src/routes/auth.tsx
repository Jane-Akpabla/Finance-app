import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import {
  AuthShell,
  authHeadLinks,
  inputStyle,
  labelStyle,
  msgStyle,
  primaryBtnStyle,
} from "@/components/auth-shell";

export const Route = createFileRoute("/auth")({
  ssr: false,
  component: AuthPage,
  head: () => ({
    meta: [
      { title: "Sign in — Project Zenith · Aureum" },
      {
        name: "description",
        content:
          "Sign in to Aureum, the flagship personal finance platform from Project Zenith — built for global impact.",
      },
    ],
    links: authHeadLinks(),
  }),
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/" });
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) navigate({ to: "/" });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setNotice("Check your email for a password reset link.");
      } else if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        setNotice("Account created. You can sign in now.");
        setMode("signin");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    setBusy(true);
    setError(null);
    try {
      const result = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: window.location.origin,
      });
      if (result.error)
        throw result.error instanceof Error ? result.error : new Error(String(result.error));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in failed");
      setBusy(false);
    }
  }

  const modeTitle =
    mode === "signin"
      ? "Welcome back"
      : mode === "signup"
        ? "Create your account"
        : "Reset password";
  const modeSubtitle =
    mode === "signin"
      ? "Access your dashboard, reports, and cloud-synced financial data."
      : mode === "signup"
        ? "Join thousands building financial resilience with Project Zenith."
        : "We'll send a secure link to your email.";

  return (
    <AuthShell title={modeTitle} subtitle={modeSubtitle}>
      {mode !== "forgot" && (
        <>
          <button type="button" onClick={google} disabled={busy} style={googleBtnStyle}>
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
              <path
                fill="#FFC107"
                d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"
              />
              <path
                fill="#FF3D00"
                d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"
              />
              <path
                fill="#4CAF50"
                d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"
              />
              <path
                fill="#1976D2"
                d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.6l6.2 5.2C41 35 44 30 44 24c0-1.3-.1-2.3-.4-3.5z"
              />
            </svg>
            Continue with Google
          </button>
          <div style={dividerStyle}>
            <div style={dividerLine} />
            OR
            <div style={dividerLine} />
          </div>
        </>
      )}

      <form onSubmit={submit}>
        <label style={labelStyle}>Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
          autoComplete="email"
        />
        {mode !== "forgot" && (
          <>
            <label style={{ ...labelStyle, margin: "14px 0 6px" }}>Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
            />
          </>
        )}

        {mode === "signin" && (
          <div style={{ textAlign: "right", marginTop: 8 }}>
            <button
              type="button"
              onClick={() => {
                setMode("forgot");
                setError(null);
                setNotice(null);
              }}
              style={linkBtnStyle}
            >
              Forgot password?
            </button>
          </div>
        )}

        {error && <div style={msgStyle("#f87171")}>{error}</div>}
        {notice && <div style={msgStyle("#4ade80")}>{notice}</div>}

        <button
          type="submit"
          disabled={busy}
          style={{ ...primaryBtnStyle, opacity: busy ? 0.7 : 1 }}
        >
          {busy
            ? "Please wait…"
            : mode === "signin"
              ? "Sign in"
              : mode === "signup"
                ? "Create account"
                : "Send reset link"}
        </button>
      </form>

      <p style={{ textAlign: "center", fontSize: 13, color: "#b8b3a5", marginTop: 18 }}>
        {mode === "forgot"
          ? "Remembered it?"
          : mode === "signin"
            ? "New here?"
            : "Already have an account?"}{" "}
        <button
          type="button"
          onClick={() => {
            setMode(mode === "signin" ? "signup" : "signin");
            setError(null);
            setNotice(null);
          }}
          style={{ ...linkBtnStyle, fontWeight: 600 }}
        >
          {mode === "forgot" ? "Sign in" : mode === "signin" ? "Create account" : "Sign in"}
        </button>
      </p>
    </AuthShell>
  );
}

const googleBtnStyle: React.CSSProperties = {
  width: "100%",
  padding: "11px 14px",
  borderRadius: 10,
  border: "1px solid rgba(255,255,255,0.15)",
  background: "#fff",
  color: "#111",
  fontWeight: 600,
  fontSize: 14,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  fontFamily: "Outfit, system-ui, sans-serif",
};

const dividerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  margin: "18px 0",
  color: "#6e6a5e",
  fontSize: 11,
};

const dividerLine: React.CSSProperties = {
  flex: 1,
  height: 1,
  background: "rgba(255,255,255,0.1)",
};

const linkBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "#e8c766",
  cursor: "pointer",
  fontSize: 12,
  fontFamily: "Outfit, system-ui, sans-serif",
};
