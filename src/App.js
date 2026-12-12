import logo from './logo.svg';
import Home from './pages/Home';
import Battles from './pages/Battles';
import BattleStats from './pages/BattleStats';
import Cases from './pages/Cases';
import Nav from './components/Nav';
import { Routes, Route } from 'react-router-dom';


function App() {
  return (
      <>
        {/* <Nav /> */}

        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/battles" element={<Battles />}/>
          <Route path="/cases" element={<Cases />}/>
          <Route path="/battlestats" element={<BattleStats />} />
        </Routes>
      </>
  );
}

export default App;
