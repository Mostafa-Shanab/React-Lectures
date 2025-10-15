import { useContext } from "react";

import UserContext from "@/context/user/UserContext";

function Home() {
  const { isLoggedIn, setIsLoggedIn } = useContext(UserContext);
  console.log("🚀 ~ Home ~ isLoggedIn:", isLoggedIn);
  return <div>Home</div>;
}

export default Home;
