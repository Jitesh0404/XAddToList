import { useRef, useState } from "react";
import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import "./App.css";
import ItemList from "./components/ItemList.jsx";

function App() {
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);
  const nextId = useRef(0);

  function addItem(event) {
    event.preventDefault();
    const trimmedItem = item.trim();

    if (!trimmedItem) return;

    setItems((currentItems) => [
      ...currentItems,
      { id: nextId.current++, text: trimmedItem },
    ]);
    setItem("");
  }

  function removeItem(itemId) {
    setItems((currentItems) => currentItems.filter(({ id }) => id !== itemId));
  }

  return (
    <Box className="app-shell">
      <Paper component="main" elevation={0} className="list-panel">
        <Typography component="h1" className="panel-heading">
          Add Items to List
        </Typography>
        <Box component="form" onSubmit={addItem} className="add-form">
          <TextField
            name="item"
            value={item}
            onChange={(event) => setItem(event.target.value)}
            placeholder="Type something and press Enter"
            size="small"
            fullWidth
            slotProps={{ htmlInput: { "aria-label": "Item" } }}
          />
          <Button type="submit" variant="contained" className="add-button">
            Add
          </Button>
        </Box>
        <ItemList items={items} onRemove={removeItem} />
      </Paper>
    </Box>
  );
}

export default App;
