import { useEffect, useState, type FormEvent } from "react";
import { LockKeyhole, X } from "lucide-react";
import { supabase } from "../utils/supabase";

type AdminLoginProps = {
  onAuthenticated: (email: string) => void;
  onClose: () => void;
};

async function isAllowedAdmin(userId: string): Promise<boolean> {
  if (!supabase) return false;
  const { data, error } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userId)
    .eq("enabled", true)
    .maybeSingle();
  return !error && Boolean(data);
}

export default function AdminLogin({
  onAuthenticated,
  onClose,
}: AdminLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    async function restoreSession() {
      if (!supabase) return;
      const { data, error } = await supabase.auth.getSession();
      if (!active) return;
      if (error) {
        setMessage("Could not verify the saved sign-in. Please sign in again.");
        return;
      }
      const session = data.session;
      if (!session) return;
      const allowed = await isAllowedAdmin(session.user.id);
      if (!active) return;
      if (allowed) {
        onAuthenticated(session.user.email ?? "Administrator");
      } else {
        await supabase.auth.signOut();
        setMessage("This account is not authorized to access the admin dashboard.");
      }
    }
    void restoreSession();
    return () => {
      active = false;
    };
  }, [onAuthenticated]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    if (!supabase) {
      setMessage("Admin login is not configured. Add the Supabase project settings and redeploy.");
      return;
    }
    setBusy(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error || !data.user) {
      setMessage(error?.message ?? "Could not sign in with those credentials.");
      setBusy(false);
      return;
    }
    const allowed = await isAllowedAdmin(data.user.id);
    if (!allowed) {
      await supabase.auth.signOut();
      setMessage("This account is not authorized to access the admin dashboard.");
      setBusy(false);
      return;
    }
    setBusy(false);
    onAuthenticated(data.user.email ?? email.trim());
  }

  const configured = Boolean(supabase);

  return (
    <div
      className="overlay"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section
        className="admin-login"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-login-title"
      >
        <div className="admin-login__header">
          <div>
            <span className="eyebrow">Korean Beauty City</span>
            <h2 id="admin-login-title">Admin sign in</h2>
          </div>
          <button className="header-icon" onClick={onClose} aria-label="Close admin sign in">
            <X size={20} />
          </button>
        </div>
        <p>Use your authorized store administrator account.</p>
        <form className="admin-login__form" onSubmit={signIn}>
          <label>
            Email address
            <input
              autoComplete="username"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={!configured || busy}
            />
          </label>
          <label>
            Password
            <input
              autoComplete="current-password"
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={!configured || busy}
            />
          </label>
          <button className="button button--primary" type="submit" disabled={!configured || busy}>
            <LockKeyhole size={15} />
            {busy ? "Verifying access..." : "Sign in"}
          </button>
        </form>
        {!configured && (
          <p className="admin-login__message admin-login__message--info" role="status">
            Supabase is not configured for this deployment. See the admin authentication setup in the README.
          </p>
        )}
        {message && <p className="admin-login__message" role="alert">{message}</p>}
      </section>
    </div>
  );
}