import { SignUp } from "@clerk/nextjs";
import styles from "@/styles/auth.module.css";

export default function SignUpPage() {
  return (
    <div className={styles.authPage}>
      <div className={styles.authBox}>
        <h1 className={styles.authTitle}>Create Account</h1>

        <SignUp
          path="/sign-up"
          routing="path"
          afterSignUpUrl="/"
        />

        <div className={styles.authFooter}>
          Already have an account? <a href="/sign-in">Sign in</a>
        </div>
      </div>
    </div>
  );
}
