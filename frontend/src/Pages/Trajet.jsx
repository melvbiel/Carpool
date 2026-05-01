import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Avatar,
  Button,
  Rating,
} from "@mui/material";

import Header from "../Header";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PeopleIcon from "@mui/icons-material/People";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function Trajet() {
  const { id } = useParams();

  const [trajet, setTrajet] = useState(null);
  const [loadingReservation, setLoadingReservation] = useState(false);

  const fetchTrajet = (id) => {
    return fetch(`http://localhost:8082/get_trajets.php?id=${id}`)
      .then((res) => res.json())
      .then((json) => {
        if (json.status === "success") {
          setTrajet(json.data[0]);
        }
      });
  };

  const reserverTrajet = async () => {
    try {
      setLoadingReservation(true);

      const response = await fetch(
        "http://localhost:8082/reserver_trajet.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: 1, // temporaire
            trajetId: id,
          }),
        }
      );

      const data = await response.json();

      if (data.status === "success") {
        alert("Trajet réservé avec succès !");
        fetchTrajet(id);
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Erreur serveur");
      console.error(error);
    } finally {
      setLoadingReservation(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchTrajet(id);
    }
  }, [id]);

  if (!trajet) {
    return (
      <Box sx={{ color: "white", p: 5 }}>
        Chargement...
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#2D1B69",
      }}
    >
      <Header />

      <Container sx={{ mt: 6 }}>
        {/* TOP SECTION */}
        <Box sx={{ display: "flex", gap: 3, mb: 4 }}>
          {/* LEFT */}
          <Card sx={{ flex: 1, borderRadius: "16px" }}>
            <CardContent>
              <Typography variant="h6">
                📍 {trajet.trajet_departloc}
              </Typography>

              <Typography variant="h6">
                📍 {trajet.trajet_arrivee}
              </Typography>

              <Typography sx={{ mt: 2, fontWeight: 700 }}>
                {trajet.trajet_prix}€
              </Typography>
            </CardContent>
          </Card>

          {/* RIGHT */}
          <Card sx={{ flex: 1, borderRadius: "16px" }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <AccessTimeIcon />
                <Typography>
                  Départ à {trajet.trajet_heuredepart}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <LocationOnIcon />
                <Typography>
                  {trajet.trajet_departloc}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <PeopleIcon />
                <Typography>
                  {trajet.trajet_places_disponibles} places disponibles
                </Typography>
              </Box>
            </CardContent>
          </Card>

          {/* BUTTON */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Button
              variant="contained"
              onClick={reserverTrajet}
              disabled={
                loadingReservation ||
                trajet.trajet_places_disponibles <= 0
              }
              sx={{
                backgroundColor: "#F97316",
                borderRadius: "20px",
                px: 4,
                py: 1.5,
                fontWeight: 700,
              }}
            >
              {loadingReservation
                ? "Réservation..."
                : trajet.trajet_places_disponibles <= 0
                ? "Complet"
                : `Réserver ${trajet.trajet_prix}€`}
            </Button>
          </Box>
        </Box>

        {/* CONDUCTEUR */}
        <Card sx={{ borderRadius: "16px", p: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Avatar sx={{ width: 80, height: 80 }}>
              {trajet.user_nom?.[0]}
            </Avatar>

            <Box>
              <Typography variant="h6">
                {trajet.user_nom} {trajet.user_prenom}
              </Typography>

              <Rating value={5} readOnly />
            </Box>
          </Box>

          <Typography sx={{ mt: 3 }}>
            Trajet non fumeur
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Voiture : {trajet.trajet_voiture || "Non renseignée"}
          </Typography>
        </Card>
      </Container>
    </Box>
  );
}

export default Trajet;