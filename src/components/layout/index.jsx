import { Outlet } from "react-router-dom";
import Header from "../header";
function Layout() {
  return (
    <div>
      <Header />
      <Outlet />
      {/* //automaically renders child route elemtns */}
    </div>
  );
}
export default Layout;
