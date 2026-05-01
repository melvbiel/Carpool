import { useState } from "react";
import {
  Box,
  TextField,
  MenuItem,
  Button,
  Paper,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar({ onSearch }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);

 const handleSubmit = () => {
  onSearch({
    from,
    to,
    date,
    passengers,
  });
};

  return (
    <Paper
      elevation={0}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        flexWrap: "wrap",
        p: 2,
        borderRadius: "16px",
        backgroundColor: "#fff",
        boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
      }}
    >
      {/* Départ */}
      <TextField
        data-cy="input-from"
        label="Départ"
        placeholder="Metz"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        size="small"
        sx={{ flex: 1, minWidth: "120px" }}
      />

      {/* Destination */}
      <TextField
        data-cy="input-to"
        label="Destination"
        placeholder="Borny"
        value={to}
        onChange={(e) => setTo(e.target.value)}
        size="small"
        sx={{ flex: 1, minWidth: "120px" }}
      />

      {/* Date */}
      <TextField
        data-cy="input-date"
        label="Date de départ"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        size="small"
        InputLabelProps={{ shrink: true }}
        sx={{ flex: 1, minWidth: "140px" }}
      />

      {/* Passagers */}
      <TextField
        data-cy="select-passengers"
        label="Passagers"
        select
        value={passengers}
        onChange={(e) => setPassengers(Number(e.target.value))}
        size="small"
        sx={{ minWidth: "130px" }}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <MenuItem key={n} value={n}>
            {n} passager{n > 1 && "s"}
          </MenuItem>
        ))}
      </TextField>

      {/* Bouton */}
      <Button
        data-cy="submit-search"
        variant="contained"
        onClick={handleSubmit}
        startIcon={<SearchIcon />}
        sx={{
          backgroundColor: "#F97316",
          borderRadius: "8px",
          fontWeight: 700,
          textTransform: "none",
          px: 3,
          height: "40px",
          "&:hover": { backgroundColor: "#EA6C0A" },
        }}
      >
        Rechercher
      </Button>
    </Paper>
  );
}