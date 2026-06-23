import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

const Layout = () => (
  <div className="app-shell">
    <Navbar />
    <div className="main">
      <Sidebar />
      <main className="content">
        <Outlet />
      </main>
    </div>
    <Footer />
  </div>
);

export default Layout;
