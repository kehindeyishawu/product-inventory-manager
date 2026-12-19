import { useAuth } from '../context/AuthContext';
import Button from './Button';
import styles from './Navbar.module.css';

export default function Navbar({ onAuthClick }) {
  const { user, logout } = useAuth();

  return (
    <header className={styles.navbar}>
      <span className={styles.logo}>Inventory Manager</span>
      <nav className={styles.controls}>
        {user ? (
          <>
            {/* title shows the full address on hover when it's cut short */}
            <span className={styles.welcome} title={user.email}>
              Welcome, {user.email}
            </span>
            <Button variant="outline" onClick={logout}>
              Logout
            </Button>
          </>
        ) : (
          <Button variant="primary" onClick={onAuthClick}>
            Login / Register
          </Button>
        )}
      </nav>
    </header>
  );
}
