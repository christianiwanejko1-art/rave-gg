import logo from './logo.svg';
import Home from './pages/Home';
import Battles from './pages/Battles';
import BattleStats from './pages/BattleStats';
import Cases from './pages/Cases';
import Nav from './components/Nav';
import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import styled from 'styled-components';

const StyledMain = styled.div`
  display: grid;
  grid-template-columns: ${({isExpanded}) => isExpanded ? "240px repeat(9, 1fr)" : "fit-content(100%) repeat(9, 1fr)"}
`

function App() {
    const [isExpanded, setIsExpanded] = useState(true);
  return (
      <StyledMain id="main" isExpanded={ isExpanded }>
        <Nav isExpanded={ isExpanded } setIsExpanded={ setIsExpanded }/>

        <Routes>
          <Route isExpanded={ isExpanded } path="/" element={<Home />}/>
          <Route path="/battles" element={<Battles />}/>
          <Route path="/cases" element={<Cases />}/>
          <Route path="/battlestats" element={<BattleStats />} />
        </Routes>
      </StyledMain>
  );
}

export default App;
