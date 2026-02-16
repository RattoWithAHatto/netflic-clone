import Link from "next/link";
import styles from "./navbar.module.css";
import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";

const NavBar = () => {
  const { user, isLoaded } = useUser(); // ← added isLoaded

  return (
    <div className={styles.navbar}>
      <div className={styles.left}>
        <h1 className={styles.logo}>NETFLIX</h1>

        <ul className={styles.navLinks}>
          <li>
            <Link href="/" className={styles.navLink}>
              Home
            </Link>
          </li>

          <li>
            <Link href="/my-list" className={styles.navLink}>
              My List
            </Link>
          </li>
        </ul>
      </div>

      <div className={styles.right}>
        <SignedOut>
          <div className={styles.authLinks}>
            <a href="/sign-in" className={styles.navLink}>Sign In</a>
            <a href="/sign-up" className={styles.navLink}>Sign Up</a>
          </div>
        </SignedOut>

        <SignedIn>
          {isLoaded && user && (   // ← prevents crash during logout
            <div className={styles.userSection}>
              <span className={styles.username}>{user.fullName}</span>

              <UserButton
                afterSignOutUrl="/sign-in"
                appearance={{
                  elements: {
                    userButtonOuterIdentifier: {
                      display: "none",
                    },
                  },
                }}
              />
            </div>
          )}
        </SignedIn>
      </div>
    </div>
  );
};

export default NavBar;
