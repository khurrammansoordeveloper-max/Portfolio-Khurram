import About from "./Components/About/About";
import Experience from "./Components/Experience/Experience";
import Footer from "./Components/Footer/Footer";
import Home from "./Components/Home/Home";
import Navbar from "./Components/Navbar/Navbar";
import Projects from "./Components/Projects/Projects";
import ImageGallery from "./Components/ImageGallery/ImageGallery";



function App() {
  return (
    <div className="bg-[#9e0696] w-[100%] mx-auto min-h-screen overflow-hidden">
      <Navbar />
      <Home />
      <About />
      <Experience />
      <Projects />
      <ImageGallery />
          <Footer />
    </div>
  );
}

export default App;