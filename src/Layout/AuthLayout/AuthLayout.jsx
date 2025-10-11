import TheHeaderAuth from "../../components/TheHeaderAuth/TheHeaderAuth";
import TheFooter from "../../components/TheFooter/TheFooter";

import { Outlet } from "react-router";

function AuthLayout() {
  return (
    <div className="auth-layout">
      <TheHeaderAuth />
      <main>
        <Outlet />
      </main>
      <TheFooter />
    </div>
  );
}
export default AuthLayout;
