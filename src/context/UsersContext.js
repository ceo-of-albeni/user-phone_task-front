import React, { useReducer } from "react";
import axios from "axios";

export const usersContext = React.createContext();

const INIT_STATE = {
  users: [],
  oneUser: [],
};

function reducer(state = INIT_STATE, action) {
  switch (action.type) {
    case "GET_USERS":
      return { ...state, users: action.payload };
    case "GET_ONE_USER":
      return { ...state, oneUser: action.payload };
    default:
      return state;
  }
}

const UsersContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, INIT_STATE);

  const API = "http://localhost:8080";

  async function getAllUsers() {
    try {
      const res = await axios(`${API}/users`);
      dispatch({
        type: "GET_USERS",
        payload: res.data,
      });
    } catch (err) {
      console.log(err);
    }
  }

  async function getOneUser(id) {
    try {
      const res = await axios(`${API}/users/${id}/`);
      dispatch({
        type: "GET_ONE_USER",
        payload: res.data,
      });
    } catch (err) {
      console.log(err);
    }
  }

  async function addUser(newUser) {
    try {
      const res = await axios.post(`${API}/users`, newUser);
      getAllUsers();
    } catch (err) {
      console.error("Error creating user:", err);
    }
  }

  async function updateUser(id, editedUser) {
    try {
      const res = await axios.put(`${API}/users/${id}`, editedUser);
      getAllUsers();
      return res.data;
    } catch (err) {
      throw err;
    }
  }

  async function deleteUser(id) {
    try {
      await axios.delete(`${API}/users/${id}`);
      getAllUsers();
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <usersContext.Provider
      value={{
        users: state.users,
        oneUser: state.oneUser,

        getOneUser,
        getAllUsers,
        addUser,
        updateUser,
        deleteUser,
      }}>
      {children}
    </usersContext.Provider>
  );
};

export default UsersContextProvider;
