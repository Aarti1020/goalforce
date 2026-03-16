import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { ref, get, getDatabase,set,onValue} from "firebase/database"; // Import Firebase methods
import { app, database, db } from './firebase'; // Correct import of 'database'
import { Share2 } from 'lucide-react';

const DashboardCard = ({ title, name, uid, plan, validUpto, price, status, phoneNumber }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [referCode, setReferCode] = useState(null);
  const [isActivated, setIsActivated] = useState(false);
  const [walletBalance, setWalletBalance] = useState(null); // State for wallet balance
  const [earnings, setEarnings] = useState(null); // State for earnings

  // Fetch the referral code from localStorage or the database
  // const fetchReferCode = () => {
  //   const storedReferCode = localStorage.getItem(`referCode-${uid}-${plan}`);
    
  //   if (storedReferCode) {
  //     setReferCode(storedReferCode);
  //   } else if (uid) {
  //     const storedReferCodeRef = ref(db, `users/${uid}/referralCodes/${plan}`);
  //     get(storedReferCodeRef)
  //       .then((snapshot) => {
  //         if (snapshot.exists()) {
  //           const codeFromDb = snapshot.val();
  //           setReferCode(codeFromDb);
  //           localStorage.setItem(`referCode-${uid}-${plan}`, codeFromDb); 
  //         } else {
  //           const planPrefix = `${plan}`;
  //           const randomString = Math.random().toString(36).substring(2, 6).toUpperCase();
  //           const newReferCode = `${planPrefix}${randomString}`;
  //           storeReferCodeInDatabase(uid, plan, newReferCode);
  //           setReferCode(newReferCode);
  //           localStorage.setItem(`referCode-${uid}-${plan}`, newReferCode);
  //         }
  //       })
  //       .catch((error) => {
  //         console.error('Error fetching referral code:', error);
  //         setReferCode(null);  
  //       });
  //   }
  // };

  // // Store the referral code in the database
  // const storeReferCodeInDatabase = (uid, plan, referCode) => {
  //   const referCodeRef = ref(db, `UserReferCode/${uid}/referralCodes/${plan}`);
  //   set(referCodeRef, referCode)
  //     .then(() => {
  //       console.log(`Referral code stored for ${plan} plan: ${referCode}`);
  //     })
  //     .catch((error) => {
  //       console.error('Error storing referral code:', error);
  //     });
  // };
  const fetchReferCode = () => {
  const storedReferCode = localStorage.getItem(`referCode-${uid}-${plan}`);
  const mobileNumber = getMobileNumberFromDatabase(uid); // Hypothetical function to get mobile number

  if (storedReferCode) {
    setReferCode(storedReferCode);
  } else if (uid && mobileNumber) {
    // Check if referral code already exists for the mobile number (or uid)
    const storedReferCodeRef = ref(db, `UserReferCode/${uid}/referralCodes/${plan}`);
    get(storedReferCodeRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          // Referral code already exists for the uid, use it
          const codeFromDb = snapshot.val();
          setReferCode(codeFromDb);
          localStorage.setItem(`referCode-${uid}-${plan}`, codeFromDb);
        } else {
          // Referral code does not exist for this uid (and mobile number)
          // Generate a new referral code for the new mobile number (uid)
          const planPrefix = `${plan}`;
          const randomString = Math.random().toString(36).substring(2, 6).toUpperCase();
          const newReferCode = `${planPrefix}${randomString}`;

          // Store the new referral code in the database and localStorage
          storeReferCodeInDatabase(uid, plan, newReferCode);
          setReferCode(newReferCode);
          localStorage.setItem(`referCode-${uid}-${plan}`, newReferCode);
        }
      })
      .catch((error) => {
        console.error('Error fetching referral code:', error);
        setReferCode(null);
      });
  }
};

// Hypothetical function to retrieve the mobile number from the database for a given uid
const getMobileNumberFromDatabase = (uid) => {
  const userRef = ref(db, `users/${uid}/mobileNumber`);
  // This assumes you have a `mobileNumber` stored for each user in your database
  return get(userRef).then((snapshot) => snapshot.exists() ? snapshot.val() : null);
};

// Store the referral code in the database
const storeReferCodeInDatabase = (uid, plan, referCode) => {
  const referCodeRef = ref(db, `UserReferCode/${uid}/referralCodes/${plan}`);
  set(referCodeRef, referCode)
    .then(() => {
      console.log(`Referral code stored for ${plan} plan: ${referCode}`);
    })
    .catch((error) => {
      console.error('Error storing referral code:', error);
    });
};


  // Open and close modal functions
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Handle sending request for wallet balance (already in your code)
  const handleRequestBalance = (plan) => {
    if (!uid) {
      console.error('User UID is undefined or missing');
      return;
    }

    const requestRef = ref(db, `users/${uid}/requests/${plan}`);
    const requestData = {
      uid: uid,
      phoneNumber: phoneNumber,
      name: name || 'Anonymous',
      requestType: 'wallet_balance',
      plan: plan,
      timestamp: Date.now(),
      status: 'pending',
    };

    set(requestRef, requestData)
      .then(() => {
        const adminRequestRef = ref(db, `adminRequests/${uid}`);
        set(adminRequestRef, requestData);

        alert(`Request sent successfully for plan ${plan}`);
        console.log(`Request sent successfully for plan ${plan}`);
      })
      .catch((error) => {
        alert('Error sending request');
        console.error('Error sending request: ', error);
      });

    closeModal();
  };

  // Fetch both walletBalance and earnings from Firebase
  const fetchWalletBalance = () => {
    if (!uid) {
      console.error('User UID is undefined or missing');
      return;
    }

    const walletRef = ref(db, `adminRequests/${uid}/walletBalance`);
    const earningsRef = ref(db, `adminRequests/${uid}/earnings`);

    // Fetch both wallet balance and earnings in parallel
    Promise.all([
      get(walletRef),
      get(earningsRef),
    ])
      .then(([walletSnapshot, earningsSnapshot]) => {
      if (walletSnapshot.exists() && walletSnapshot.val() !== walletBalance) {
  setWalletBalance(walletSnapshot.val());
}
if (earningsSnapshot.exists() && earningsSnapshot.val() !== earnings) {
  setEarnings(earningsSnapshot.val());
}
      })
      .catch((error) => {
        console.error('Error fetching wallet balance and earnings:', error);
        setWalletBalance(0);
        setEarnings(0);
      });
  };

  // Effect to fetch the referral code, wallet balance, and earnings when component mounts
  useEffect(() => {
    if (uid && plan) {
      const activationRef = ref(db, `adminRequests/${uid}/usedrefercode/status`);
      onValue(activationRef, (snapshot) => {
        if (snapshot.exists()) {
          setIsActivated(snapshot.val() === "active");
        }
      });
    }
    fetchReferCode();
  }, [uid, plan]);

  useEffect(() => {
    if (isModalOpen) {
      fetchWalletBalance(); // Fetch both wallet balance and earnings when the modal opens
    }
  }, [isModalOpen]);

  return (
    <div>
      <div
        className="rounded-lg p-5 text-white w-full sm:w-auto"
        style={{
          backgroundImage: `url('/card.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
          <h2 className="text-2xl text-center sm:text-left">{title}</h2>
          <button
            className="ml-auto sm:mt-0"
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: title,
                  url: 'https://goalforce.in',
                }).catch((error) => console.error('Error sharing:', error));
              } else {
                console.log("Sharing is not supported on this browser.");
              }
            }}
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        <div className="sm:mt-3 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-white">
              <p>Name: {name}</p>
            </div>
            <p> {phoneNumber}</p>
            <div className="flex justify-between items-center">
              <p>Plan: {plan}</p>
              <p>Valid Upto {validUpto}</p>
            </div>

            <p>Refer Code: {referCode}</p>

            <div className="flex flex-col sm:flex-row justify-between gap-4 mt-1">
              {isActivated ? (
                <div
                  style={{ backgroundColor: '#1B7302' }}
                  className="text-white px-6 py-1 rounded text-center shadow-md hover:shadow-lg transition duration-300"
                >
                  Active
                </div>
              ) : (
                <button
                  style={{ backgroundColor: '#ED0800' }}
                  className="text-white px-6 py-1 rounded text-center shadow-md hover:shadow-lg transition duration-300"
                  onClick={() => status.onClick(plan)}
                >
                  Inactive
                </button>
              )}

              <button
                className="bg-purple-900 text-white px-6 py-1 rounded text-center shadow-md hover:shadow-lg transition duration-300 sm:mt-0"
                onClick={openModal}
              >
                Wallet Balance
              </button>
            </div>
          </div>
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg w-11/12 sm:w-1/3">
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">Wallet Balance</h3>
              <div className="mt-4">
                <p className="text-gray-900">
                  Your current total balance is: Rs {walletBalance}
                </p>
              </div>
              <button
                className="mt-4 bg-purple-800 text-white px-4 py-2 rounded m-5"
                onClick={() => handleRequestBalance(plan)}
              >
                Request Wallet Balance
              </button>
              <button
                className="mt-4 bg-red-500 text-white px-4 py-2 rounded m-1"
                onClick={closeModal}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};



// StatsCard Component
const StatsCard = ({ icon, title, value, bgColor, link }) => (
  <a
    href={link} // Adding link to make the card clickable
    className={`flex items-center p-6 rounded-lg ${bgColor} text-white`}
  >
    <div className="w-12 h-12 bg-black/20 rounded-lg flex items-center justify-center">
      {icon}
    </div>
    <div className="ml-3">
      <h3 className="text-sm font-medium mb-1">{title}</h3>
      <p className="text-xl font-bold">{value}</p>
    </div>
  </a>
);

// UserDashboard Component
const UserDashboard = ({ user, plan, uid }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false); // For controlling modal visibility
  const [referralCode, setReferralCode] = useState(""); // To store generated referral code
  const [selectedPlan, setSelectedPlan] = useState(null); // To store selected plan for generating referral code
  const [isActivated, setIsActivated] = useState(false);

  // // Example of stat cards
  // const statsCards = [
  //   {
  //     icon: "👥",
  //     title: "Sponsor ID",
  //     value: "ST7524560",
  //     bgColor: "bg-yellow-400",
  //     link: "/sponsor-id"
  //   },
  //   {
  //     icon: "📊",
  //     title: "Leadership Bonus",
  //     value: "0.00",
  //     bgColor: "bg-teal-600",
  //     link: "/leadership-bonus"
  //   },
  //   {
  //     icon: "✓",
  //     title: "Level Bonus",
  //     value: "0.00",
  //     bgColor: "bg-green-600",
  //     link: "/level-bonus"
  //   },
  //   {
  //     icon: "👥",
  //     title: "ROI Bonus",
  //     value: "0.00",
  //     bgColor: "bg-red-500",
  //     link: "/roi-bonus"
  //   }
  // ];

  // Store referral code in the database
  const storeReferralCode = (referralCode, plan) => {
    if (!user || !referralCode || !plan) {
      console.error("User UID, referral code, or plan is missing");
      return;
    }

    const referralCodeRef = ref(db, `adminRequests/${user.uid}/usedrefercode`);

    get(referralCodeRef)
      .then((snapshot) => {
        let usedCount = snapshot.exists() ? snapshot.val().usedCount : 0;

        // Check if the code has been used less than 10 times
        if (usedCount >= 10) {
          alert("Referral code has been used 10 times already. You cannot use it anymore.");
          return;
        }

        // If referral code has been used less than 10 times, increment the counter and store the referral code
        usedCount += 1;

        set(referralCodeRef, {
          Usedreferalcode: referralCode,
          plan: plan,
          usedCount: usedCount,  // Store the updated usage count
          timestamp: Date.now(),
          status: 'active'
        })
        .then(() => {
          console.log(`Referral code ${referralCode} for plan ${plan} used successfully. Count: ${usedCount}`);

          // Store the referred user in the referring user's record
          const referredUserRef = ref(db, `users/${user.uid}/referredUser`);
          set(referredUserRef, {
            referralCode: referralCode,
            referredUserUid: user.uid,
            referredAt: Date.now(),
          });
        })
        .catch((error) => {
          console.error("Error storing referral code: ", error);
        });
      })
      .catch((error) => {
        console.error("Error fetching current usage count: ", error);
      });
  };

  // const handleActivationPlan = () => {
  //   if (!user || !selectedPlan) {
  //     console.error("User UID or selected plan is missing");
  //     return;
  //   }

  //   const planAmount = parseInt(selectedPlan);
  //   const walletRef = ref(db, `adminRequests/${user.uid}/walletBalance`);

  //   get(walletRef)
  //     .then((snapshot) => {
  //       if (snapshot.exists()) {
  //         const walletBalance = snapshot.val();

  //         if (walletBalance >= planAmount) {
  //           // Update wallet balance
  //           const newBalance = walletBalance - planAmount;
  //           set(walletRef, newBalance);

  //           // Update plan status
  //           const planRef = ref(db, `users/${user.uid}/plans/${selectedPlan}`);
  //           const currentDate = new Date();
  //           const validUpto = new Date(currentDate.setFullYear(currentDate.getFullYear() + 1));

  //           set(planRef, {
  //             status: "active",
  //             validUpto: validUpto.toISOString().split('T')[0],
  //             activationDate: new Date().toISOString()
  //           });

  //           // Store referral code if provided
  //           if (referralCode) {
  //             storeReferralCode(referralCode, selectedPlan);
  //           }

  //           alert("Plan activated successfully!");
  //           setIsModalOpen(false);
  //         } else {
  //           alert("Insufficient balance");
  //         }
  //       } else {
  //         alert("Wallet balance not found.");
  //       }
  //     })
  //     .catch((error) => {
  //       alert("Error fetching wallet balance");
  //       console.error("Error:", error);
  //     });
  // };
   const handleActivationPlan = () => {
    if (!user || !selectedPlan) {
      console.error("User UID or selected plan is missing");
      return;
    }

    const planAmount = parseInt(selectedPlan);
    const walletRef = ref(db, `adminRequests/${user.uid}/walletBalance`);

    get(walletRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          const walletBalance = snapshot.val();

          if (walletBalance >= planAmount) {
            // Update wallet balance
            const newBalance = walletBalance - planAmount;
            set(walletRef, newBalance);

            // Update plan status
            const planRef = ref(db, `adminRequests/${user.uid}/plans/${selectedPlan}`);
            const currentDate = new Date();
            const validUpto = new Date(currentDate.setFullYear(currentDate.getFullYear() + 1));

            set(planRef, {
              status: "active",
              validUpto: validUpto.toISOString().split('T')[0],
              activationDate: new Date().toISOString()
            });

            // Store referral code if provided
            if (referralCode) {
              storeReferralCode(referralCode, selectedPlan);
            }

            alert("Plan activated successfully!");
            setIsModalOpen(false);
          } else {
            alert("Insufficient balance");
          }
        } else {
          alert("Wallet balance not found.");
        }
      })
      .catch((error) => {
        alert("Error fetching wallet balance");
        console.error("Error:", error);
      });
  };

  const handleStatusClick = (plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  useEffect(() => {
    if (user) {
      const userRef = ref(db, "users/" + user.uid);

      get(userRef)
        .then((snapshot) => {
          if (snapshot.exists()) {
            setUserData(snapshot.val());
            setLoading(false);
          } else {
            console.log("No user data found");
            setLoading(false);
          }
        })
        .catch((error) => {
          console.error("Error fetching user data: ", error);
          setLoading(false);
        });
    }
  }, [user]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!userData) {
    return <div>No user data found.</div>;
  }

  const getReferralCode = () => {
    switch (selectedPlan) {
      case "199":
        return "199xyzsx";
      case "999":
        return "999xyzsx";
      case "9999":
        return "9999xyzsx";
      default:
        return "";
    }
  };

  return (
   <div className="flex flex-col md:flex-row">
  <Sidebar />

  <div className="p-6 max-w-7xl mx-auto w-full mt-28">
    <h1 className="text-2xl font-semibold mb-6 text-gray-900 text-center ">
      Welcome to GoalForce Team Members
    </h1>

    {/* User Information Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
      <DashboardCard
        title="Bronze Membership"
        name={userData.name}
        phoneNumber={userData.phoneNumber}
        uid={userData?.uid}
        plan="199"
        validUpto="365 days"
        status={{ onClick: handleStatusClick }}
      />
      <DashboardCard
        title="Silver Membership"
        name={userData.name}
        phoneNumber={userData.phoneNumber}
        uid={userData.uid}
        plan="999"
        validUpto="365 days"
        status={{ onClick: handleStatusClick }}
      />
      <DashboardCard
        title="Gold Membership"
        name={userData.name}
        phoneNumber={userData.phoneNumber}
        uid={userData.uid}
        plan="9999"
        validUpto="365 days"
        status={{ onClick: handleStatusClick }}
      />
    </div>

    {/* Stats Cards */}
    {/*<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {statsCards.map((card, index) => (
        <StatsCard
          key={index}
          icon={card.icon}
          title={card.title}
          value={card.value}
          bgColor={card.bgColor}
          link={card.link}
        />
      ))}
    </div>*/}
  </div>

  {/* Referral Code Modal */}
  {isModalOpen && (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded-lg w-full sm:w-96">
        <h2 className="text-xl mb-4">Referral Code</h2>

        {/* Display Referral Code */}
        <div className='flex flex-wrap'>
          Default Referral Code: 
          <div className='border border-gray-200 ms-1 mb-2 p-1'>
            {getReferralCode()}
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">Enter Referral Code</label>
          <input
            type="text"
            value={referralCode}
            onChange={(e) => setReferralCode(e.target.value)}
            className="mt-2 p-2 w-full border border-gray-300 rounded"
            placeholder="Enter Refer Code"
          />
        </div>

        <div className="mt-4 flex justify-between">
          <button
            className="bg-purple-800 text-white px-4 py-1 rounded w-full sm:w-auto"
            onClick={handleActivationPlan}
          >
            Activate
          </button>
          <button
            className="bg-purple-800 text-white px-4 py-2 m-3 w-full sm:w-auto"
            onClick={() => setIsModalOpen(false)}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )}
</div>

  );
};

export default UserDashboard;

 



