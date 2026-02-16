import { SignIn } from "@clerk/nextjs";
import styles from "@/styles/auth.module.css";

export default function SignInPage() {
  return (
    <div className={styles.authPage}>
      <div className={styles.authBox}>
        <h1 className={styles.authTitle}>Sign In</h1>

        <SignIn
          routing="hash"
          afterSignInUrl="/"
        />

        <div className={styles.authFooter}>
          New to Netflix? <a href="/sign-up">Sign up now</a>
        </div>
      </div>
    </div>
  );
}
