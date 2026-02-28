import Banner from "./components/banner";
import LenisScroll from "./components/lenis-scroll";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Home from "./pages/Home"
import Courses from "./pages/Courses";
import Community from "./pages/Community";
import { Routes, Route } from "react-router-dom";
import Loading from './pages/Loading';
import About from "./pages/About";
import Free_Seminar from "./pages/Free-Seminar";
export default function App() {
    return (
        <>
            <LenisScroll />
            <Banner />
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses />} />
                <Route path='/community' element={<Community />} />
                <Route path='/loading' element={<Loading />} />
                <Route path="/about" element={<About />} />
                <Route path="/free-seminar" element={<Free_Seminar />} />
            </Routes>
            <Footer />
        </>
    );
}

