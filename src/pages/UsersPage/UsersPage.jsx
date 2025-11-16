import React, { useContext, useState } from "react";
import UsersCRUDTable from "../../components/UsersCRUDTable/UsersCRUDTable";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import "./UsersPage.scss";
import { usersContext } from "../../context/UsersContext";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "#f9f9f9",
  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  p: 4,
  display: "flex",
  flexDirection: "column",
  gap: 2,
  transition: "all 0.3s ease",
};

const UsersPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState(null);
  const [emailError, setEmailError] = useState("");

  const resetForm = () => {
    setName("");
    setEmail("");
    setDateOfBirth(null);
    setEmailError("");
  };

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    resetForm();
  };

  const { addUser, users } = useContext(usersContext);

  const handleUpload = async () => {
    if (!name || !email || !dateOfBirth) {
      setEmailError("All fields are required!");
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError("Invalid email format!");
      return;
    }

    // Check if email is already used
    const emailUsed = users.some((u) => u.email === email);
    if (emailUsed) {
      setEmailError("Email is already used by another user!");
      return;
    }

    const newUser = {
      name,
      email,
      dateOfBirth: dateOfBirth.format("YYYY-MM-DD"),
    };

    try {
      await addUser(newUser);
      resetForm();
      setOpen(false);
    } catch (error) {
      setEmailError("Something went wrong!");
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h1>Users management</h1>
      <button onClick={handleOpen} id="add_btn">
        Add
      </button>
      <UsersCRUDTable />

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description">
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Add new user
          </Typography>
          <TextField
            label="Name"
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            label="Email"
            variant="outlined"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError("");
            }}
            error={!!emailError}
            helperText={emailError}
            FormHelperTextProps={{
              sx: {
                fontSize: "12px",
                color: "#d32f2f",
                marginLeft: 0,
                mt: 0.5,
              },
            }}
          />
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              value={dateOfBirth}
              onChange={(newValue) => setDateOfBirth(newValue)}
            />
          </LocalizationProvider>
          <Button onClick={handleUpload} sx={{ mt: 2, borderRadius: 2 }}>
            Submit
          </Button>
        </Box>
      </Modal>
    </div>
  );
};

export default UsersPage;
