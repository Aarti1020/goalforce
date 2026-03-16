import React, { useState, useEffect } from 'react'; 
import { db } from './firebase'; // Assuming you've already initialized Firebase
import { ref, get ,set} from 'firebase/database'; // Correct imports for Realtime Database
import { toast } from 'react-toastify';
import Sidebar from '../components/Sidebar';

const UserWithdrawal = ({user}) => {
  const [formData, setFormData] = useState({
    amount: '',
    accountNumber: '',
    phonePayNumber: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [walletBalance, setWalletBalance] = useState(null); // State to store wallet balance
  const [userUid, setUserUid] = useState(""); // Example user UID, replace with actual UID if available
 const [withdrawalHistory, setWithdrawalHistory] = useState([]);
  // Fetch wallet balance on component mount or UID change
  useEffect(() => {
    const fetchWalletBalance = async () => {
      try {
        const walletRef = ref(db, `adminRequests/${user.uid}`);
        const snapshot = await get(walletRef);
        if (snapshot.exists()) {
          const userData = snapshot.val();
          setWalletBalance(userData.walletBalance); // Set wallet balance from the data
        } else {
          toast.error('User not found!');
        }
      } catch (error) {
        console.error('Error fetching wallet balance:', error);
        toast.error('Failed to fetch wallet balance');
      }
    };

    if (user) {
      fetchWalletBalance();
    }
  }, [user]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    }
    if (!formData.accountNumber && !formData.phonePayNumber) {
      newErrors.payment = 'Either Account Number or PhonePe Number is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // const handleSubmit = async (e,uid) => {
  //   e.preventDefault();
  //   if (!validateForm()) return;

  //   setLoading(true);
  //   try {
  //     const requestId = `withdrawal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`; // Generate request ID
  //     const withdrawalRef = ref(db, `adminRequests/${user.uid}/${requestId}`); // Get a reference to the location in the Realtime Database

  //     // Setting the data in the Realtime Database
  //     await set(withdrawalRef, {
  //       amount: Number(formData.amount),
  //       // accountNumber: formData.accountNumber || null,
  //       phonePayNumber: formData.phonePayNumber || null,
  //       withdrawalDate: new Date().toISOString(), // Saving date as a string for Realtime DB
  //       status: 'pending',
  //       type: 'withdrawal',
  //       requestId
  //     });

  //     // Show success alert
  //     alert('Withdrawal request submitted successfully!');
  //     toast.success('Withdrawal request submitted successfully!');

  //     setFormData({ amount: '', phonePayNumber: '' });
  //   } catch (error) {
  //     console.error('Submission error:', error);
  //     // Show error alert
  //     alert('Error submitting withdrawal request');
  //     toast.error('Error submitting withdrawal request');
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      const requestId = `withdrawal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Create the withdrawal request in adminRequests
      const withdrawalRef = ref(db, `adminRequests/${user.uid}/${requestId}`);
      
      const withdrawalData = {
        amount: Number(formData.amount),
        phonePayNumber: formData.phonePayNumber || null,
        withdrawalDate: new Date().toISOString(),
        status: 'pending',
        type: 'withdrawal',
        requestId,
        uid: user.uid  // Store the user ID with the request
      };
      
      // Setting the data in the Realtime Database
      await set(withdrawalRef, withdrawalData);
      
      // Show success alert
      alert('Withdrawal request submitted successfully!');
      toast.success('Withdrawal request submitted successfully!');
      setFormData({ amount: '', phonePayNumber: '' });
    } catch (error) {
      console.error('Submission error:', error);
      alert('Error submitting withdrawal request');
      toast.error('Error submitting withdrawal request');
    } finally {
      setLoading(false);
    }
};

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userRef = ref(db, `adminRequests/${user.uid}`);
        const snapshot = await get(userRef);
        
        if (snapshot.exists()) {
          const userData = snapshot.val();
          setWalletBalance(userData.walletBalance);
          
          // Process withdrawal history
          const withdrawals = [];
          Object.entries(userData).forEach(([key, value]) => {
            if (key.startsWith('withdrawal_') && value.status === 'approved') {
              withdrawals.push({
                ...value,
                date: new Date(value.withdrawalDate).toLocaleDateString(),
                time: new Date(value.withdrawalDate).toLocaleTimeString()
              });
            }
          });
          
          setWithdrawalHistory(withdrawals);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Failed to fetch data');
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);
  return (
    <div className='flex'>
    <Sidebar />
  <div className='w-full'>

   <div className="max-w-md mx-auto p-6 bg-gradient-to-br from-blue-400 to-purple-600 shadow-lg rounded-lg mt-40 sm:max-w-xs md:max-w-sm lg:max-w-md xl:max-w-lg">
  <h2 className="text-xl font-semibold text-center mb-4 text-white">Withdrawal Request</h2>

  {/* Display wallet balance */}
  {walletBalance !== null && (
    <div className="mb-4">
      <p className="text-sm font-medium  text-white">Your Wallet Balance: ₹ {walletBalance}</p>
    </div>
  )}

  <form onSubmit={handleSubmit} className="space-y-4">
    <div>
      <label htmlFor="amount" className="block text-sm font-medium text-white">Amount</label>
      <input
        type="number"
        id="amount"
        name="amount"
        value={formData.amount}
        onChange={handleChange}
        className="w-full px-4 py-2 mt-2 border rounded-md"
        placeholder="Enter withdrawal amount"
      />
      {errors.amount && <p className="text-red-500 text-sm">{errors.amount}</p>}
    </div>

    <div>
      <label htmlFor="phonePayNumber" className="block text-sm font-medium text-white">PhonePe Number</label>
      <input
        type="text"
        id="phonePayNumber"
        name="phonePayNumber"
        value={formData.phonePayNumber}
        onChange={handleChange}
        className="w-full px-4 py-2 mt-2 border rounded-md"
        placeholder="Enter your PhonePe/Gpay/Paytm Number"
      />
      {errors.payment && <p className="text-red-500 text-sm">{errors.payment}</p>}
    </div>

    <div className="flex justify-center">
      <button
        type="submit"
        disabled={loading}
        className="px-6 py-2 bg-purple-800 text-white rounded-md hover:bg-purple-900 disabled:bg-gray-400"
      >
        {loading ? "Submitting..." : "Submit Withdrawal Request"}
      </button>
    </div>
  </form>
 
</div>
 <div>
  <h2 className="text-xl font-semibold text-center mb-1 text-gray-800 mt-5">Approved Withdrawals</h2>
  
  {withdrawalHistory.length > 0 ? (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">UTR Number</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Remarks</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {withdrawalHistory.map((withdrawal) => (
              <tr key={withdrawal.requestId}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {withdrawal.date}<br/>
                  <span className="text-gray-500">{withdrawal.time}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ₹{withdrawal.amount}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {withdrawal.utrNumber}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {withdrawal.remarks}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  ) : (
    <div className="text-center text-gray-500 mt-5">
      No approved requests
    </div>
  )}
</div>
</div>
</div>
  );
};

export default UserWithdrawal;
// import React, { useState, useEffect } from 'react';
// import { db } from './firebase';
// import { ref, get } from 'firebase/database';
// import { toast } from 'react-toastify';

// const UserWithdrawal = ({ user }) => {
//   const [formData, setFormData] = useState({
//     amount: '',
//     accountNumber: '',
//     phonePayNumber: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [walletBalance, setWalletBalance] = useState(null);
//   const [withdrawalHistory, setWithdrawalHistory] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const userRef = ref(db, `adminRequests/${user.uid}`);
//         const snapshot = await get(userRef);
        
//         if (snapshot.exists()) {
//           const userData = snapshot.val();
//           setWalletBalance(userData.walletBalance);
          
//           // Process withdrawal history
//           const withdrawals = [];
//           Object.entries(userData).forEach(([key, value]) => {
//             if (key.startsWith('withdrawal_') && value.status === 'approved') {
//               withdrawals.push({
//                 ...value,
//                 date: new Date(value.withdrawalDate).toLocaleDateString(),
//                 time: new Date(value.withdrawalDate).toLocaleTimeString()
//               });
//             }
//           });
          
//           setWithdrawalHistory(withdrawals);
//         }
//       } catch (error) {
//         console.error('Error fetching data:', error);
//         toast.error('Failed to fetch data');
//       }
//     };

//     if (user) {
//       fetchData();
//     }
//   }, [user]);

//   // ... existing form handling code ...

//   return (
//     <div className="max-w-4xl mx-auto p-6 space-y-8">
//       {/* Existing withdrawal form */}
//       <div className="bg-gradient-to-br from-blue-400 to-purple-600 shadow-lg rounded-lg p-6">
//         <h2 className="text-xl font-semibold text-center mb-4 text-white">Withdrawal Request</h2>
        
//         {walletBalance !== null && (
//           <div className="mb-4">
//             <p className="text-sm font-medium text-white">Your Wallet Balance: ₹{walletBalance}</p>
//           </div>
//         )}

//         {/* ... existing form JSX ... */}
//       </div>

//       {/* Withdrawal History Section */}
//       {withdrawalHistory.length > 0 && (
//         <div className="bg-white shadow-lg rounded-lg p-6">
//           <h2 className="text-xl font-semibold text-center mb-4 text-gray-800">Approved Withdrawals</h2>
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">UTR Number</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Remarks</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {withdrawalHistory.map((withdrawal) => (
//                   <tr key={withdrawal.requestId}>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                       {withdrawal.date}<br/>
//                       <span className="text-gray-500">{withdrawal.time}</span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                       ₹{withdrawal.amount}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                       {withdrawal.utrNumber}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                       {withdrawal.remarks}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserWithdrawal;