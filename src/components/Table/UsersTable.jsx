import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useContext, useEffect } from "react";
import { usersContext } from "../../context/UsersContext";

export default function UsersTable() {
  const { getAllUsers, users } = useContext(usersContext);

  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <TableContainer component={Paper} style={{ display: "flex" }}>
      <Table
        sx={{ minWidth: 650 }}
        aria-label="simple table"
        style={{ justifyContent: "center" }}>
        <TableHead>
          <TableRow>
            <TableCell>
              <strong>Name</strong>
            </TableCell>
            <TableCell align="right">
              <strong>Email</strong>
            </TableCell>
            <TableCell align="right">
              <strong>Phone Number</strong>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user) => (
            <TableRow
              key={user.id}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
              <TableCell component="th" scope="row">
                {user.name}
              </TableCell>
              <TableCell align="right">{user.email}</TableCell>
              <TableCell align="right">
                {user.phones.map((number) => (
                  <p style={{ margin: 0 }}>{number.phoneNumber}</p>
                ))}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
