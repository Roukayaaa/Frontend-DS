import './App.css';
import { BrowserRouter, Routes, Route,Navigate  } from 'react-router-dom';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import AgencesPage from './pages/Agences';
import Application from './pages/Application';

import { GlobalProvider } from './context/GlobalState';

function App() {
  return (
    <GlobalProvider>
      <BrowserRouter>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/agences" element={<AgencesPage />} />
            <Route path="/application" element={<Application />} />
          </Routes>
        </div>
      </BrowserRouter>
    </GlobalProvider>
  );
}

export default App;
