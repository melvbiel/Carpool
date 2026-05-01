import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Box,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { useState } from "react";

function NouveauTrajet({ open, onClose, onCreated }) {
  const [form, setForm] = useState({
    trajet_departloc: "",
    trajet_adresse_depart: "",
    trajet_arrivee: "",
    trajet_heuredepart: "",
    trajet_heurearrivee: "",
    trajet_duree: "",
    trajet_prix: "",
    trajet_places_total: 4,
    trajet_voiture: "",
    trajet_non_fumeur: true,
    trajet_retour: false,
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    const payload = {
      ...form,
      trajet_passager: 0,
      trajet_places_disponibles: form.trajet_places_total,
      trajet_demandes: "",
      trajet_tempsreponse: "",
    };

    fetch("http://localhost:8082/add_trajet.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          onCreated?.();
          onClose();
        }
      });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Proposer un trajet</DialogTitle>

      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>

          <TextField
            label="Départ"
            value={form.trajet_departloc}
            onChange={(e) => handleChange("trajet_departloc", e.target.value)}
          />

          <TextField
            label="Adresse départ"
            value={form.trajet_adresse_depart}
            onChange={(e) =>
              handleChange("trajet_adresse_depart", e.target.value)
            }
          />

          <TextField
            label="Arrivée"
            value={form.trajet_arrivee}
            onChange={(e) =>
              handleChange("trajet_arrivee", e.target.value)
            }
          />

          <TextField
            type="datetime-local"
            label="Départ"
            InputLabelProps={{ shrink: true }}
            value={form.trajet_heuredepart}
            onChange={(e) =>
              handleChange("trajet_heuredepart", e.target.value)
            }
          />

          <TextField
            type="datetime-local"
            label="Arrivée"
            InputLabelProps={{ shrink: true }}
            value={form.trajet_heurearrivee}
            onChange={(e) =>
                handleChange("trajet_heurearrivee", e.target.value)
            }
/>

          <TextField
            label="Prix (€)"
            type="number"
            value={form.trajet_prix}
            onChange={(e) => handleChange("trajet_prix", e.target.value)}
          />

          <TextField
            label="Places max"
            type="number"
            value={form.trajet_places_total}
            onChange={(e) =>
              handleChange("trajet_places_total", e.target.value)
            }
          />

          <TextField
            label="Voiture"
            value={form.trajet_voiture}
            onChange={(e) => handleChange("trajet_voiture", e.target.value)}
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={form.trajet_non_fumeur}
                onChange={(e) =>
                  handleChange("trajet_non_fumeur", e.target.checked)
                }
              />
            }
            label="Non fumeur"
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={form.trajet_retour}
                onChange={(e) =>
                  handleChange("trajet_retour", e.target.checked)
                }
              />
            }
            label="Trajet retour"
          />

          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              backgroundColor: "#FF6A2B",
              fontWeight: 700,
              borderRadius: "25px",
              mt: 2,
            }}
          >
            Créer le trajet
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default NouveauTrajet;