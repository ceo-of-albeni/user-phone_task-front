import React from "react";
import Routing from "./Routing";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import UsersContextProvider from "./context/UsersContext";
import PhonesContextProvider from "./context/PhonesContext";

const App = () => {
  return (
    <>
      <UsersContextProvider>
        <PhonesContextProvider>
          <Navbar />
          <Routing />
          <Footer />
        </PhonesContextProvider>
      </UsersContextProvider>
    </>
  );
};

export default App;
