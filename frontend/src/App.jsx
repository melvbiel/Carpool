import { BrowserRouter, Routes, Route } from "react-router-dom";
import Accueil from "./Pages/Accueil.jsx";
import Trajet from "./Pages/Trajet";
import Profile from "./Pages/Profile"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/Trajet/:id" element={<Trajet />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;