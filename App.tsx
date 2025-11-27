import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { System } from './pages/System';
import { Parts } from './pages/Parts';
import { Efficiency } from './pages/Efficiency';
import { Consultant } from './pages/Consultant';
import { Team } from './pages/Team';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="system" element={<System />} />
          <Route path="parts" element={<Parts />} />
          <Route path="efficiency" element={<Efficiency />} />
          <Route path="team" element={<Team />} />
          <Route path="consultant" element={<Consultant />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;