import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Avatar,
  Chip,
  Box,
  Divider,
  Rating,
} from "@mui/material";
import SmokeFreeIcon from "@mui/icons-material/SmokeFree";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PeopleIcon from "@mui/icons-material/People";
import { useNavigate } from "react-router-dom";
 

function TrajetCard({ trajet }) {
  const navigate = useNavigate();
  // On déstructure les props pour accéder facilement aux données
  const {
    Id_Trajet,
    trajet_departloc,
    trajet_arrivee,
    trajet_heuredepart, 
    trajet_duree,
    user_prenom,
    user_nom,
    trajet_prix,
    trajet_places_disponibles,
    trajet_places_total,
    trajet_non_fumeur,
    trajet_voiture,
    trajet_adresse_depart,
    trajet_note_conducteur,
  } = trajet;
 
  // On génère les initiales du conducteur pour l'Avatar
  const initiales = `${user_prenom?.[0] ?? "?"}${user_nom?.[0] ?? ""}`.toUpperCase();

  const heureFormatee = trajet_heuredepart
  ? new Date(trajet_heuredepart).toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    })
  : "Heure inconnue";
 
  return (
    <Card
      data-cy={`trajet-card-${Id_Trajet}`}
      sx={{
        borderRadius: "16px",
        backgroundColor: "#fff",
        boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
        overflow: "hidden",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.16)",
        },
      }}
    >
      <CardContent sx={{ pb: 0 }}>
 
        {/* --- TRAJET : départ → arrivée --- */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
          <LocationOnIcon sx={{ color: "#7C3AED", fontSize: 20 }} />
          <Typography
            data-cy={`trajet-departure-${Id_Trajet}`}
            variant="h6"
            fontWeight={700}
            sx={{ color: "#1a1a2e" }}
          >
            {trajet_departloc}
          </Typography>
          <Typography sx={{ color: "#888", mx: 0.5 }}>➡</Typography>
          <Typography
            data-cy={`trajet-arrival-${Id_Trajet}`}
            variant="h6"
            fontWeight={700}
            sx={{ color: "#1a1a2e" }}
          >
            {trajet_arrivee}
          </Typography>
        </Box>
 
        {/* --- INFOS : heure, durée, adresse --- */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <AccessTimeIcon sx={{ color: "#888", fontSize: 16 }} />
            <Typography
              data-cy={`trajet-heure-${Id_Trajet}`}
              variant="body2"
              color="text.secondary"
            >
              Départ à {heureFormatee} · Durée : {trajet_duree}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <LocationOnIcon sx={{ color: "#888", fontSize: 16 }} />
            <Typography variant="body2" color="text.secondary">
              {trajet_adresse_depart}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <PeopleIcon sx={{ color: "#888", fontSize: 16 }} />
            <Typography
              data-cy={`trajet-places-${Id_Trajet}`}
              variant="body2"
              color="text.secondary"
            >
              {trajet_places_disponibles}/{trajet_places_total} places disponibles
            </Typography>
          </Box>
        </Box>
 
        <Divider sx={{ mb: 2 }} />
 
        {/* --- CONDUCTEUR --- */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
          <Avatar
            data-cy={`trajet-avatar-${Id_Trajet}`}
            sx={{
              bgcolor: "#7C3AED",
              width: 44,
              height: 44,
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            {initiales}
          </Avatar>
          <Box>
            <Typography
              data-cy={`trajet-conducteur-${Id_Trajet}`}
              variant="body1"
              fontWeight={600}
              sx={{ color: "#1a1a2e" }}
            >
              {user_prenom} {user_nom}
            </Typography>
            <Rating
              data-cy={`trajet-rating-${Id_Trajet}`}
              value={trajet_note_conducteur}
              readOnly
              size="small"
              sx={{ "& .MuiRating-iconFilled": { color: "#F59E0B" } }}
            />
          </Box>
        </Box>
 
        {/* --- CHIPS : caractéristiques --- */}
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
          {trajet_non_fumeur && (
            <Chip
              data-cy={`trajet-chip-nonfumeur-${Id_Trajet}`}
              icon={<SmokeFreeIcon />}
              label="Trajet non fumeur"
              size="small"
              sx={{ backgroundColor: "#EDE9FE", color: "#5B21B6" }}
            />
          )}
          <Chip
            data-cy={`trajet-chip-voiture-${Id_Trajet}`}
            icon={<DirectionsCarIcon />}
            label={trajet_voiture}
            size="small"
            sx={{ backgroundColor: "#F3F4F6", color: "#374151" }}
          />
        </Box>
      </CardContent>
 
      {/* --- FOOTER : prix + bouton réserver --- */}
      <CardActions
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          px: 2,
          pb: 2,
          pt: 0,
        }}
      >
        <Typography
          data-cy={`trajet-prix-${Id_Trajet}`}
          variant="h5"
          fontWeight={800}
          sx={{ color: "#7C3AED" }}
        >
          {trajet_prix}€
        </Typography>
        <Button
          data-cy={`trajet-btn-reserver-${Id_Trajet}`}
          variant="contained"
          onClick={() => navigate(`/trajet/${Id_Trajet}`)}
          sx={{
            backgroundColor: "#F97316",
            borderRadius: "8px",
            fontWeight: 700,
            textTransform: "none",
            px: 3,
            "&:hover": { backgroundColor: "#EA6C0A" },
          }}
        >
          Réserver
        </Button>
      </CardActions>
    </Card>
  );
}
 
export default TrajetCard;