import Home from './pages/Home'
import Experience from './pages/Experience'
import Layout from './pages/Layout'
import Works from './pages/Works';
import NoPage from './pages/NoPage';
import React from 'react';
import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

const App: React.FC = () => {
  return (
      <Router>
        <Routes>
          <Route path="/" element={ <Layout /> }>
            <Route index element={ <Home/> } />
            <Route path="experience/" element={ <Experience/> } />
            <Route path="works/" element={ <Works/> } />
            <Route path="project/" element={ <Navigate to="/works" replace /> } />
            <Route path="*" element={ <NoPage/> } />
          </Route>
        </Routes>
      </Router>
  );
}

export default App