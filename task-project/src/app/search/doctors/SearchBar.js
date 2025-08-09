import React, { useState, useEffect } from 'react';
import styles from './SearchBar.module.css';
import { useSearchParams, useRouter } from 'next/navigation';

const SearchBar = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [city, setCity] = useState(searchParams.get("city") || "Bangalore");
  const [speciality, setSpeciality] = useState(searchParams.get("speciality") || "Dentist");

  useEffect(() => {
    setCity(searchParams.get("city") || "Bangalore");
    setSpeciality(searchParams.get("speciality") || "Dentist");
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push(`/?city=${encodeURIComponent(city)}&speciality=${encodeURIComponent(speciality)}`);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.omniPlaceholder}>
      <div className={styles.omniPlaceholderWrapper}>
        <div className={styles.pureGrid}>
          <div className={`${styles.pureU1824} ${styles.spacerSmallTop}`}>
            <div id="c-omni-container" className={styles.omniContainerDesktop}>
              <div className={`${styles.omni} ${styles.clearfix}`} style={{ position: 'relative', top: '-2px' }}>
                <div className={`${styles.omniWrapper} ${styles.clearfix} ${styles.localityWrapper}`}>
                  <div className={styles.omniSearchboxWrapper}>
                   <span className={styles.omniSearchboxIcon}>
                      <svg fill="#000000" width="18px" height="64px" version="1.1" viewBox="144 144 512 512" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path d="m400 190.08c-76.16 0-138.13 61.969-138.13 138.13 0 161.98 127.13 274.91 132.59 279.7 1.5938 1.3398 3.6094 2.0117 5.543 2.0117 1.9297 0 3.9453-0.67188 5.543-2.0977 5.457-4.7031 132.59-117.72 132.59-279.7-0.003906-76.074-61.973-138.04-138.13-138.04zm0 399.94c-24.434-23.68-121.34-126.2-121.34-261.81 0-66.926 54.41-121.34 121.34-121.34 66.922 0 121.34 54.41 121.34 121.34-0.003907 135.44-96.902 238.13-121.34 261.81z"></path> <path d="m400 256.33c-39.633 0-71.793 32.242-71.793 71.793 0 39.633 32.242 71.793 71.793 71.793s71.793-32.242 71.793-71.793c0-39.547-32.16-71.793-71.793-71.793zm0 126.88c-30.312 0-55-24.688-55-55s24.688-55 55-55 55 24.688 55 55c-0.003906 30.316-24.688 55-55 55z"></path> </g> </g></svg>
                    </span>
                    <input
                      data-qa-id="omni-searchbox-locality"
                      data-input-box-id="omni-searchbox-locality"
                      className={`${styles.omniSearchbox} ${styles.omniSearchboxSmall}`}
                      autoComplete="off"
                      placeholder="Search location"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                </div>
                <div className={`${styles.omniWrapper} ${styles.clearfix} ${styles.keywordWrapper}`}>
                  <div className={styles.omniSearchboxWrapper}>
                    <span className={styles.omniSearchboxIcon}>
                    <svg fill="#000000" width="18px" height="64px" version="1.1" viewBox="144 144 512 512" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g fill-rule="evenodd"> <path d="m358.02 200.57c-86.953 0-157.44 70.488-157.44 157.44 0 86.949 70.488 157.44 157.44 157.44 86.949 0 157.44-70.488 157.44-157.44 0-86.953-70.488-157.44-157.44-157.44zm-178.43 157.44c0-98.547 79.887-178.43 178.43-178.43 98.543 0 178.43 79.887 178.43 178.43 0 98.543-79.887 178.43-178.43 178.43-98.547 0-178.43-79.887-178.43-178.43z"></path> <path d="m602.5 617.34-125.95-125.95 14.844-14.848 125.95 125.95z"></path> </g> </g></svg>
                    </span>
                    <input
                      data-qa-id="omni-searchbox-keyword"
                      data-input-box-id="omni-searchbox-keyword"
                      className={`${styles.omniSearchbox} ${styles.omniSearchboxSmall}`}
                      autoComplete="off"
                      placeholder="Search doctors, clinics, hospitals, etc."
                      value={speciality}
                      onChange={(e) => setSpeciality(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`${styles.pureU624} ${styles.cushionXlLeft} ${styles.noMarginTop}`}>
            <div>
              <div className={styles.grey3Text}>Fed up of endless wait?</div>
              <span>
                Look for clinic with
                <span className={`${styles.bold} ${styles.purpleText} ${styles.hoverUnderline} ${styles.cPointer}`}>
                  &nbsp;Prime <i className={`${styles.iconDoneBadge} ${styles.jumboFont} ${styles.posRel} ${styles.iconNoMargin} ${styles.iconTopPush}`}></i>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;
