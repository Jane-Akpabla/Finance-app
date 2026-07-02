import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  AuthShell,
  authHeadLinks,
  inputStyle,
  labelStyle,
  msgStyle,
  primaryBtnStyle,
} from "@/components/auth-shell";

export const Route = createFileRoute("/reset-password")({
  ssr: false,
  component: ResetPasswordPage,
  head: () => ({
    meta: [
      { title: "Reset password — Project Zenith · Aureum" },
      { name: "description", content: "Set a new password for your Aureum account." },
    ],
    links: authHeadLinks(),
  }),
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") setReady(true);
    });
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setNotice("Password updated. Redirecting…");
      setTimeout(() => navigate({ to: "/" }), 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update password");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title="Set a new password"
      subtitle="Choose a strong password to secure your account."
    >
      {!ready ? (
        <p style={{ fontSize: 13, color: "#b8b3a5", textAlign: "center" }}>
          Validating reset link…
        </p>
      ) : (
        <form onSubmit={submit}>
          <label style={labelStyle}>New password</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            autoComplete="new-password"
          />
          <label style={{ ...labelStyle, margin: "14px 0 6px" }}>Confirm password</label>
          <input
            type="password"
            required
            minLength={6}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            style={inputStyle}
            autoComplete="new-password"
          />

          {error && <div style={msgStyle("#f87171")}>{error}</div>}
          {notice && <div style={msgStyle("#4ade80")}>{notice}</div>}

          <button
            type="submit"
            disabled={busy}
            style={{ ...primaryBtnStyle, opacity: busy ? 0.7 : 1 }}
          >
            {busy ? "Updating…" : "Update password"}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
