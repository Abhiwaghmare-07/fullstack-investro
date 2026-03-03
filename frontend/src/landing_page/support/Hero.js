import React from "react";

function Hero() {
  return (
    <section
      className="container-fluid  py-5"
      id="supporthero"

    >
      <div className="container">

        {/* Top Row */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="fw-normal">Support Portal</h5>
          <a href="#" className=" text-decoration-underline">
            Track Tickets
          </a>
        </div>

        {/* Main Row */}
        <div className="row">

          {/* Left Section */}
          <div className="col-md-6">
            <h4 className="mb-4">
              Search for an answer or browse help topics to create a ticket
            </h4>

            <input
              type="text"
              className="form-control p-3 mb-3"
              placeholder="Eg: how do I activate F&O, why is my order getting rejected..."
              style={{ borderRadius: "6px" }}
            />

            <div>
              <a href="#" className=" me-3">
                Track account opening
              </a>
              <a href="#" className="me-3">
                Track segment activation
              </a>
              <a href="#" className=" me-3">
                Intraday margins
              </a>
              <a href="#" className="">
                Kite user manual
              </a>
            </div>
          </div>

          {/* Right Section */}
          <div className="col-md-6">
            <h5 className="mb-3">Featured</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className=" text-decoration-underline">
                  Current Takeovers and Delisting – January 2024
                </a>
              </li>
              <li>
                <a href="#" className=" text-decoration-underline">
                  Latest Intraday leverages – MIS & CO
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;