import React, { useEffect, useState } from "react";
import "./FilterComponent.css";
import { useSearchParams } from "next/navigation";

const Details = () => {
  const searchParams = useSearchParams();
  const city = searchParams.get("city") || "";
  const speciality = searchParams.get("speciality") || "";

  const [doctors, setDoctors] = useState([]);
  console.log("-0-0-0-", doctors);

  useEffect(() => {
    if (city && speciality) {
      fetch(`/api/AllDoctors?city=${city}&speciality=${speciality}`)
        .then((res) => res.json())
        .then((data) => setDoctors(data))
        .catch((err) => console.error("Error fetching doctors:", err));
    }
  }, [city, speciality]);

  if (!doctors.length) {
    return <div className="no-results">No results found</div>;
  }

  return (
    <div className="pure-u-17-24 c-listing__left">
      {/* Header Section */}
      <div className="uv2-spacer--jumbo-xl-hz">
        <div className="u-color--grey5 uv2-cushion--md-top uv2-cushion--8x-bottom u-border-general--bottom">
          <div className="u-d-flex flex-ai-center u-spacer--top-md">
            <h1 className="u-xx-large-font u-bold">
              {doctors.length} Dentists available in {city}
            </h1>
          </div>
          <div className="u-d-flex flex-ai-center u-spacer--top-md">
            <img
              src="//www.practostatic.com/web-assets/images/verified.1f87346e730e.svg"
              className="u-spacer--right-thin"
              alt="Verified doctor details"
            />
            <p className="u-x-large-font-size">
              Book appointments with minimum wait-time & verified doctor details
            </p>
          </div>
        </div>
      </div>

      {/* Doctor Cards */}
      {doctors.map((dentist) => (
        <div key={dentist.id} className="u-border-general--bottom">
          <div className="listing-doctor-card" data-qa-id="doctor_card">
            <div className="u-d-flex">
              <div>
                <div className="u-t-center u-d-flex flex-direction-column">
                  <div className="u-pos-has profile-photo">
                    <div
                      className="LazyLoad is-visible"
                      style={{ height: "140px" }}
                    >
                      {dentist.image && (
                        <img
                          src={dentist.image}
                          alt={`${dentist.name} - ${dentist.specialty} in ${dentist.location}`}
                          className="u-circle profile-photo"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="info-section">
                <a>
                  <div className="u-color--primary uv2-spacer--xs-bottom">
                    <h2 data-qa-id="doctor_name" className="doctor-name">
                      {dentist.name || "Unknown Doctor"}
                    </h2>
                  </div>
                </a>
                <div className="u-grey_3-text">
                  <div className="u-d-flex">
                    <span>{dentist.specialty || "Specialty not specified"}</span>
                  </div>
                  <div
                    className="uv2-spacer--xs-top"
                    data-qa-id="doctor_experience"
                  >
                    <div>{dentist.experience || "Experience not available"}</div>
                  </div>
                </div>
                <div className="uv2-spacer--sm-top">
                  <div className="u-bold u-d-inlineblock u-valign--middle">
                    <a>
                      <span data-qa-id="practice_locality">
                        {dentist.location || "Location not available"}
                      </span>
                    </a>
                  </div>
                  <span className="u-dot-separator u-spacer--horizontal-less u-valign--middle"></span>
                  <div className="u-d-inlineblock u-valign--middle">
                    <a target="_blank" rel="noreferrer">
                      <span
                        className="u-c-pointer u-t-hover-underline"
                        data-qa-id="doctor_clinic_name"
                      >
                        {dentist.clinic || "Clinic not available"}
                      </span>
                    </a>
                  </div>
                  <div className="uv2-spacer--xs-top">
                    <span>
                      <span data-qa-id="consultation_fee" className="">
                        {dentist.fee || "₹—"}
                      </span>
                    </span>
                    <span> Consultation fee at clinic</span>
                  </div>
                </div>
                <div className="uv2-spacer--md-top uv2-cushion--lg-top u-border-general-dashed-top--gray-10">
                  <div>
                    <a
                      target="_blank"
                      rel="noreferrer"
                      className="uv2-spacer--md-right"
                    >
                      <span className="o-label--success u-bold">
                        <i className="icon-ic_like_filled"></i>
                        <span data-qa-id="doctor_recommendation">
                          {dentist.recommendation || "N/A"}
                        </span>
                      </span>
                    </a>
                    <a target="_blank" rel="noreferrer">
                      <span
                        data-qa-id="total_feedback"
                        className="u-bold u-t-underline"
                      >
                        {dentist.patientStories || 0}
                        <span> Patient Stories</span>
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="u-d-flex flex-jc-flex-end flex-direction-column flex-ai-center">
                <div className="appointment-section flex-jc-flex-end">
                  <div>
                    <div className="u-t-center uv2-spacer--md-bottom">
                      <i
                        data-qa-id="time_icon"
                        className={`c-card__icon icon-ic_calendar u-valign--top ${
                          dentist.available ? "u-color--green" : ""
                        } u-bold`}
                      ></i>
                      <span
                        data-qa-id="availability_text"
                        className={`${
                          dentist.available ? "u-color--green" : ""
                        } u-bold`}
                      >
                        {dentist.available ? "Available Today" : "Not Available"}
                      </span>
                    </div>
                    <div className="u-d-flex u-justify-center flex-direction-column">
                      <div className="u-spacer--thin pure-1-1">
                        <button className="u-t-capitalize u-bold u-round-corner--large c-btn--dark-medium">
                          Book Clinic Visit
                          <div className="u-xx-small-font">No Booking Fee</div>
                        </button>
                      </div>
                      <div className="u-spacer--thin pure-1-1">
                        <button
                          className="u-t-capitalize u-bold u-round-corner--large c-btn--light-medium u-light-border u-border--thick"
                        >
                          <i className="u-title-font icon-ic_call_filled u-valign--middle"></i>
                          <span className="u-valign--middle">Contact Clinic</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="c-list-card__cta-block"></div>
        </div>
      ))}

      {/* Pagination */}
      <div className="pure-g u-cushion--vertical">
        <div className="pure-u-10-24"></div>
        <div data-qa-id="pagination_container" className="pure-u-14-24">
          <ul className="c-paginator">
            <li className="disabled">
              <a href="#" data-qa-id="pagination_previous">
                Previous
              </a>
            </li>
            <li className="active">
              <a href="#" data-qa-id="pagination_1">
                1
              </a>
            </li>
            {[2, 3, 4, 5, 6, 7, 8, 9, 10].map((page) => (
              <li key={page}>
                <a href="#" data-qa-id={`pagination_${page}`}>
                  {page}
                </a>
              </li>
            ))}
            <li>
              <a href="#" data-qa-id="pagination_next">
                Next
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Details;
