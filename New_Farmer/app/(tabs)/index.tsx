// import React from "react";
// import { Redirect } from "expo-router";

// const Home = () => {
//   return(
//     <Redirect href="/(tabs)/Login"></Redirect>
//   )
// }
// export default Home;

import React from "react";
import { Redirect } from "expo-router";
import Login from "./Login";

const Home = () => {
  return (
    <Redirect href="/(tabs)/Opening"></Redirect> // Redirect to opening screen first
  );
};

export default Home;
