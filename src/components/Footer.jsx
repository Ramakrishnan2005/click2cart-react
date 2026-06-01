import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3">

      <div className="container">

        <div className="row">

          <div className="col-md-3">

            <h5 className="mb-4">
              About
            </h5>

            <p>
              Click2Cart is your online shopping destination
              for fashion, electronics and accessories.
            </p>

          </div>

          <div className="col-md-3">

            <h5 className="mb-4">
              Help
            </h5>

            <ul className="list-unstyled">

              <li>
                <a
                  href="#"
                  className="text-light text-decoration-none"
                >
                  Payments
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-light text-decoration-none"
                >
                  Shipping
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-light text-decoration-none"
                >
                  Returns
                </a>
              </li>

            </ul>

          </div>

          <div className="col-md-3">

            <h5 className="mb-4">
              Policy
            </h5>

            <ul className="list-unstyled">

              <li>
                <a
                  href="#"
                  className="text-light text-decoration-none"
                >
                  Terms Of Use
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-light text-decoration-none"
                >
                  Privacy
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-light text-decoration-none"
                >
                  Security
                </a>
              </li>

            </ul>

          </div>

          <div className="col-md-3">

            <h5 className="mb-4">
              Follow Us
            </h5>

            <div className="social-icons d-flex gap-3 fs-4">

              <i className="fab fa-facebook"></i>
              <i className="fab fa-instagram"></i>
              <i className="fab fa-twitter"></i>
              <i className="fab fa-youtube"></i>

            </div>

          </div>

        </div>

        <hr />

        <div className="text-center mt-3">

          © 2026 Click2Cart | All Rights Reserved

        </div>

      </div>

    </footer>
  );
}

export default Footer;