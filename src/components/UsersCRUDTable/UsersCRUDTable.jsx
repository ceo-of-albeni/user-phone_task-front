import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import "./UsersCRUDTable.scss";
import { usersContext } from "../../context/UsersContext";
import { useContext, useEffect, useState } from "react";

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

export default function UsersCRUDTable() {
  const { getAllUsers, users, updateUser, deleteUser } =
    useContext(usersContext);

  useEffect(() => {
    getAllUsers();
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const [emailError, setEmailError] = useState("");

  const resetForm = () => {
    setName("");
    setEmail("");
    setDateOfBirth(null);
    setSelectedId(null);
    setEmailError("");
  };

  const [open, setOpen] = useState(false);
  const handleOpen = (user) => {
    setSelectedId(user.id);
    setName(user.name);
    setEmail(user.email);
    setDateOfBirth(dayjs(user.dateOfBirth));
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    resetForm();
  };

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteName, setDeleteName] = useState("");

  async function saveChanges() {
    // Email format regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check format first
    if (!emailRegex.test(email)) {
      setEmailError("Invalid email format!");
      return; // stop submission
    }

    // Prevent using another user's email
    const emailUsedByOther = users.some(
      (u) => u.email === email && u.id !== selectedId
    );

    if (emailUsedByOther) {
      setEmailError("Email is already used by another user!");
      return; // stop submission
    }

    const editedInfo = {
      name,
      email,
      dateOfBirth: dateOfBirth.format("YYYY-MM-DD"),
    };

    try {
      await updateUser(selectedId, editedInfo);
      setEmailError(""); // clear error on success
      handleClose();
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Something went wrong!";
      setEmailError(message);
    }
  }

  function confirmDelete() {
    deleteUser(deleteId);
    setDeleteOpen(false);
    setDeleteId(null);
  }

  return (
    <>
      <TableContainer component={Paper} style={{ display: "flex" }}>
        <Table
          sx={{ minWidth: 650 }}
          aria-label="simple table"
          style={{ justifyContent: "center" }}>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>ID</strong>
              </TableCell>
              <TableCell>
                <strong>Name</strong>
              </TableCell>
              <TableCell align="right">
                <strong>Date of Birth</strong>
              </TableCell>
              <TableCell align="right">
                <strong>Email</strong>
              </TableCell>
              <TableCell align="right">
                <strong>Edit</strong>
              </TableCell>
              <TableCell align="right">
                <strong>Delete</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {[...users]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((user) => (
                <TableRow
                  key={user.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                  <TableCell component="th" scope="row">
                    {user.id}
                  </TableCell>
                  <TableCell component="th" scope="row">
                    {user.name}
                  </TableCell>
                  <TableCell align="right">{user.dateOfBirth}</TableCell>
                  <TableCell align="right">{user.email}</TableCell>
                  <TableCell align="right">
                    <EditIcon
                      className="edit_delete-icon"
                      onClick={() => handleOpen(user)}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <DeleteIcon
                      className="edit_delete-icon"
                      onClick={() => {
                        setDeleteId(user.id);
                        setDeleteName(user.name);
                        setDeleteOpen(true);
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <div>
        {/* EDIT MODAL */}
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description">
          <Box sx={style}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Edit information
            </Typography>
            <TextField
              id="outlined-basic"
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
            <Button onClick={saveChanges} sx={{ mt: 2, borderRadius: 2 }}>
              Save Changes
            </Button>
          </Box>
        </Modal>
      </div>

      {/* DELETE MODAL */}
      <Modal open={deleteOpen} onClose={() => setDeleteOpen(false)}>
        <Box
          sx={{
            ...style,
            bgcolor: "#ffffff",
            width: 360,
            p: 3,
            borderRadius: "6px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          }}>
          <Typography
            variant="h6"
            sx={{ mb: 1, fontWeight: 600, color: "#111" }}>
            Delete User
          </Typography>

          <Typography sx={{ fontSize: "15px", color: "#333" }}>
            Are you sure you want to delete{" "}
            <span style={{ color: "#1976d2", fontWeight: 600 }}>
              {deleteName}
            </span>
            ?
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
              mt: 3,
            }}>
            <Button
              variant="text"
              onClick={() => setDeleteOpen(false)}
              sx={{
                padding: "6px 14px",
                textTransform: "none",
                borderRadius: 0,
                fontSize: "14px",
              }}>
              Cancel
            </Button>

            <Button
              variant="contained"
              onClick={confirmDelete}
              sx={{
                backgroundColor: "#d32f2f",
                "&:hover": { backgroundColor: "#b71c1c" },
                padding: "6px 16px",
                textTransform: "none",
                borderRadius: 0,
                fontSize: "14px",
              }}>
              Delete
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
}
