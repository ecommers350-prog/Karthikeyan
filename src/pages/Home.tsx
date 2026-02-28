import Banner from "../components/banner";
import Footer from "../components/footer";
import LenisScroll from "../components/lenis-scroll";
import Navbar from "../components/navbar";
import FaqSection from "../sections/faq-section";
import HeroSection from "../sections/hero-section";
import Newsletter from "../sections/newsletter";
import WhatWeDoSection from "../sections/what-we-do-section";


export default function App() {
    return (
        <>
            <main className='px-4'>
                <HeroSection />
                <WhatWeDoSection />
                <FaqSection />
                <Newsletter />
            </main>
        </>
    );
}