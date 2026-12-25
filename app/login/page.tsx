import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { signIn, signUp } from "./actions";
import styles from "@/components/auth.module.css";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
    message?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const configured = isSupabaseConfigured();

  return (
    <main className={styles.authPage}>
      <section className={styles.authCard} aria-labelledby="login-title">
        <div className={styles.authBrand}>
          <span className={styles.authMark}>A</span>
          <span className={styles.authBrandCopy}>
            <strong>ASSESSMENT WORKSPACE</strong>
            <small>EDUCATOR ACCESS</small>
          </span>
        </div>

        <p className={styles.authEyebrow}>SECURE WORKSPACE</p>
        <h1 id="login-title" className={styles.authTitle}>
          Sign in to continue
        </h1>
        <p className={styles.authDescription}>
          Access your teaching workspace, assessments and class tools.
        </p>

        {params.error ? (
          <p className={styles.authAlert} role="alert">{params.error}</p>
        ) : null}
        {params.message ? (
          <p className={styles.authSuccess} role="status">{params.message}</p>
        ) : null}
        {!configured ? (
          <p className={styles.authNotice} role="status">
            The account interface is ready, but this deployment is not connected
            to the dedicated Supabase project yet. Add its URL and publishable
            key to enable sign-in and registration.
          </p>
        ) : null}

        <form action={signIn} className={styles.authForm}>
          <label className={styles.authField}>
            Email address
            <input
              className={styles.authInput}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label className={styles.authField}>
            Password
            <input
              className={styles.authInput}
              name="password"
              type="password"
              autoComplete="current-password"
              minLength={8}
              required
            />
          </label>
          <button className={styles.primaryButton} type="submit" disabled={!configured}>
            Sign in
          </button>
        </form>

        <div className={styles.authDivider}>NEW TO THE WORKSPACE?</div>

        <form action={signUp} className={styles.authForm}>
          <label className={styles.authField}>
            Your name <span className={styles.optionalLabel}>OPTIONAL</span>
            <input
              className={styles.authInput}
              name="name"
              type="text"
              autoComplete="name"
              maxLength={80}
              placeholder="How should we address you?"
            />
          </label>
          <label className={styles.authField}>
            Email address
            <input
              className={styles.authInput}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label className={styles.authField}>
            Create password
            <input
              className={styles.authInput}
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
            />
            <small className={styles.fieldHint}>Use at least 8 characters.</small>
          </label>
          <button className={styles.secondaryButton} type="submit" disabled={!configured}>
            Create account
          </button>
        </form>

        <footer className={styles.authFooter}>
          <Link href="/">Return to product preview</Link>
          <span>Private workspace access · No public learner data</span>
        </footer>
      </section>
    </main>
  );
}
