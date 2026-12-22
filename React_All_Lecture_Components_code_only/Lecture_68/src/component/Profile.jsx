/* eslint-disable react-refresh/only-export-components */
// import React from "react";
import withAuth from "../../utils/withAuth";

function Profile({ name, role }) {
  return (
    <div>
      Profile page
      <p>Name : {name}</p>
      <p>role : {role}</p>
    </div>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const AuthProfile = withAuth(Profile);