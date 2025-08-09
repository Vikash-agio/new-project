import React, { useState } from 'react';
import './FilterComponent.css'; 

const FilterComponent = () => {
  const [selectedGender, setSelectedGender] = useState('Gender');
  const [selectedPatientStories, setSelectedPatientStories] = useState('Patient Stories');
  const [selectedExperience, setSelectedExperience] = useState('Experience');
  const [selectedSort, setSelectedSort] = useState('Relevance');
  
  const [genderDropdownOpen, setGenderDropdownOpen] = useState(false);
  const [patientStoriesDropdownOpen, setPatientStoriesDropdownOpen] = useState(false);
  const [experienceDropdownOpen, setExperienceDropdownOpen] = useState(false);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

  const toggleGenderDropdown = () => setGenderDropdownOpen(!genderDropdownOpen);
  const togglePatientStoriesDropdown = () => setPatientStoriesDropdownOpen(!patientStoriesDropdownOpen);
  const toggleExperienceDropdown = () => setExperienceDropdownOpen(!experienceDropdownOpen);
  const toggleSortDropdown = () => setSortDropdownOpen(!sortDropdownOpen);

  const selectGender = (gender) => {
    setSelectedGender(gender);
    setGenderDropdownOpen(false);
  };

  const selectPatientStories = (stories) => {
    setSelectedPatientStories(stories);
    setPatientStoriesDropdownOpen(false);
  };

  const selectExperience = (experience) => {
    setSelectedExperience(experience);
    setExperienceDropdownOpen(false);
  };

  const selectSort = (sort) => {
    setSelectedSort(sort);
    setSortDropdownOpen(false);
  };

  return (
    <div className="c-filter__top">
      <div className="c-filter__top__wrapper">
        {/* Gender Filter */}
        <div 
          role="button" 
          tabIndex="0" 
          className="c-filter__box u-pos-rel c-dropdown"
          onClick={toggleGenderDropdown}
          onBlur={() => setGenderDropdownOpen(false)}
        >
          <span className="c-dropdown__selected">
            <span>{selectedGender}</span>
            <i className="u-transition--transform u-d-inlineblock icon-ic_dropdown u-f-right"></i>
          </span>
          {genderDropdownOpen && (
            <ul tabIndex="-1" role="listbox" className="c-dropdown__list">
              <li 
                tabIndex="-1" 
                role="option" 
                className="c-dropdown__list__item"
                onClick={() => selectGender('Male Doctor')}
              >
                <span>Male Doctor</span>
              </li>
              <li 
                tabIndex="-1" 
                role="option" 
                className="c-dropdown__list__item"
                onClick={() => selectGender('Female Doctor')}
              >
                <span>Female Doctor</span>
              </li>
            </ul>
          )}
        </div>

        {/* Patient Stories Filter */}
        <div 
          role="button" 
          tabIndex="0" 
          className="c-filter__box u-pos-rel c-dropdown"
          onClick={togglePatientStoriesDropdown}
          onBlur={() => setPatientStoriesDropdownOpen(false)}
        >
          <span className="c-dropdown__selected">
            <span>{selectedPatientStories}</span>
            <i className="u-transition--transform u-d-inlineblock icon-ic_dropdown u-f-right"></i>
          </span>
          {patientStoriesDropdownOpen && (
            <ul tabIndex="-1" role="listbox" className="c-dropdown__list">
              <li 
                tabIndex="-1" 
                role="option" 
                className="c-dropdown__list__item"
                onClick={() => selectPatientStories('10+ Patient Stories')}
              >
                <span>10+ Patient Stories</span>
              </li>
              <li 
                tabIndex="-1" 
                role="option" 
                className="c-dropdown__list__item"
                onClick={() => selectPatientStories('60+ Patient Stories')}
              >
                <span>60+ Patient Stories</span>
              </li>
              <li 
                tabIndex="-1" 
                role="option" 
                className="c-dropdown__list__item"
                onClick={() => selectPatientStories('210+ Patient Stories')}
              >
                <span>210+ Patient Stories</span>
              </li>
            </ul>
          )}
        </div>

        {/* Experience Filter */}
        <div 
          role="button" 
          tabIndex="0" 
          className="c-filter__box u-pos-rel c-dropdown"
          onClick={toggleExperienceDropdown}
          onBlur={() => setExperienceDropdownOpen(false)}
        >
          <span className="c-dropdown__selected">
            <span>{selectedExperience}</span>
            <i className="u-transition--transform u-d-inlineblock icon-ic_dropdown u-f-right"></i>
          </span>
          {experienceDropdownOpen && (
            <ul tabIndex="-1" role="listbox" className="c-dropdown__list">
              <li 
                tabIndex="-1" 
                role="option" 
                className="c-dropdown__list__item"
                onClick={() => selectExperience('5+ Years of experience')}
              >
                <span>5+ Years of experience</span>
              </li>
              <li 
                tabIndex="-1" 
                role="option" 
                className="c-dropdown__list__item"
                onClick={() => selectExperience('10+ Years of experience')}
              >
                <span>10+ Years of experience</span>
              </li>
              <li 
                tabIndex="-1" 
                role="option" 
                className="c-dropdown__list__item"
                onClick={() => selectExperience('15+ Years of experience')}
              >
                <span>15+ Years of experience</span>
              </li>
              <li 
                tabIndex="-1" 
                role="option" 
                className="c-dropdown__list__item"
                onClick={() => selectExperience('20+ Years of experience')}
              >
                <span>20+ Years of experience</span>
              </li>
            </ul>
          )}
        </div>

        {/* All Filters Button */}
        <div role="button" tabIndex="0" className="u-d-inlineblock u-color--white u-c-pointer">
          <span className="u-spacer--right-thin">
            <span>All Filters</span>
          </span>
          <i className="u-transition--transform u-d-inlineblock icon-ic_dropdown"></i>
        </div>

        <div className="u-d-inlineblock u-color--white u-valign--middle u-spacer--left">
          <div className="c-sort">
            <span className="u-d-inlineblock u-spacer--right-less">
              <span>Sort By</span>
            </span>
            <div className="u-d-inlineblock" tabIndex="0">
              <div 
                role="button" 
                tabIndex="0" 
                className="c-sort-dropdown c-dropdown"
                onClick={toggleSortDropdown}
                onBlur={() => setSortDropdownOpen(false)}
              >
                <span className="c-sort-dropdown__selected c-dropdown__selected">
                  <span>{selectedSort}</span>
                  <i className="u-transition--transform u-d-inlineblock icon-ic_dropdown u-f-right"></i>
                </span>
                {sortDropdownOpen && (
                  <ul tabIndex="-1" role="listbox" className="c-dropdown__list">
                    <li 
                      tabIndex="-1" 
                      role="option" 
                      className="c-dropdown__list__item"
                      onClick={() => selectSort('Number of patient stories - High to low')}
                    >
                      <span>Number of patient stories - High to low</span>
                    </li>
                    <li 
                      tabIndex="-1" 
                      role="option" 
                      className="c-dropdown__list__item"
                      onClick={() => selectSort('Experience - High to Low')}
                    >
                      <span>Experience - High to Low</span>
                    </li>
                    <li 
                      tabIndex="-1" 
                      role="option" 
                      className="c-dropdown__list__item"
                      onClick={() => selectSort('Consultation Fee - High to Low')}
                    >
                      <span>Consultation Fee - High to Low</span>
                    </li>
                    <li 
                      tabIndex="-1" 
                      role="option" 
                      className="c-dropdown__list__item"
                      onClick={() => selectSort('Consultation Fee - Low to High')}
                    >
                      <span>Consultation Fee - Low to High</span>
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterComponent;