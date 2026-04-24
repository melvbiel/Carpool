import { useState, useEffect } from 'react'
import './App.css'
import SearchBar from './SearchBar.jsx'
import TrajetCard from './TrajetCard.jsx'

function App() {
  const [count, setCount] = useState(0)
  // On utilise un seul état "trajets" pour stocker les données de la base
  const [trajets, setTrajets] = useState([]) 

  useEffect(() => {
    // On appelle ton nouveau fichier PHP
    fetch("http://localhost:8082/get_trajets.php") 
      .then(res => res.json())
      .then(json => {
        console.log("Données reçues :", json);
        if(json.status === "success") {
            setTrajets(json.data); // On remplit la liste avec les données de la BDD
        }
      })
      .catch(err => console.error("Erreur de fetch :", err));
  }, []); 

  return (
    <>
      <section id="center">
        <h1>Chercher un trajet</h1>
        <SearchBar></SearchBar>
        <h2>🚗 Covoiturage - Trajets disponibles</h2>

        {trajets.length === 0 && <p>Aucun trajet trouvé pour le moment.</p>}

        <div className="trajets-grid">
          {trajets.map((t) => (
            <TrajetCard key={t.Id_Trajet} trajet={t} />
          ))}
        </div>
      </section>
    </>

  );
}

export default App