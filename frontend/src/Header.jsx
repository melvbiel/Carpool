import { AppBar, Toolbar, Box, Typography, IconButton, Button } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import NouveauTrajet from "./NouveauTrajet";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const fetchTrajets = () => {
  fetch("http://localhost:8082/get_trajets.php")
    .then(res => res.json())
    .then(json => {
      if (json.status === "success") {
        setTrajets(json.data);
      }
    });
};

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "#1E0F5C", // violet foncé comme ton UI
        px: 2,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        {/* LEFT: LOGO */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography
            sx={{
              fontWeight: 900,
              fontSize: "28px",
              color: "#FF6A2B", // orange MMS
              letterSpacing: 1,
            }}
          >
            MNS
          </Typography>

          <Typography
            sx={{
              fontSize: "14px",
              opacity: 0.8,
              color: "white",
              display: { xs: "none", sm: "block" },
            }}
          >
            Metz Numeric School
          </Typography>
        </Box>

        {/* RIGHT: ACTIONS */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>

          {/* ICONS */}
          <IconButton sx={{ color: "#FF6A2B" }}>
            <NotificationsIcon />
          </IconButton>

          <IconButton sx={{ color: "#FF6A2B" }}>
            <AccountCircleIcon onClick={() => navigate("/profile")}/>
          </IconButton>

          {/* MESSAGE BUTTON */}
          <Button
            startIcon={<ChatBubbleOutlineIcon />}
            sx={{
              backgroundColor: "#FF6A2B",
              color: "black",
              fontWeight: 700,
              borderRadius: "25px",
              px: 2,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#ff7a40",
              },
            }}
          >
            Messagerie
          </Button>

          <NouveauTrajet
            open={open}
            onClose={() => setOpen(false)}
            onCreated={() => {
              fetchTrajets();
              setOpen(false);
            }}
          />

          {/* CTA BUTTON */}
          <Button
            onClick={() => setOpen(true)}
            sx={{
              backgroundColor: "#FF6A2B",
              color: "black",
              fontWeight: 700,
              borderRadius: "25px",
              px: 2,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#ff7a40",
              },
            }}
          >
            Proposer un trajet
          </Button>
        </Box>

      </Toolbar>
    </AppBar>
  );
}

export default Header;