'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HeroBanner() {
  const [location, setLocation] = useState("Bangalore");
  const [keyword, setKeyword] = useState("");
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showSpecialityDropdown, setShowSpecialityDropdown] = useState(false);

  const router = useRouter();

  const locations = ["Bangalore", "Delhi", "Mumbai", "Chennai", "Hyderabad"];
  const specialities = [
    "Dermatologist",
    "Pediatrician",
    "Gynecologist Obstetrician",
    "Cardiologist",
    "Dentist"
  ];

  const buildSimpleURL = (city, word) => {
    return `/search/doctors?city=${encodeURIComponent(city)}&speciality=${encodeURIComponent(word)}`;
  };

  const handleSearchSubmit = (e) => {
    if (e.key === "Enter" && keyword.trim()) {
      router.push(buildSimpleURL(location.trim(), keyword.trim()));
    }
  };

  const handleSuggestionClick = (suggestion) => {
    router.push(buildSimpleURL(location.trim(), suggestion.trim()));
  };

  return (
    <section className="hero-banner">
      <div className="banner-content">
        <h1>Your home for health</h1>
        <h2>Find and Book</h2>

        <div className="search-container">
          {/* Location */}
          <div className="location-search" style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}>
              <svg 
                width="20" 
                height="20" 
                viewBox="144 144 512 512" 
                fill="#555" 
                style={{ display: "inline-block" }}
              >
                <path d="m400 190.08c-76.16 0-138.13 61.969-138.13 138.13 0 161.98 127.13 274.91 132.59 279.7 1.5938 1.3398 3.6094 2.0117 5.543 2.0117 1.9297 0 3.9453-0.67188 5.543-2.0977 5.457-4.7031 132.59-117.72 132.59-279.7-0.003906-76.074-61.973-138.04-138.13-138.04zm0 399.94c-24.434-23.68-121.34-126.2-121.34-261.81 0-66.926 54.41-121.34 121.34-121.34 66.922 0 121.34 54.41 121.34 121.34-0.003907 135.44-96.902 238.13-121.34 261.81z"/>
                <path d="m400 256.33c-39.633 0-71.793 32.242-71.793 71.793 0 39.633 32.242 71.793 71.793 71.793s71.793-32.242 71.793-71.793c0-39.547-32.16-71.793-71.793-71.793zm0 126.88c-30.312 0-55-24.688-55-55s24.688-55 55-55 55 24.688 55 55c-0.003906 30.316-24.688 55-55 55z"/>
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onClick={() => setShowLocationDropdown(!showLocationDropdown)}
              style={{ paddingLeft: "40px" }} 
            />
            {showLocationDropdown && (
              <ul
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  width: "100%",
                  background: "#fff",
                  border: "1px solid #ccc",
                  zIndex: 10,
                  listStyle: "none",
                  padding: 0,
                  margin: 0
                }}
              >
                {locations.map((loc) => (
                  <li
                    key={loc}
                    style={{ padding: "8px", cursor: "pointer" }}
                    onClick={() => {
                      setLocation(loc);
                      setShowLocationDropdown(false);
                    }}
                  >
                    {loc}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Keyword */}
          <div className="keyword-search" style={{ position: "relative" }}>
             <span style={{ position: "absolute", left: "8px", top: "50%", transform: "translateY(-50%)" }}>
              <svg 
                fill="#555" 
                width="18px" 
                height="18px" 
                viewBox="144 144 512 512" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <g fillRule="evenodd"> 
                  <path d="m358.02 200.57c-86.953 0-157.44 70.488-157.44 157.44 0 86.949 70.488 157.44 157.44 157.44 86.949 0 157.44-70.488 157.44-157.44 0-86.953-70.488-157.44-157.44-157.44zm-178.43 157.44c0-98.547 79.887-178.43 178.43-178.43 98.543 0 178.43 79.887 178.43 178.43 0 98.543-79.887 178.43-178.43 178.43-98.547 0-178.43-79.887-178.43-178.43z"></path> 
                  <path d="m602.5 617.34-125.95-125.95 14.844-14.848 125.95 125.95z"></path> 
                </g>
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search doctors, clinics, hospitals, etc."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onClick={() => setShowSpecialityDropdown(!showSpecialityDropdown)}
              onKeyDown={handleSearchSubmit}
            />
            {showSpecialityDropdown && (
              <ul
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  width: "100%",
                  background: "#fff",
                  border: "1px solid #ccc",
                  zIndex: 10,
                  listStyle: "none",
                  padding: 0,
                  margin: 0
                }}
              >
                {specialities.map((spec) => (
                  <li
                    key={spec}
                    style={{ padding: "8px", cursor: "pointer" }}
                    onClick={() => {
                      setKeyword(spec);
                      setShowSpecialityDropdown(false);
                    }}
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="popular-searches">
          <span>Popular searches:</span>
          <a href={buildSimpleURL(location, "Dermatologist")}>Dermatologist</a>
          <a href={buildSimpleURL(location, "Pediatrician")}>Pediatrician</a>
          <a href={buildSimpleURL(location, "Gynecologist Obstetrician")}>Gynecologist/Obstetrician</a>
        </div>
      </div>
    </section>
  );
}
