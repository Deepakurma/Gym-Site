import './App.css';
import Hero from './hero';
import Programms from './programs';
import Reasons from './reasons';
import Plans from './plans';
import Testamonial from './testamonial';
import JoinNow from './join';
import Footer from './footer';

function App() {
  return (
    <div className="App">
        <Hero />
        <Programms />
        <Reasons />
        <Plans />
        <Testamonial />
        <JoinNow />
        <Footer />
    </div>
  );
}

export default App;
