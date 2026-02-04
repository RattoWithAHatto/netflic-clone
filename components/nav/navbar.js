import styles from "./navbar.module.css";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

const NavBar = () => {
  return (
    <div className={styles.navbar}>
      <div className={styles.left}>
        <h1 className={styles.logo}>NETFLIX</h1>

        <ul className={styles.navLinks}>
          <li>Home</li>
          <li>My List</li>
        </ul>
      </div>

      <div className={styles.right}>
        {/* When NOT signed in */}
        <SignedOut>
          <div className={styles.authLinks}>
            <a href="/sign-in" className={styles.navLink}>Sign In</a>
            <a href="/sign-up" className={styles.navLink}>Sign Up</a>
          </div>
        </SignedOut>

        {/* When signed in */}
        <SignedIn>
          <UserButton afterSignOutUrl="/sign-in" />
        </SignedIn>
      </div>
    </div>
  );
};

export default NavBar;
