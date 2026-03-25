import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./Navbar";
import AdminNavbar from "./AdminNavbar";
import Footer from "./Footer";

import Home from "./Home";
import PostPages from "./PostPages";
import Login from "./Login";
import Signup from "./Signup";

import Developers from "./Developers";
import DeveloperProfile from "./DeveloperProfile";

import Sessions from "./Sessions";
import BookSession from "./BookSession";
import SessionPage from "./SessionPage";
import SessionDetails from "./SessionDetails";

import ChatPage from "./ChatPage";
import FaQ from "./Faq";

/* PROFILE DASHBOARD */
import ProfileLayout from "./ProfileLayout";
import UserProfile from "./UserProfile";
import EditProfile from "./EditProfile";
import UpcomingSession from "./UpcomingSession";
import SessionHistory from "./SessionHistory";
import Wallet from "./Wallet";
import PasswordSecurity from "./PasswordSecurity";
import ChartUser from "./ChartUser";
import UserChart from "./UserChart";
import AdminUsers from "./AdminUsers";

/* ADMIN */
import AdminLogin from "./AdminLogin";
import AdminWelcome from "./AdminWelcome";
import AdminDashboard from "./AdminDashboard";
import AdminHome from "./AdminHome";
import AdminDevelopers from "./AdminDevelopers";
import AdminAddDeveloper from "./AdminAddDevelopers";
import AdminSessions from "./AdminSession";

import AdminDeveloperApplications from "./AdminDeveloperApplications";

import { useEffect } from "react";
import About from "./About";

/* ✅ MAIN APP WRAPPER */
function MainApp() {
  const admin = JSON.parse(localStorage.getItem("admin"));
  const location = useLocation();

  // ✅ Check if current page is admin
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {/* ✅ FIXED NAVBAR SWITCH */}
      {isAdminPage ? <AdminNavbar /> : <Navbar />}

      <Routes>

        {/* MAIN PAGES */}
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<PostPages />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/password-security" element={<PasswordSecurity />} />
        <Route path="/aboutee" element={<About />} />

        {/* ADMIN AUTH */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/welcome" element={<AdminWelcome />} />

        {/* ADMIN DASHBOARD */}
        <Route path="/admin" element={<AdminDashboard />}>
          <Route index element={<Navigate to="dashboard" />} />
          <Route path="dashboard" element={<AdminHome />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="/admin/developers/add" element={<AdminAddDeveloper />} />
          <Route path="developers" element={<AdminDevelopers />} />
          <Route path="/admin/developer-applications" element={<AdminDeveloperApplications />} />
          <Route path="sessions" element={<AdminSessions />} />
        </Route>

        {/* DEVELOPERS */}
        <Route path="/developers" element={<Developers />} />
        <Route path="/developers/:id" element={<DeveloperProfile />} />
        <Route path="/chat/:id" element={<ChatPage />} />

        {/* SESSIONS */}
        <Route path="/sessions" element={<Sessions />} />
        <Route path="/book-session/:developerId" element={<BookSession />} />
        <Route path="/profile/session/:id" element={<SessionDetails />} />

        {/* FAQ */}
        <Route path="/about" element={<FaQ />} />

        {/* PROFILE DASHBOARD */}
        <Route path="/profile" element={<ProfileLayout />}>
          <Route index element={<UserProfile />} />
          <Route path="profilee" element={<UserProfile />} />
          <Route path="edit" element={<EditProfile />} />
          <Route path="upcoming" element={<UpcomingSession />} />
          <Route path="history" element={<SessionHistory />} />
          <Route path="chats" element={<UserChart />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="security" element={<PasswordSecurity />} />
          <Route path="session/:id" element={<SessionDetails />} />
          
        </Route>

      </Routes>
    </>
  );
}

/* ✅ ROOT APP */
export default function App() {
  return (
    <Router>
      <MainApp />
    </Router>
  );
}