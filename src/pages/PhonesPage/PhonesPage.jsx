import React, { useContext, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import "../UsersPage/UsersPage.scss";
import PhonesCRUDTable from "../../components/PhonesCRUDTable/PhonesCRUDTable";
import { phonesContext } from "../../context/PhonesContext";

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

const PhonesPage = () => {
  const [userId, setUserId] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const [phoneError, setPhoneError] = useState("");
  const [userIdError, setUserIdError] = useState("");

  const resetForm = () => {
    setUserId("");
    setPhoneNumber("");
    setPhoneError("");
    setUserIdError("");
  };

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    resetForm();
  };

  const { addPhone } = useContext(phonesContext);

  const handleUpload = async () => {
    if (!userId || !phoneNumber) {
      setPhoneError("All fields are required!");
      return;
    }

    const phoneRegex = /^\+996\d{9}$/;
    if (!phoneRegex.test(phoneNumber)) {
      setPhoneError("Invalid phone number! Use +996XXXXXXXXX format.");
      return;
    }

    const newPhone = { userId, phoneNumber };

    try {
      await addPhone(newPhone);
      resetForm();
      setOpen(false);
    } catch (error) {
      if (error.response?.status === 404) {
        setUserIdError("User with this ID is nor found!");
        setPhoneError("");
      } else {
        const message =
          error.response?.data?.message ||
          error.response?.data?.error ||
          "Something went wrong!";

        setPhoneError(message);
        setUserIdError("");
      }
    }
  };

  return (
    <div className="container">
      <h1>Phone numbers managment</h1>
      <button onClick={handleOpen} id="add_btn">
        Add
      </button>
      <PhonesCRUDTable />

      <div>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description">
          <Box sx={style}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Add new phone number
            </Typography>
            <TextField
              label="User ID"
              variant="outlined"
              value={userId}
              onChange={(e) => {
                setUserId(e.target.value);
                setUserIdError("");
              }}
              error={!!userIdError}
              helperText={userIdError}
              FormHelperTextProps={{
                sx: {
                  fontSize: "12px",
                  color: "#d32f2f",
                  marginLeft: 0,
                  mt: 0.5,
                },
              }}
            />

            <TextField
              id="outlined-basic"
              label="Number"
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
            <Button onClick={handleUpload} sx={{ mt: 2, borderRadius: 2 }}>
              Submit
            </Button>
          </Box>
        </Modal>
      </div>
    </div>
  );
};

export default PhonesPage;
