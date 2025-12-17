import React from 'react';

export default function Here() {
  return (
    <section className="abou py-5 pt-5">
      <div className="container">

        <div className="text-center mb-5">
          <h1 className="text-uppercase fw-bold pt-5">
            about component
          </h1>

          <div className="d-flex align-items-center justify-content-center mb-3">
            <div className="line me-3"></div>
            <i className="fa-solid fa-star"></i>
            <div className="line ms-3"></div>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-5">
            <p>
              Freelancer is a free bootstrap theme created by Route.
              The download includes the complete source files including
              HTML, CSS, and JavaScript as well as optional SASS stylesheets
              for easy customization.
            </p>
          </div>

          <div className="col-md-5">
            <p>
              Freelancer is a free bootstrap theme created by Route.
              The download includes the complete source files including
              HTML, CSS, and JavaScript as well as optional SASS stylesheets
              for easy customization.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
