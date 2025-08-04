import About from "./components/About.jsx";
import Appointment from "./components/Appointment.jsx";
import Contact from "./components/Contact.jsx";
import Doctors from "./components/Doctors.jsx";
import NavBar from "./components/NavBar.jsx";

function App() {
  return (
    <>
      <NavBar />
      <About />
      <Doctors />
      <Appointment />
      <Contact />
    </>
  );
}

export default App;
