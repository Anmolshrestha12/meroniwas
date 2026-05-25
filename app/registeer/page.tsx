import Link from "next/link";

export default function RegisterPage() {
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
          <h1>Create an account</h1>
          <p>Join the community for premium housing in Nepal.</p>

          <form>
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" />

            <label>Email Address</label>
            <input type="email" placeholder="name@example.com" />

            <label>Password</label>
            <input type="password" placeholder="••••••••" />

            <label>Confirm Password</label>
            <input type="password" placeholder="••••••••" />

            <button type="submit">Register Account →</button>
          </form>

          <p className="bottomText">
            Already have an account?{" "}
            <Link href="/login">Sign in here</Link>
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