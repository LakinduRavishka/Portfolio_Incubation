import "./App.css";
import NavBar from "./components/navBar";
import Header from "./components/Header";
import About from "./components/about";
import Services from "./components/services";
import Project from "./components/project";
import Footer from "./components/footer";

function App() {
  return (
    <>
      <NavBar />
      <Header />
      <About />
      <Services />
      <Project />
      <Footer />
    </>
  );
}

export default App;
