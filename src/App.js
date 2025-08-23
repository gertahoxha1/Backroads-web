import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Services from "./components/services";
import Tours from "./components/tours";
import About from "./components/about";
import Footer from "./components/footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About/>
      <Services/>
      <Tours/>
      <Footer/>
    </>
  );
}

export default App;
