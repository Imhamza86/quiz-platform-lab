import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createWorkspace } from "./actions";
import { signOut } from "@/app/login/actions";
import styles from "@/components/auth.module.css";

export const dynamic = "force-dynamic";

type WorkspacesPageProps = {
  searchParams: Promise<{
    created?: string;
    error?: string;
  }>;
};

export default async function WorkspacesPage({
  searchParams,
}: WorkspacesPageProps) {
  const params = await searchParams;

  if (!isSupabaseConfigured()) {
    return (
      <main className={styles.authPage}>
        <section className={styles.authCard} aria-labelledby="workspace-setup-title">
          <div className={styles.authBrand}>
            <span className={styles.authMark}>A</span>
            <span className={styles.authBrandCopy}>
              <strong>ASSESSMENT WORKSPACE</strong>
              <small>ACCOUNT FOUNDATION</small>
            </span>
          </div>
          <p className={styles.authEyebrow}>BACKEND CONNECTION</p>
          <h1 id="workspace-setup-title" className={styles.authTitle}>
            Connect the dedicated workspace
          </h1>
          <p className={styles.authDescription}>
            The database and security policies are ready. Add the dedicated
            Supabase URL and publishable key to this deployment before opening
            account and workspace features.
          </p>
          <Link className={styles.secondaryButton} href="/login">
            Return to sign in
          </Link>
        </section>
      </main>
    );
  }

  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  const userId = authData?.user?.id;
  if (authError || !userId) {
    redirect("/login");
  }

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id, role, status, created_at")
    .eq("user_id", userId)
    .eq("status", "active")
    .order("created_at", { ascending: true });

  const workspaceIds = (memberships ?? []).map((membership) => membership.workspace_id);
  const { data: workspaceRows, error: workspaceError } = workspaceIds.length
    ? await supabase.from("workspaces").select("id, name").in("id", workspaceIds)
    : { data: [], error: null };

  const workspaceNames = new Map(
    (workspaceRows ?? []).map((workspace) => [workspace.id, workspace.name]),
  );

  return (
    <main className={styles.authPage}>
      <section className={styles.authCard} aria-labelledby="workspaces-title">
        <header className={styles.authHeader}>
          <div className={styles.authBrand}>
            <span className={styles.authMark}>A</span>
            <span className={styles.authBrandCopy}>
              <strong>ASSESSMENT WORKSPACE</strong>
              <small>YOUR ORGANIZATION</small>
            </span>
          </div>
          <form action={signOut}>
            <button className={styles.textButton} type="submit">
              Sign out
            </button>
          </form>
        </header>

        <p className={styles.authEyebrow}>WORKSPACE SELECTOR</p>
        <h1 id="workspaces-title" className={styles.authTitle}>
          Your workspaces
        </h1>
        <p className={styles.authDescription}>
          Create a workspace for your teaching team or continue with one you
          already belong to.
        </p>

        {params.error ? (
          <p className={styles.authAlert} role="alert">{params.error}</p>
        ) : null}
        {params.created ? (
          <p className={styles.authSuccess} role="status">
            Workspace created. It is now linked to your account.
          </p>
        ) : null}
        {membershipError || workspaceError ? (
          <p className={styles.authAlert} role="alert">
            We could not load your workspace list. Refresh and try again.
          </p>
        ) : null}

        <div className={styles.workspaceList}>
          {(memberships ?? []).map((membership) => (
            <article className={styles.workspaceItem} key={membership.workspace_id}>
              <span className={styles.workspaceInitial}>
                {(workspaceNames.get(membership.workspace_id) ?? "W").slice(0, 1).toUpperCase()}
              </span>
              <span className={styles.workspaceCopy}>
                <strong>{workspaceNames.get(membership.workspace_id) ?? "Workspace"}</strong>
                <small>{membership.role} · active membership</small>
              </span>
              <span className={styles.workspaceStatus}>ACTIVE</span>
            </article>
          ))}
          {!memberships?.length && !membershipError ? (
            <p className={styles.emptyState}>
              No workspaces yet. Create your first one below.
            </p>
          ) : null}
        </div>

        <div className={styles.authDivider}>CREATE A WORKSPACE</div>
        <form action={createWorkspace} className={styles.authForm}>
          <label className={styles.authField}>
            Workspace name
            <input
              className={styles.authInput}
              name="name"
              type="text"
              minLength={2}
              maxLength={80}
              placeholder="e.g. Keystone Learning"
              required
            />
          </label>
          <button className={styles.primaryButton} type="submit">
            Create workspace
          </button>
        </form>

        <footer className={styles.authFooter}>
          <Link href="/">Return to product preview</Link>
          <span>Workspace access is enforced by database policies.</span>
        </footer>
      </section>
    </main>
  );
}
