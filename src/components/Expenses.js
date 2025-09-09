import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Grid,
  Box,
} from "@mui/material";
import ExpenseItem from "./ExpenseItem";

function Expenses({ user }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    const q = query(collection(db, "expenses"), where("uid", "==", user.uid));
    const snapshot = await getDocs(q);
    setExpenses(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!title || !amount) return;
    await addDoc(collection(db, "expenses"), {
      title,
      amount: Number(amount),
      uid: user.uid,
      createdAt: new Date(),
    });
    setTitle("");
    setAmount("");
    fetchExpenses();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "expenses", id));
    fetchExpenses();
  };

  const handleEdit = async (id, newTitle, newAmount) => {
    await updateDoc(doc(db, "expenses", id), {
      title: newTitle,
      amount: Number(newAmount),
    });
    fetchExpenses();
  };

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <Box>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6">Add Expense</Typography>
          <form onSubmit={handleAddExpense}>
            <Grid container spacing={2} mt={1}>
              <Grid item xs={5}>
                <TextField
                  label="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  fullWidth
                />
              </Grid>
              <Grid item xs={5}>
                <TextField
                  label="Amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  fullWidth
                />
              </Grid>
              <Grid item xs={2}>
                <Button type="submit" variant="contained" fullWidth>
                  Add
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>

      <Card sx={{ mb: 3, background: "#f5f5f5" }}>
        <CardContent>
          <Typography variant="h6">
            Total Expenses: ₹{totalExpenses}
          </Typography>
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        {expenses.map((exp) => (
          <Grid item xs={12} sm={6} md={4} key={exp.id}>
            <ExpenseItem
              expense={exp}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Expenses;
