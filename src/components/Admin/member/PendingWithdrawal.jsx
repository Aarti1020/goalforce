// import React, { useEffect, useState } from 'react';
// import { db } from '../../firebase'; // Assuming Firebase is initialized
// import { ref, get, update } from 'firebase/database'; // Correct imports for Realtime Database

// const PendingWithdrawal = ({user}) => {
//   const [pendingWithdrawals, setPendingWithdrawals] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [remarks, setRemarks] = useState('');
//   const [utrNumber, setUtrNumber] = useState('');

//   // Function to fetch user data by uid
//   const fetchUserDetails = async (uid) => {
//     const userRef = ref(db, `adminRequests/${uid}`);
//     const snapshot = await get(userRef);
//     return snapshot.exists() ? snapshot.val() : null;
//   };

//   // Function to fetch pending withdrawals
// const fetchPendingWithdrawals = async () => {
//   setLoading(true);
//   try {
//     const adminRequestsRef = ref(db, 'adminRequests');
//     const snapshot = await get(adminRequestsRef);

//     if (snapshot.exists()) {
//       const adminRequests = snapshot.val();

//       // Collecting all pending withdrawal requests from adminRequests
//       const pendingRequests = [];

//       // Iterate through each user's requests to find pending withdrawals
//       for (const uid in adminRequests) {
//         const userRequests = adminRequests[uid];

//         // Check if there are any withdrawal requests
//         for (const key in userRequests) {
//           if (key.startsWith('withdrawal_')) { // Identifying withdrawal request keys
//             const withdrawalRequest = userRequests[key];
//             if (withdrawalRequest.status === 'pending') {
//               const userDetails = await fetchUserDetails(uid); // Get user details by uid
//               pendingRequests.push({
//                 ...withdrawalRequest,
//                 userDetails, // Add user details to the withdrawal request
//                 requestedAmount: withdrawalRequest.amount,
//               });
//             }
//           }
//         }
//       }

//       setPendingWithdrawals(pendingRequests);
//     } else {
//       console.log('No data available');
//     }
//   } catch (error) {
//     console.error('Error fetching pending withdrawals:', error);
//   } finally {
//     setLoading(false);
//   }
// };


//  // Function to handle approval
// const handleApprove = (requestId, uid) => {
//   const requestRef = ref(db, `adminRequests/${uid}/${requestId}`);
//   update(requestRef, {
//     status: 'approved',
//     remarks,
//     utrNumber,
//   })
//     .then(() => {
//       // Update the user's withdrawal history in 'users/{uid}/withdrawals'
//       const userWithdrawalRef = ref(db, `users/${uid}/${requestId}`);
//       update(userWithdrawalRef, {
//         status: 'approved',
//         remarks,
//         utrNumber,
//       });

//       alert('Withdrawal approved successfully!');
//       fetchPendingWithdrawals(); // Refresh the list of pending withdrawals
//     })
//     .catch((error) => {
//       console.error('Error updating withdrawal status:', error);
//     });
// };

// const handleReject = (requestId, uid) => {
//   const requestRef = ref(db, `adminRequests/${uid}/${requestId}`);
//   update(requestRef, {
//     status: 'rejected',
//     remarks,
//     utrNumber,
//   })
//     .then(() => {
//       // Update the user's withdrawal history in 'users/{uid}/withdrawals'
//       const userWithdrawalRef = ref(db, `users/${uid}/withdrawals/${requestId}`);
//       update(userWithdrawalRef, {
//         status: 'rejected',
//         remarks,
//         utrNumber,
//       });

//       alert('Withdrawal rejected successfully!');
//       fetchPendingWithdrawals(); // Refresh the list of pending withdrawals
//     })
//     .catch((error) => {
//       console.error('Error updating withdrawal status:', error);
//     });
// };



//   // Fetch the pending withdrawals on component mount
//   useEffect(() => {
//     fetchPendingWithdrawals();
//   }, []);

//   return (
//     <div className="p-5 mt-40">
//       <div className="requests-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 mb-1 p-6">
//         <h2 className="text-xl font-semibold text-center mb-4">Pending Withdrawals</h2>

//         {loading ? (
//           <p>Loading...</p>
//         ) : (
//           <div>
//             {pendingWithdrawals.length === 0 ? (
//               <p>No pending withdrawals at the moment.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {pendingWithdrawals.map((withdrawal, index) => (
//                   <li key={index} className="p-4 border rounded-md">
//                     <div className="flex justify-between">
//                       <span><strong>Requested Amount:</strong> ₹{withdrawal.requestedAmount}</span>
//                       {/*<span><strong>Request ID:</strong> {withdrawal.requestId}</span>*/}
//                     </div>
//                     <div className="flex justify-between mt-2">
//                       {/*<span><strong>Plan:</strong> {withdrawal.plan}</span>*/}
//                       {/*<span><strong>Request Type:</strong> {withdrawal.requestType}</span>*/}
//                     </div>
//                     <div className="mt-4">
//                       <h3 className="text-lg font-semibold">User Details</h3>
//                       {withdrawal.userDetails ? (
//                         <div>
//                           <p><strong>Name:</strong> {withdrawal.userDetails.name}</p>
//                           <p><strong>Phone Number:</strong> {withdrawal.userDetails.phoneNumber}</p>
//                         </div>
//                       ) : (
//                         <p>No user details available.</p>
//                       )}
//                     </div>

//                     {/* Remarks and UTR number input fields */}
//                     <div className="mt-4">
//                       <label htmlFor="remarks" className="block text-sm font-medium text-gray-700">Remarks</label>
//                       <textarea
//                         id="remarks"
//                         value={remarks}
//                         onChange={(e) => setRemarks(e.target.value)}
//                         className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
//                         placeholder="Enter remarks"
//                       />
//                     </div>
//                     <div className="mt-4">
//                       <label htmlFor="utrNumber" className="block text-sm font-medium text-gray-700">UTR Number</label>
//                       <input
//                         type="text"
//                         id="utrNumber"
//                         value={utrNumber}
//                         onChange={(e) => setUtrNumber(e.target.value)}
//                         className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
//                         placeholder="Enter UTR number"
//                       />
//                     </div>

//                     {/* Action buttons */}
//                     <div className="mt-4 flex justify-between">
//                      <button
//   onClick={() => handleApprove(withdrawal.requestId, withdrawal.uid)}
//   className="px-4 py-2 bg-green-500 text-white rounded-md"
// >
//   Approve
// </button>
// <button
//   onClick={() => handleReject(withdrawal.requestId, withdrawal.uid)}
//   className="px-4 py-2 bg-red-500 text-white rounded-md"
// >
//   Reject
// </button>

//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PendingWithdrawal;
import React, { useEffect, useState } from 'react';
import { db } from '../../firebase';
import { ref, get, update } from 'firebase/database';
import Sidebar from '../../Sidebar';

const PendingWithdrawal = ({user}) => {
  const [pendingWithdrawals, setPendingWithdrawals] = useState([]);
  const [approvedWithdrawals, setApprovedWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [remarks, setRemarks] = useState('');
  const [utrNumber, setUtrNumber] = useState('');

  const fetchUserDetails = async (uid) => {
  const userRef = ref(db, `adminRequests/${uid}`);
    const snapshot = await get(userRef);
    return snapshot.exists() ? snapshot.val() : null;
  };

  const fetchWithdrawals = async () => {
    setLoading(true);
    try {
      const adminRequestsRef = ref(db, 'adminRequests');
      const snapshot = await get(adminRequestsRef);

      if (snapshot.exists()) {
        const adminRequests = snapshot.val();
        const approvedRequests = [];

        // Iterate through each user
        for (const uid in adminRequests) {
          const userRequests = adminRequests[uid];
          const userDetails = {
            name: userRequests.name,
            phoneNumber: userRequests.phoneNumber
          };

          // Iterate through each key in user requests
          for (const key in userRequests) {
            // Check if the key starts with 'withdrawal_' and the status is 'approved'
            if (key.startsWith('withdrawal_') && userRequests[key].status === 'approved') {
              const withdrawalRequest = userRequests[key];
              approvedRequests.push({
                ...withdrawalRequest,
                userDetails,
                requestedAmount: withdrawalRequest.amount
              });
            }
          }
        }

        // Sort by withdrawal date in descending order
        const sortedRequests = approvedRequests.sort((a, b) => 
          new Date(b.withdrawalDate) - new Date(a.withdrawalDate)
        );

        setApprovedWithdrawals(sortedRequests);
      }
    } catch (error) {
      console.error('Error fetching approved withdrawals:', error);
    } finally {
      setLoading(false);
    }
  };

  

 

   const handleApprove = async (requestId, uid) => {
    try {
      // 1. Get the current withdrawal request details
      const requestRef = ref(db, `adminRequests/${uid}/${requestId}`);
      const requestSnapshot = await get(requestRef);
      
      if (!requestSnapshot.exists()) {
        throw new Error('Withdrawal request not found');
      }
      
      const withdrawalRequest = requestSnapshot.val();
      const withdrawalAmount = withdrawalRequest.amount;

      // 2. Get current wallet balance
      const userRef = ref(db, `adminRequests/${uid}`);
      const userSnapshot = await get(userRef);
      
      if (!userSnapshot.exists()) {
        throw new Error('User not found');
      }
      
      const userData = userSnapshot.val();
      const currentBalance = userData.walletBalance || 0;

      // 3. Check if user has sufficient balance
      if (currentBalance < withdrawalAmount) {
        alert('Insufficient wallet balance');
        return;
      }

      // 4. Calculate new balance
      const newBalance = currentBalance - withdrawalAmount;

      // 5. Update withdrawal status and user's wallet balance
      const updates = {};
      
      // Update withdrawal request status
      updates[`adminRequests/${uid}/${requestId}`] = {
        ...withdrawalRequest,
        status: 'approved',
        remarks,
        utrNumber,
      };
      
      // Update wallet balance
      updates[`adminRequests/${uid}/walletBalance`] = newBalance;

      // Also update in users collection if needed
      updates[`users/${uid}/${requestId}`] = {
        ...withdrawalRequest,
        status: 'approved',
        remarks,
        utrNumber,
      };
      
      // Perform all updates atomically
      await update(ref(db), updates);

      alert('Withdrawal approved and balance updated successfully!');
      fetchWithdrawals();
      setRemarks('');
      setUtrNumber('');
    } catch (error) {
      console.error('Error processing withdrawal:', error);
      alert(`Error: ${error.message}`);
    }
  };

  const handleReject = (requestId, uid) => {
    const requestRef = ref(db, `adminRequests/${uid}/${requestId}`);
    update(requestRef, {
      status: 'rejected',
      remarks,
      utrNumber,
    })
      .then(() => {
        const userWithdrawalRef = ref(db, `users/${uid}/withdrawals/${requestId}`);
        update(userWithdrawalRef, {
          status: 'rejected',
          remarks,
          utrNumber,
        });
        alert('Withdrawal rejected successfully!');
        fetchWithdrawals();
        setRemarks('');
        setUtrNumber('');
      })
      .catch((error) => {
        console.error('Error updating withdrawal status:', error);
      });
  };

  useEffect(() => {
    fetchWithdrawals();
  }, []);

  if (loading) {
    return <div className="p-5 mt-40">Loading...</div>;
  }

  return (
    <div className='flex'>
     <Sidebar isAdmin={user ? user.isAdmin : true} />
    <div className="p-5 mt-40">
      {/* Pending Withdrawals Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-center mb-6">Pending Withdrawals</h2>
        {pendingWithdrawals.length === 0 ? (
          <p className="text-center">No pending withdrawals at the moment.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pendingWithdrawals.map((withdrawal, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-lg font-semibold">₹{withdrawal.requestedAmount}</span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                      Pending
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <p className="flex ">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium">{withdrawal.userDetails?.name}</span>
                    </p>
                    <p className="flex ">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-medium">{withdrawal.userDetails?.phoneNumber}</span>
                    </p>
                    <p className="flex ">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">
                        {new Date(withdrawal.withdrawalDate).toLocaleDateString()}
                      </span>
                    </p>
                  </div>

                  <div className="mt-4 space-y-2">
                    <input
                      type="text"
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      className="w-full p-2 border rounded text-sm"
                      placeholder="Enter remarks"
                    />
                    <input
                      type="text"
                      value={utrNumber}
                      onChange={(e) => setUtrNumber(e.target.value)}
                      className="w-full p-2 border rounded text-sm"
                      placeholder="Enter UTR number"
                    />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleApprove(withdrawal.requestId, withdrawal.uid)}
                      className="p-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(withdrawal.requestId, withdrawal.uid)}
                      className="p-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Approved Withdrawals Section */}
      <div> <h2 className="text-xl font-semibold text-center mb-4">Approved Withdrawals History</h2>
      <div className="mt-8">
       
        {approvedWithdrawals.length === 0 ? (
          <p className="text-center">No approved withdrawals yet.</p>
        ) : (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {approvedWithdrawals.map((withdrawal, index) => (
              <li key={index} className="p-4 border rounded-md bg-gray-50">
                <div className="flex justify-between">
                  <span className="font-medium">₹{withdrawal.requestedAmount}</span>
                  <span className="text-green-600 font-medium">Approved</span>
                </div>
                
                <div className="mt-2">
                  <p><span className="font-medium">Name:</span> {withdrawal.userDetails?.name}</p>
                  <p><span className="font-medium">Phone:</span> {withdrawal.userDetails?.phoneNumber}</p>
                  <p><span className="font-medium">Date:</span> {new Date(withdrawal.withdrawalDate).toLocaleDateString()}</p>
                  <p><span className="font-medium">UTR:</span> {withdrawal.utrNumber}</p>
                  {withdrawal.remarks && (
                    <p><span className="font-medium">Remarks:</span> {withdrawal.remarks}</p>
                  )}
                </div>
              </li>
            ))}
          </div>
        )}
      </div>
       </div>
    </div>
    </div>
  );
};

export default PendingWithdrawal;