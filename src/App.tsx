import { Routes, Route } from "react-router-dom";
import Header from "./components/header/Header";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Houses from "./pages/houses/House";
import Contact from "./pages/contact/Contact";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/houses" element={<Houses />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;