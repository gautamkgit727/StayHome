import Link from "next/link";
import { redirectIfAuthenticated } from "@/lib/auth";
import PublicShell from "@/components/public/PublicShell";

export const metadata = {
  title: "Sign In",
};

export default async function LoginPage({ searchParams }) {
  await redirectIfAuthenticated();
  const params = await searchParams;

  return (
    <PublicShell>
      <section className="hero-wrap hero-wrap-2" style={{ backgroundImage: "url('/images/bg_1-1.jpg')" }}>
        <div className="overlay"></div>
        <div className="container">
          <div className="row no-gutters slider-text align-items-end justify-content-start">
            <div className="col-md-9 ftco-animate pb-5">
              <p className="breadcrumbs"><span className="mr-2"><Link href="/">Home</Link></span><span>Login</span></p>
              <h1 className="mb-3 bread">Sign In</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="ftco-section bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="bg-white p-5 shadow-sm rounded">
                {params?.error ? <div className="alert alert-danger">Invalid credentials. Try the demo accounts below.</div> : null}
                <form action="/api/auth/login" method="POST">
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label>Password</label>
                    <input type="password" name="password" className="form-control" required />
                  </div>
                  <input type="hidden" name="redirectTo" value="/" />
                  <button className="btn btn-primary btn-block py-3">Login</button>
                </form>
                <div className="mt-4 small text-muted">
                  Demo accounts:<br />admin@stayhome.com / demo123<br />james@stayhome.com / demo123<br />user@stayhome.com / demo123
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
