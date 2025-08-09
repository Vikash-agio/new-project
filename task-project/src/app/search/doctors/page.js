"use client";
import SearchBar from "./SearchBar";
import Navbar from "../../components/Navbar";
import FilterComponent from "./FilterComponent";
import Details from "./Details";

export default function Page() {

  return (
    <>
      <Navbar />
      <SearchBar />
      <FilterComponent />
      <Details/>
    </>
  );
}
