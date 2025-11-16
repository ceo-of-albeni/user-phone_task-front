import React, { useReducer } from "react";
import axios from "axios";

export const phonesContext = React.createContext();

const INIT_STATE = {
  phones: [],
  onePhone: [],
};

function reducer(state = INIT_STATE, action) {
  switch (action.type) {
    case "GET_PHONES":
      return { ...state, phones: action.payload };
    case "GET_ONE_PHONE":
      return { ...state, onePhone: action.payload };
    default:
      return state;
  }
}

const PhonesContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, INIT_STATE);

  const API = "http://localhost:8080";

  async function getAllPhones() {
    try {
      const res = await axios(`${API}/phones`);
      dispatch({
        type: "GET_PHONES",
        payload: res.data,
      });
    } catch (err) {
      console.log(err);
    }
  }

  async function getOnePhone(id) {
    try {
      const res = await axios(`${API}/phones/${id}/`);
      dispatch({
        type: "GET_ONE_PHONE",
        payload: res.data,
      });
    } catch (err) {
      console.log(err);
    }
  }

  async function addPhone(newPhone) {
    try {
      const res = await axios.post(`${API}/phones`, newPhone);
      getAllPhones();
      return res.data;
    } catch (err) {
      throw err;
    }
  }

  async function updatePhone(id, editedPhone) {
    try {
      const res = await axios.put(`${API}/phones/${id}`, editedPhone);
      getAllPhones();
      return res.data;
    } catch (err) {
      throw err;
    }
  }

  async function deletePhone(id) {
    try {
      await axios.delete(`${API}/phones/${id}`);
      getAllPhones();
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <phonesContext.Provider
      value={{
        phones: state.phones,
        onePhone: state.onePhone,

        getOnePhone,
        getAllPhones,
        addPhone,
        updatePhone,
        deletePhone,
      }}>
      {children}
    </phonesContext.Provider>
  );
};

export default PhonesContextProvider;
