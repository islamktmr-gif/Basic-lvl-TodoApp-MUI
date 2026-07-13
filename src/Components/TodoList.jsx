import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import { addTodo, editTodo, removeTodo } from "../Redux/todoSlice";
import { useEffect } from "react";
import Typography from "@mui/material/Typography";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";
import Alert from "@mui/material/Alert";

const TodoList = () => {
  const { todos } = useSelector((state) => state.todo);
  const [newTodo, setNewTodo] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const dispatch = useDispatch();
  const [alertInfo, setAlertInfo] = useState(null);

  const showAlert = (message, severity) => {
    setAlertInfo({ message, severity });
    setTimeout(() => {
      setAlertInfo(null);
    }, 2000);
  };

  useEffect(() => {
    console.log("Güncel ana dizi:", todos);
  }, [todos]);

  const handleAdd = () => {
    if (newTodo.trim() === "") return;

    if (editingIndex !== null) {
      dispatch(editTodo({ index: editingIndex, text: newTodo.trim() }));
      showAlert("Görev başarıyla güncellendi!", "info");
      setEditingIndex(null);
    } else {
      dispatch(addTodo(newTodo.trim()));
      showAlert("Görev başarıyla eklendi!", "success");
    }

    setNewTodo("");
    console.log("İşlem tamamlandı:", newTodo.trim());
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setNewTodo(todos[index]);
    showAlert("Düzenleme modu açıldı.", "info");
  };

  const handleRemove = (index) => {
    dispatch(removeTodo(index));
    showAlert("Görev silindi!", "warning");
  };

  return (
    <>
      <Container sx={{ display: "flex", justifyContent: "center" }}>
        <Box
          sx={{
            p: 2,
            marginTop: 20,
            borderRadius: 3,
            width: 450,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
            bgcolor: "AccentColor",
          }}
        >
          <Paper elevation={10} sx={{ width: 350 }}>
            <Stack>
              <TextField
                variant="outlined"
                placeholder={
                  editingIndex !== null ? "görev düzenle.." : "görev ekle.."
                }
                value={newTodo}
                onChange={(e) => {
                  setNewTodo(e.target.value);
                }}
              ></TextField>
              <Button
                onClick={handleAdd}
                variant="contained"
                size="medium"
                color="info"
              >
                {editingIndex !== null ? "Güncelle" : "Ekle"}
              </Button>
            </Stack>
          </Paper>
          {alertInfo && (
            <Alert
              variant="filled"
              severity={alertInfo.severity}
              sx={{ width: "100%" }}
            >
              {alertInfo.message}
            </Alert>
          )}
          <Stack spacing={2} sx={{ width: "100%" }}>
            {todos.map((todo, index) => (
              <Paper
                key={index}
                elevation={8}
                sx={{ p: 2, display: "flex", alignItems: "center" }}
              >
                <Typography variant="body1" sx={{ flexGrow: 1 }}>
                  {todo}
                </Typography>
                <IconButton
                  onClick={() => {
                    handleEdit(index);
                  }}
                >
                  <EditIcon
                    sx={{ ":hover": { bgcolor: "greenyellow" } }}
                  ></EditIcon>
                </IconButton>
                <IconButton
                  onClick={() => {
                    handleRemove(index);
                  }}
                >
                  <DeleteIcon sx={{ ":hover": { bgcolor: "red" } }} />
                </IconButton>
              </Paper>
            ))}
          </Stack>
        </Box>
      </Container>
    </>
  );
};

export default TodoList;
