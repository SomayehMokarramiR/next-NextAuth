import { getSession } from "next-auth/react";
import React from "react";

function Dashboard({ user }) {
  return <h1>Welcome to Dashboard,{user.email}</h1>;
}

export async function getServerSideProps({ req }) {
  const session = await getSession({ req }); // null -> Jwt Payload

  if (!session) {
    return {
      redirect: {
        destination: "/signin",
      },
    };
  } else {
    return {
      props: { user: session.user },
    };
  }
}

export default Dashboard;
