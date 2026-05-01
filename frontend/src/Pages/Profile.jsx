import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Rating,
  Button,
  Chip,
} from "@mui/material";
import Header from "../Header";

function Profile() {
  // 👉 MOCK DATA (remplacé par API plus tard)
  const user = {
    nom: "John Doe",
    note: 5,
    bio: "Hello my name is John Doe and I love to ride my car, my beloved Mazda MX-5",
    preferences: ["Non fumeur", "Aime parler", "Musique tout le trajet"],
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #140A3A 0%, #2A1575 100%)",
        color: "white",
      }}
    >
      <Header />

      <Container sx={{ mt: 6 }}>
        <Card
          sx={{
            borderRadius: "24px",
            p: 4,
            position: "relative",
          }}
        >
          {/* HEADER PROFIL */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Avatar sx={{ width: 90, height: 90 }} />

            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {user.nom}
              </Typography>

              <Rating value={user.note} readOnly />
            </Box>

            <Button
              variant="contained"
              sx={{
                backgroundColor: "#FF6A2B",
                borderRadius: "20px",
                fontWeight: 700,
                textTransform: "none",
              }}
            >
              Modifier le profil
            </Button>
          </Box>

          {/* PREFERENCES */}
          <Typography sx={{ mt: 4, fontWeight: 700, fontSize: 18 }}>
            Préférences
          </Typography>

          <Box sx={{ display: "flex", gap: 2, mt: 2, flexWrap: "wrap" }}>
            {user.preferences.map((pref, index) => (
              <Chip
                key={index}
                label={pref}
                sx={{
                  backgroundColor: "#2A1575",
                  color: "white",
                  fontWeight: 600,
                }}
              />
            ))}
          </Box>

          {/* BIO */}
          <Typography sx={{ mt: 4, fontWeight: 700, fontSize: 18 }}>
            À propos
          </Typography>

          <Typography sx={{ mt: 2, opacity: 0.8 }}>
            {user.bio}
          </Typography>
        </Card>
      </Container>
    </Box>
  );
}

export default Profile;