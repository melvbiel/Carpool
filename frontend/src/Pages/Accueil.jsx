import { useState, useEffect } from "react";
import { Grid, Box, Typography, Container } from "@mui/material";
import "../App.css";
import SearchBar from "../SearchBar.jsx";
import TrajetCard from "../TrajetCard.jsx";
import Header from "../Header.jsx"



function Accueil() {
  const [trajets, setTrajets] = useState([]);

  const fetchTrajets = (filters = {}) => {
    const params = new URLSearchParams(filters);

    return fetch(
      `http://localhost:8082/get_trajets.php?${params.toString()}`
    )
      .then((res) => res.json())
      .then((json) => {
        if (json.status === "success") {
          setTrajets(json.data);
        }
      });
  };

  useEffect(() => {
    fetchTrajets();
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #140A3A 0%, #2A1575 100%)",
        color: "white",
        py: 5,
      }}
    >
      <Container maxWidth="lg">

        <Header />
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: "32px",
              mb: 1,
            }}
          >
            C’est l’heure du covoiturage
          </Typography>

          <Typography
            sx={{
              opacity: 0.8,
              fontSize: "16px",
            }}
          >
            Trouve ton trajet en quelques secondes
          </Typography>
        </Box>

        {/* SEARCH BAR */}
        <Box sx={{ mb: 5 }}>
          <SearchBar onSearch={fetchTrajets} />
        </Box>

        {/* SECTION TITLE */}
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            mb: 3,
          }}
        >
          🚗 Trajets disponibles
        </Typography>

        {/* EMPTY STATE */}
        {trajets.length === 0 && (
          <Box
            sx={{
              textAlign: "center",
              opacity: 0.7,
              py: 5,
            }}
          >
            Aucun trajet trouvé pour le moment
          </Box>
        )}

        {/* GRID */}
        <Grid container spacing={4}>
          {trajets.map((t) => (
            <Grid item xs={12} sm={6} md={4} key={t.Id_Trajet}>
              <TrajetCard trajet={t} />
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
}

export default Accueil;