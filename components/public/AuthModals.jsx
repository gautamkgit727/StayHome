"use client";

import { useEffect } from "react";

export default function AuthModals({ mode, onClose, onOpen }) {
  useEffect(() => {
    if (!mode) {
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mode, onClose]);

  if (!mode) {
    return null;
  }

  const isSignIn = mode === "signin";

  return (
    <>
      <div className="modal-backdrop fade show" onClick={onClose}></div>
      <div
        className="modal fade show d-block"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        onClick={onClose}
      >
        <div className="modal-dialog modal-dialog-centered" role="document" onClick={(event) => event.stopPropagation()}>
          <div className="modal-content p-4">
            <div className="modal-header border-0">
              <h4 className="modal-title w-100 text-center">{isSignIn ? "Sign In" : "Create Account"}</h4>
              <button type="button" className="close" aria-label="Close" onClick={onClose}>
                <span aria-hidden="true">&times;</span>
              </button>
            </div>

            {isSignIn ? (
              <form action="/api/auth/login" method="POST">
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" className="form-control" placeholder="Enter email" required />
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter password"
                    required
                  />
                </div>

                <input type="hidden" name="redirectTo" value="/" />
                <button className="btn btn-primary btn-block">Login</button>

                <p className="small text-muted mt-3 mb-0">
                  Demo: `admin@stayhome.com`, `james@stayhome.com`, `user@stayhome.com` with password `demo123`.
                </p>

                <div className="text-center mt-3">
                  Don&apos;t have account?{" "}
                  <button type="button" className="btn btn-link p-0 align-baseline" onClick={() => onOpen("signup")}>
                    Create Account
                  </button>
                </div>
              </form>
            ) : (
              <form action="/api/auth/register" method="POST">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" name="name" className="form-control" placeholder="Enter name" required />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" className="form-control" placeholder="Enter email" required />
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" name="phone" className="form-control" placeholder="Enter phone" required />
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Create password"
                    required
                  />
                </div>

                <input type="hidden" name="role" value="user" />
                <input type="hidden" name="redirectTo" value="/" />

                <button className="btn btn-success btn-block">Create Account</button>

                <p className="small text-muted mt-3 mb-0">Vendor signup is available on the dedicated register page.</p>

                <div className="text-center mt-3">
                  Already have account?{" "}
                  <button type="button" className="btn btn-link p-0 align-baseline" onClick={() => onOpen("signin")}>
                    Login
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
