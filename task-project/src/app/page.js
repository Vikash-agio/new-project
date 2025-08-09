import Head from 'next/head';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="home">
      <Head>
        <title>Practo | Book Doctor Appointments Online, Order Medicine, Diagnostic Tests, Consult</title>
        <meta name="description" content="Find & book appointments with Doctors, Clinics, Hospitals & Diagnostic Tests. Order Medicine & Health Products Online." />
        <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no" />
      </Head>

      <Navbar />
      
      <main>
        <HeroBanner />
        <Footer/>
      </main>

    </div>
  );
}