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
import "./PhonesCRUDTable.scss";
import { phonesContext } from "../../context/PhonesContext";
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

export default function PhonesCRUDTable() {
  const { getAllPhones, phones, updatePhone, deletePhone } =
    useContext(phonesContext);

  useEffect(() => {
    getAllPhones();
  }, []);

  const [userId, setUserId] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const [phoneError, setPhoneError] = useState("");

  const resetForm = () => {
    setUserId("");
    setPhoneNumber("");
    setSelectedId(null);
    setPhoneError("");
  };

  const [open, setOpen] = useState(false);
  const handleOpen = (phone) => {
    setSelectedId(phone.id);
    setUserId(phone.userId);
    setPhoneNumber(phone.phoneNumber);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    resetForm();
  };

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deletePhoneNumber, setDeletePhoneNumber] = useState("");

  async function saveChanges() {
    const phoneRegex = /^\+996\d{9}$/;

    if (!phoneRegex.test(phoneNumber)) {
      setPhoneError("Invalid phone number! Use +996XXXXXXXXX format.");
      return;
    }

    const editedInfo = { userId, phoneNumber };

    try {
      await updatePhone(selectedId, editedInfo);
      setPhoneError("");
      handleClose();
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Something went wrong!";
      setPhoneError(message);
    }
  }

  function confirmDelete() {
    deletePhone(deleteId);
    setDeleteOpen(false);
    setDeleteId(null);
  }

  return (
    <>
      <TableContainer component={Paper} style={{ display: "flex" }}>
        <Table sx={{ minWidth: 650 }} aria-label="phones table">
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>User ID</strong>
              </TableCell>
              <TableCell align="right">
                <strong>Phone Number</strong>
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
            {phones.map((phone) => (
              <TableRow
                key={phone.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                <TableCell component="th" scope="row">
                  {phone.userId}
                </TableCell>
                <TableCell align="right">{phone.phoneNumber}</TableCell>
                <TableCell align="right">
                  <EditIcon
                    className="edit_delete-icon"
                    onClick={() => handleOpen(phone)}
                  />
                </TableCell>
                <TableCell align="right">
                  <DeleteIcon
                    className="edit_delete-icon"
                    onClick={() => {
                      setDeleteId(phone.id);
                      setDeletePhoneNumber(phone.phoneNumber);
                      setDeleteOpen(true);
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* EDIT MODAL */}
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Typography variant="h6" component="h2">
            Edit Phone
          </Typography>
          <TextField
            label="User ID"
            variant="outlined"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
          <TextField
            label="Phone Number"
            variant="outlined"
            value={phoneNumber}
            onChange={(e) => {
              setPhoneNumber(e.target.value);
              setPhoneError("");
            }}
            error={!!phoneError}
            helperText={phoneError}
            FormHelperTextProps={{
              sx: {
                fontSize: "12px",
                color: "#d32f2f",
                marginLeft: 0,
                mt: 0.5,
              },
            }}
          />
          <Button onClick={saveChanges} sx={{ mt: 2, borderRadius: 2 }}>
            Save Changes
          </Button>
        </Box>
      </Modal>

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
            Delete Phone
          </Typography>
          <Typography sx={{ fontSize: "15px", color: "#333" }}>
            Are you sure you want to delete{" "}
            <span style={{ color: "#1976d2", fontWeight: 600 }}>
              {deletePhoneNumber}
            </span>
            ?
          </Typography>
          <Box
            sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 3 }}>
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
