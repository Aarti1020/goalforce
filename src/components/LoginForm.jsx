import { BsFillShieldLockFill, BsTelephoneFill } from "react-icons/bs";
import { CgSpinner } from "react-icons/cg";
import OtpInput from "otp-input-react";
import { useState, useEffect } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { auth, db } from "./firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { toast, Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { ref, set } from 'firebase/database'; // Firebase Realtime Database methods
import { database } from './firebase'; // Correct import of 'database'
import Navbar from "./Navbar";

const LoginForm = ({ setUser }) => {

  const [otp, setOtp] = useState("");
  const [ph, setPh] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [u, setU] = useState(null);
  const [isChecked, setIsChecked] = useState(false); // For Terms and Conditions checkbox

  const navigate = useNavigate(); // Initialize navigate

  useEffect(() => {
    return () => {
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
    };
  }, []);

  const onSignup = () => {
    setLoading(true);
  
    // Validate phone number before proceeding
    if (ph.length !== 12) {
      setLoading(false);
      toast.error("Invalid phone number");
      return;
    }
  
    // Check if recaptchaVerifier exists
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
          callback: () => {
            // Empty callback to prevent automatic triggering
          },
        }
      );
    }
  
    const appVerifier = window.recaptchaVerifier;
    const formatPh = "+" + ph;
  
    signInWithPhoneNumber(auth, formatPh, appVerifier)
      .then((confirmationResult) => {
        window.confirmationResult = confirmationResult;
        setLoading(false);
        setShowOTP(true);
        toast.success("OTP sent successfully!");
      })
      .catch((error) => {
        console.error("Error sending OTP:", error);
        setLoading(false);
        toast.error("Failed to send OTP");
        
        // Reset recaptcha on error
        if (window.recaptchaVerifier) {
          window.recaptchaVerifier.clear();
          window.recaptchaVerifier = null;
        }
      });
  };


  const onOTPVerify = () => {
    setLoading(true);
    window.confirmationResult
      .confirm(otp)
      .then((res) => {
        const user = res.user;
        setUser(user); // Set the logged-in user
        setLoading(false);
        toast.success("Login successful!");
  
        // Define the criteria for an admin (e.g., based on phone number)
        const isAdmin = user.phoneNumber.startsWith("+919960827288"); // Example: admin if phone starts with +91
  
        // Save the user details to Firebase Realtime Database
        const userRef = ref(db, 'users/' + user.uid);
        set(userRef, {
          phoneNumber: user.phoneNumber,
          uid: user.uid,
          isAdmin: isAdmin, // Store the admin status
          name: name, // Store the name in the database
          walletBalance: 0, // Initialize wallet balance to 0 for new users
          // refercode: 0, // Initialize wallet balance to 0 for new users
        })
          .then(() => {
            console.log("User data stored in Firebase successfully");
          })
          .catch((error) => {
            console.error("Error saving user data:", error);
          });
  
        // Optionally store the user in localStorage
        localStorage.setItem("user", JSON.stringify(user));
  
        // Navigate based on admin status
        if (isAdmin) {
          navigate("/admin-dashboard");
        } else {
          navigate("/userdashboard");
        }
      })
      .catch((err) => {
        setLoading(false);
        toast.error("Failed to verify OTP");
      });
  };
  
  return (
    <>
     <section className="flex items-center justify-center h-screen">
      <div className="bg-[#5CD2C6] p-5">
        <Toaster toastOptions={{ duration: 4000 }} />
        <div id="recaptcha-container"></div>
        {u ? (
          <h2 className="text-center font-medium text-2xl">
            &#x1F44D; Login Success
          </h2>
        ) : (
          <div className="w-80 flex flex-col gap-4 rounded-lg p-4">
            {showOTP ? (
              <>
                <div className="bg-white text-emerald-500 w-fit mx-auto p-4 rounded-full">
                  <BsFillShieldLockFill size={30} />
                </div>
                <label
                  htmlFor="otp"
                  className="font-bold text-xl text-white text-center"
                >
                  Enter your OTP
                </label>
                <OtpInput
                  value={otp}
                  onChange={setOtp}
                  OTPLength={6}
                  otpType="number"
                  disabled={false}
                  autoFocus
                  className="opt-container"
                />
                <button
                  onClick={onOTPVerify}
                  className="bg-emerald-600 w-full flex gap-1 items-center justify-center py-2.5 text-white rounded"
                >
                  {loading && (
                    <CgSpinner size={20} className="mt-1 animate-spin" />
                  )}
                  <span>Verify OTP</span>
                </button>
              </>
            ) : (
              <>
                <div className="bg-white text-blue-500 w-fit mx-auto p-4 rounded-full">
                  <BsTelephoneFill size={30} />
                </div>
                <label
                  htmlFor=""
                  className="font-bold text-xl text-white text-center"
                >
                  Verify your phone number
                </label>
                <div className="mt-4">
                  <label htmlFor="name" className="text-white font-bold text-lg">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full p-[7px] mt-2 rounded-md"
                  />
                </div>
                <label htmlFor="name" className="text-white font-bold text-lg">
                  Mobile Number
                </label>
                <PhoneInput country={"in"} value={ph} onChange={setPh} />
                
                {/* Terms and Conditions Checkbox */}
                <div className="flex items-center gap-2 mt-4">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={isChecked}
                    onChange={() => setIsChecked(!isChecked)}
                  />
                  <label htmlFor="terms" className="text-white text-sm">
                    I agree to the{' '}
                    <a
                      href="/terms-condition" // Replace with the actual link
                      target="_blank"
                      className="text-blue-400 underline"
                    >
                      Terms and Conditions
                    </a>
                  </label>
                </div>

                {/* Signup Button, enabled only if checkbox is checked */}
                <button
                  onClick={onSignup}
                  disabled={!isChecked} // Disable if not checked
                  className={`bg-blue-600 w-full flex gap-1 items-center justify-center py-2.5 text-white rounded ${!isChecked && 'opacity-50 cursor-not-allowed'}`}
                >
                  {loading && (
                    <CgSpinner size={20} className="mt-1 animate-spin" />
                  )}
                  <span>Send code via SMS</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
    </>
  );
};

export default LoginForm;
