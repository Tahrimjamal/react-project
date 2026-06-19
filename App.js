import Header from "./components/Header";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import StudentCard from "./components/StudentCard";
import Button from "./components/Button";

function App() {
  return (
    <div>
      <Header />
      <Navbar />

      <StudentCard
        name="Ali"
        rollNo="101"
        className="7th"
      />

      <StudentCard
        name="Ahmed"
        rollNo="102"
        className="8th"
      />

      <Button text="Submit" />

      <Footer />
    </div>
  );
}

export default App;