import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
} from "@mui/material";

function ExpenseItem({ expense, onDelete, onEdit }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(expense.title);
  const [amount, setAmount] = useState(expense.amount);

  const handleSave = () => {
    onEdit(expense.id, title, amount);
    setOpen(false);
  };

  return (
    <Card sx={{ background: "#e3f2fd" }}>
      <CardContent>
        <Typography variant="h6">{expense.title}</Typography>
        <Typography variant="body1">₹{expense.amount}</Typography>
        <Button size="small" onClick={() => setOpen(true)}>
          Edit
        </Button>
        <Button size="small" color="error" onClick={() => onDelete(expense.id)}>
          Delete
        </Button>
      </CardContent>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Edit Expense</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            margin="dense"
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <TextField
            fullWidth
            margin="dense"
            label="Amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
}

export default ExpenseItem;
