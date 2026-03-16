import { BsFillShieldLockFill, BsTelephoneFill } from "react-icons/bs";
import { CgSpinner } from "react-icons/cg";
import OtpInput from "otp-input-react";
import { useState, useEffect } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { auth, db, ref, set } from "../firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { toast, Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AdminLoginForm = () => {
  const [otp, setOtp] = useState("");
  const [ph, setPh] = useState("");
  const [loading, setLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Initialize recaptcha only once when component mounts
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth,
        "recaptcha-container",
        {
          size: "invisible",
          callback: () => {
            // Remove the callback to prevent automatic triggering
          },
        }
      );
    }

    // Cleanup recaptcha on component unmount
    return () => {
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
    };
  }, []);
  const onSignup = () => {
    // Validate phone number first
    if (ph.length !== 12) {
      toast.error("Invalid phone number");
      return;
    }

    setLoading(true);

    const formatPh = "+" + ph;
    
    // Get the recaptcha verifier
    const appVerifier = window.recaptchaVerifier;
    
    // Proceed with phone number verification
    signInWithPhoneNumber(auth, formatPh, appVerifier)
      .then((confirmationResult) => {
        window.confirmationResult = confirmationResult;
        setShowOTP(true);
        toast.success("OTP sent successfully!");
      })
      .catch((error) => {
        console.error("Error sending OTP:", error);
        toast.error("Failed to send OTP");
        
        // Reset recaptcha on error
        if (window.recaptchaVerifier) {
          window.recaptchaVerifier.clear();
          window.recaptchaVerifier = new RecaptchaVerifier(auth,
            "recaptcha-container",
            {
              size: "invisible",
              callback: () => {},
            }
          );
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };

 const onOTPVerify = () => {
  setLoading(true);
  window.confirmationResult
    .confirm(otp)
    .then((res) => {
      const user = res.user;
      toast.success("Admin Login successful!");

      // Check if the user is an admin based on phone number or another criterion
      const isAdmin = user.phoneNumber.startsWith("+919960827288"); // Example admin check based on phone number

      // Optionally, save the user to Firebase Realtime Database
      const userRef = ref(db, 'users/' + user.uid); // Reference to the user's data
      set(userRef, {
        phoneNumber: user.phoneNumber,
        uid: user.uid,
        isAdmin: isAdmin,  // Store admin status
      }).then(() => {
        console.log("User data stored in Realtime Database successfully");
      }).catch((error) => {
        console.error("Error saving user data:", error);
      });

      // Optionally store the user object in localStorage
      localStorage.setItem("user", JSON.stringify(user));

      // Redirect to the appropriate dashboard based on admin status
      if (isAdmin) {
        navigate("/admin-dashboard");  // Navigate to the admin dashboard
      } else {
        navigate("/user-dashboard");  // Navigate to the user dashboard (or another page)
      }
    })
    .catch((err) => {
      setLoading(false);
      toast.error("Failed to verify OTP");
    });
};

  
// const onOTPVerify = () => {
//     setLoading(true);
//     window.confirmationResult
//       .confirm(otp)
//       .then((res) => {
//         const user = res.user;
//         setUser(user);  // Set user in parent component
//         setLoading(false);
//         toast.success("Login successful!");

//         // Check if the user is an admin (e.g., based on their phone number)
//         const isAdmin = user.phoneNumber.startsWith("+917774801188"); // Example criteria: admin if phone number starts with +91

//         // Save user details to Firebase Realtime Database
//         const userRef = ref(db, 'users/' + user.uid); // Reference to the user's data
//         set(userRef, {
//           phoneNumber: user.phoneNumber,
//           uid: user.uid,
//           isAdmin: isAdmin,  // Store the admin status
//         }).then(() => {
//           console.log("User data stored in Realtime Database successfully");
//         }).catch((error) => {
//           console.error("Error saving user data:", error);
//         });

//         // Optionally store the user object in localStorage (if needed)
//         localStorage.setItem("user", JSON.stringify(user));

//         // Redirect based on admin status
//         if (isAdmin) {
//           navigate("/admin-dashboard");  // Redirect to admin dashboard
//         } else {
//           navigate("/userdashboard");  // Redirect to user dashboard
//         }
//       })
//       .catch((err) => {
//         setLoading(false);
//         toast.error("Failed to verify OTP");
//       });
// };

  return (
    <section className="flex items-center justify-center h-screen">
      <div className="bg-[#5CD2C6] p-5 ">
        <Toaster toastOptions={{ duration: 4000 }} />
        <div id="recaptcha-container"></div>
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
                className="opt-container "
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
              <PhoneInput country={"in"} value={ph} onChange={setPh} />
              <button
                onClick={onSignup}
                className="bg-blue-600 w-full flex gap-1 items-center justify-center py-2.5 text-white rounded"
              >
                {loading && (
                  <CgSpinner size={20} className="mt-1 animate-spin" />
                )}
                <span>Send code via SMS</span>
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminLoginForm;
