import Link from "next/link";
import { redirectIfAuthenticated } from "@/lib/auth";
import PublicShell from "@/components/public/PublicShell";

export const metadata = {
  title: "Register",
};

export default async function RegisterPage({ searchParams }) {
  await redirectIfAuthenticated();
  const params = await searchParams;

  return (
    <PublicShell>
      <section className="hero-wrap hero-wrap-2" style={{ backgroundImage: "url('/images/bg_4.jpg')" }}>
        <div className="overlay"></div>
        <div className="container">
          <div className="row no-gutters slider-text align-items-end justify-content-start">
            <div className="col-md-9 ftco-animate pb-5">
              <p className="breadcrumbs"><span className="mr-2"><Link href="/">Home</Link></span><span>Register</span></p>
              <h1 className="mb-3 bread">Create Account</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="ftco-section bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-7">
              <div className="bg-white p-5 shadow-sm rounded">
                {params?.error === "exists" ? <div className="alert alert-danger">An account with this email already exists.</div> : null}
                {params?.error === "failed" ? <div className="alert alert-danger">We could not create the account. Please try again.</div> : null}
                {params?.created === "pending" ? <div className="alert alert-info">Vendor registration submitted. An admin must activate your account before sign-in.</div> : null}
                <form action="/api/auth/register" method="POST">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" name="name" className="form-control" required />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email" className="form-control" required />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Phone</label>
                        <input type="text" name="phone" className="form-control" required />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" className="form-control" required />
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-group">
                        <label>Role</label>
                        <select name="role" className="form-control" defaultValue="user">
                          <option value="user">Public User / Customer</option>
                          <option value="vendor">Vendor / Agent / Owner</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-group">
                        <label>Company / Agency</label>
                        <input type="text" name="company" className="form-control" placeholder="Optional for customers, recommended for vendors" />
                      </div>
                    </div>
                  </div>
                  <input type="hidden" name="redirectTo" value="/" />
                  <button className="btn btn-success btn-block py-3">Create Account</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
