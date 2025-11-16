import React from "react";
import Background from "../../homepage.jpg";
import "./HomePage.scss";
import UsersTable from "../../components/Table/UsersTable";

export const HomePage = () => {
  return (
    <div className="home_container">
      <img src={Background} alt="" />
      <div className="table">
        <UsersTable />
      </div>
    </div>
  );
};
