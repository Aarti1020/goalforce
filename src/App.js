import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import { BrowserRouter as Router, Route, Routes, useNavigate } from 'react-router-dom';
import RegistrationForm from './components/RegistrationForm';
import LoginForm from './components/LoginForm';
import AboutUs from './components/AboutUs';
import PlanCards from './components/PlanCards';
// import DreamPlans from './components/DreamsPlan';
// import PlanBrowser from './components/PlanBrowse';
import UserDashboard from './components/UserDashboard';
import Profile from './components/Profile';
import AdminPanel from './components/Admin/AdminPanel';
import AdminLoginForm from './components/Admin/AdminLoginForm';
import { auth } from './components/firebase';
import LevelIncome from './components/Admin/setting/LevelIncome';
import Joining from './components/Admin/setting/Joining';
import AddPlan from './components/Admin/setting/AddPlan';
import ViewMember from './components/Admin/member/ViewMember';
import PendingRequest from './components/Admin/member/PendingRequest';
import UserLevelIncome from './components/UserLevelIncome';
import UserWithdrawal from './components/UserWithdrawal';
import ViewMemberDetails from './components/Admin/ViewMemberDetails';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsAndConditions from './components/TermsAndConditions';
import RefundPolicy from './components/RefundPolicy';
import PendingWithdrawal from './components/Admin/member/PendingWithdrawal';

function App() {
  const [user, setUser] = useState(null);
  const [userData, setUserData]=useState();
  const navigate = useNavigate();  // Get the navigate function

  // Check if the user is logged in on component mount
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((authUser) => {
      if (authUser) {
        setUser(authUser);
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe(); // Cleanup the listener when the component unmounts
  }, []);

  // Handle logout and navigate to the home page
  const handleLogout = () => {
    auth.signOut();
    setUser(null);  // Ensure the user state is cleared
    navigate('/');  // Redirect to home page
  };

  return (
    <div className="min-h-screen">
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginForm setUser={setUser} />} />
        <Route path="/admin-login" element={<AdminLoginForm  />} />
        {/* <Route path="/admin-login" element={<AdminLoginForm />} /> */}
        <Route path="/admin-dashboard" element={<AdminPanel />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/plan" element={<PlanCards/>} />
        <Route path="/userdashboard" element={<UserDashboard user={user} />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/setting-income" element={<LevelIncome/>} />
        <Route path="/joining" element={<Joining/>} />
        <Route path="/members" element={<ViewMember/>} />
        <Route path="/pending-request" element={<PendingRequest/>} />
        <Route path="/user-withdrawal" element={<UserWithdrawal user={user}/>} />
        <Route path="/level-bonus" element={<UserLevelIncome user={user} />} />
        <Route path="/viewmember-details" element={<ViewMemberDetails />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy/>} />
        <Route path="/terms-condition" element={<TermsAndConditions/>} />
        <Route path="/refund-policy" element={<RefundPolicy/>} />
        <Route path="/withdrawal" element={<PendingWithdrawal/>}/>
        <Route path="/add-plan-details" element={<AddPlan/>} />
      
      </Routes>
    </div>
  );
}

function AppWithRouter() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default AppWithRouter;
