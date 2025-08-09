import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <div className={styles.footer}>
      <div className={styles.footerListWrapper}>
        <a data-qa-id="consult-icon" target="_blank" rel="noopener noreferrer" className={styles.footerIcon} href="/consult?product=fabric&amp;attribution=Home_Banner_Footer">
         <span style={{ left: "12px"}}>
             <svg fill="#ffffff" width="26px" height="26px" version="1.1" viewBox="144 144 512 512" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path d="m497.5 330.84h-240.09c-5.4336 0-9.8398 4.4102-9.8398 9.8398 0 5.4336 4.4102 9.8398 9.8398 9.8398h240.09c5.4336 0 9.8398-4.4102 9.8398-9.8398 0-5.4336-4.4102-9.8398-9.8398-9.8398z"></path> <path d="m497.5 379.67h-240.09c-5.4336 0-9.8398 4.4102-9.8398 9.8398 0 5.4336 4.4102 9.8398 9.8398 9.8398h240.09c5.4336 0 9.8398-4.4102 9.8398-9.8398 0-5.4297-4.4102-9.8398-9.8398-9.8398z"></path> <path d="m497.5 430.38h-240.09c-5.4336 0-9.8398 4.4102-9.8398 9.8398 0 5.4336 4.4102 9.8398 9.8398 9.8398h240.09c5.4336 0 9.8398-4.4102 9.8398-9.8398 0-5.4297-4.4102-9.8398-9.8398-9.8398z"></path> <path d="m573.74 223.79h-235.82c-13.707 0-24.855 11.07-24.855 24.68v16.336h-83.051c-15.785 0-28.625 12.84-28.625 28.625v272.96c0 3.4531 1.8125 6.6523 4.7617 8.4336 1.5547 0.93359 3.3164 1.4062 5.0781 1.4062 1.5742 0 3.1602-0.38281 4.5938-1.1406l95.508-50.508h213.56c15.785 0 28.625-12.84 28.625-28.625v-39.223l30.68 16.031c1.4258 0.74609 2.9922 1.1211 4.5547 1.1211 1.7695 0 3.5312-0.47266 5.0977-1.4258 2.9414-1.7812 4.7422-4.9805 4.7422-8.4141l0.007812-215.58c0-13.609-11.152-24.676-24.859-24.676zm-39.898 272.15c0 4.9297-4.0156 8.9453-8.9453 8.9453h-215.99c-1.6055 0-3.1797 0.39453-4.5938 1.1406l-83.227 44.016v-256.63c0-4.9297 4.0156-8.9453 8.9453-8.9453h294.88c4.9297 0 8.9453 4.0156 8.9453 8.9453l-0.003907 202.53zm45.074-48.156-25.398-13.266v-141.11c0-15.785-12.84-28.625-28.625-28.625h-192.14v-16.324c0-2.7539 2.3203-5 5.1758-5h235.82c2.8555 0 5.1758 2.2422 5.1758 5z"></path> </g> </g></svg>
          </span>
          <span>Consult with a doctor</span>
        </a>
        <a data-qa-id="order-icon" target="_blank" rel="noopener noreferrer" className={styles.footerIcon} href="/order?utm_source=practo_home">
            <span style={{ left: "12px"}}>
              <svg fill="#ffffff" width="26px" height="26px" version="1.1" viewBox="144 144 512 512" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="m620.17 328.12c-5.2188-6.4648-13.09-10.215-21.402-10.199h-330.34l-24.805-97.668c-1.5078-5.9414-4.9492-11.211-9.7891-14.973-4.8359-3.7617-10.789-5.8047-16.918-5.8008h-31.438c-6.5195 0-11.805 5.2852-11.805 11.809 0 6.5195 5.2852 11.809 11.805 11.809h31.438c1.8008 0 3.3711 1.2188 3.8164 2.9688l27.008 106.34c0.039063 0.15625 0.078125 0.32422 0.12109 0.48047l38.453 151.37h0.003906c2.5781 10.184 8.4805 19.215 16.773 25.664 8.2891 6.4492 18.496 9.9453 29 9.9414h219.7c10.82-0.039063 21.301-3.7773 29.707-10.59 8.4062-6.8164 14.23-16.297 16.504-26.875l27.73-131.23c1.7344-8.1289-0.30859-16.605-5.5586-23.051zm-45.281 149.39 0.003906 0.003906c-1.1367 5.2891-4.0508 10.031-8.2539 13.438s-9.4414 5.2734-14.852 5.293h-219.7c-5.25 0.003906-10.355-1.7461-14.5-4.9727-4.1445-3.2227-7.0977-7.7383-8.3906-12.828l-34.773-136.91h324.34c1.1875 0 2.3125 0.53516 3.0586 1.457 0.74609 0.91797 1.0391 2.1289 0.79297 3.2891zm-50.082 60.016 0.003906 0.003906c-11.25 0-21.645 6-27.27 15.746-5.625 9.7422-5.625 21.742 0 31.484 5.625 9.7461 16.02 15.746 27.27 15.746 11.211-0.054688 21.551-6.0703 27.141-15.789 5.5898-9.7188 5.5898-21.68 0-31.398-5.5898-9.7188-15.93-15.73-27.141-15.789zm0 39.359 0.003906 0.003906c-4.3477 0-7.8711-3.5234-7.8711-7.8711 0-4.3477 3.5234-7.8711 7.8711-7.8711s7.875 3.5234 7.875 7.8711c0 4.3477-3.5273 7.8711-7.875 7.8711zm-174.97-39.359 0.003906 0.003906c-11.25 0-21.645 6-27.27 15.746-5.625 9.7422-5.625 21.742 0 31.484 5.625 9.7461 16.02 15.746 27.27 15.746 11.215-0.054688 21.551-6.0703 27.141-15.789 5.5898-9.7188 5.5898-21.68 0-31.398-5.5898-9.7188-15.926-15.73-27.141-15.789zm0 39.359 0.003906 0.003906c-4.3477 0-7.8711-3.5234-7.8711-7.8711 0-4.3477 3.5234-7.8711 7.8711-7.8711s7.875 3.5234 7.875 7.8711c0 4.3477-3.5273 7.8711-7.875 7.8711z"></path> </g></svg>            </span>  
          <span>Order Medicines</span>
        </a>
        <a data-qa-id="drive-icon" target="_blank" rel="noopener noreferrer" className={styles.footerIcon} href="https://drive.practo.com?utm_source=practo_home">
          <i className={`${styles.tabIcon} ${styles.iconRecords}`}></i>
          <span>View medical records</span>
        </a>
        <a data-qa-id="lab-icon" target="_blank" rel="noopener noreferrer" className={styles.footerIcon} href="/tests?utm_source=practo_home">
          <div className={styles.tabOffer}>
            <i className={`${styles.tabIcon} ${styles.iconLab}`}></i>
            <span className={styles.offerTag}>New</span>
          </div>
          <span>Book test</span>
        </a>
        <a data-qa-id="healthfeed-icon" target="_blank" rel="noopener noreferrer" className={styles.footerIcon} href="/healthfeed?utm_source=practo_home">
          <i className={`${styles.tabIcon} ${styles.iconRead}`}></i>
          <span>Read articles</span>
        </a>
        <a data-qa-id="providers-icon" target="_blank" rel="noopener noreferrer" className={styles.footerIcon} href="/providers?utm_source=practo_home">
          <i className={`${styles.tabIcon} ${styles.iconBriefcase}`}></i>
          <span>For healthcare providers</span>
        </a>
      </div>
    </div>
  );
};

export default Footer;