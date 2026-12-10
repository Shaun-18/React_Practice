import "./App.css";
import Another from "./components/Another";
import Hero from "./components/Hero";

import Navbar from "./components/Navbar";
import Card from "./UI/Card";


function App() {
  return (
    <section >
      <div>
        <Navbar />
        <Hero />
        <Another />
        <Card />
      </div>
    </section>
  );
}

export default App;
