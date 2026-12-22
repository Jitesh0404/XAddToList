import { Box, Button, List, ListItem, Typography } from "@mui/material";

function ItemList({ items, onRemove }) {
  if (items.length === 0) {
    return (
      <Typography component="p" className="empty-message">
        No items yet. Add your first one!
      </Typography>
    );
  }

  return (
    <List component="ul" disablePadding className="item-list">
      {items.map(({ id, text }) => (
        <ListItem key={id} component="li" disableGutters className="item-row">
          <Box component="span" className="item-text">
            {text}
          </Box>
          <Button
            type="button"
            variant="contained"
            color="error"
            onClick={() => onRemove(id)}
            className="remove-button"
          >
            Remove
          </Button>
        </ListItem>
      ))}
    </List>
  );
}

export default ItemList;
