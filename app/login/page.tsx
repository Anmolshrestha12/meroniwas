import Link from "next/link";

export default function LoginPage() {
  return (
    <div>
      <nav className="navbar">
        <h2>MeroNiwas</h2>

        <div>
          <Link href="/">Home</Link>
          <Link href="/login">Login</Link>
          <Link href="/register" className="navBtn">
            Signup
          </Link>
        </div>
      </nav>

      <main className="authWrapper">
        <div className="authCard">
          <h1>Welcome Back</h1>
          <p>Enter your credentials to access your account.</p>

          <form>
            <label>Email Address</label>
            <input type="email" placeholder="name@example.com" />

            <label>Password</label>
            <input type="password" placeholder="••••••••" />

            <button type="submit">Login to MeroNiwas →</button>
          </form>

          <p className="bottomText">
            Don&apos;t have an account?{" "}
            <Link href="/register">Sign up for free</Link>
          </p>
        </div>
      </main>

      <footer>
        <h3>MeroNiwas</h3>
        <p>© 2024 MeroNiwas. Reliable housing in Nepal.</p>
      </footer>
    </div>
  );
}