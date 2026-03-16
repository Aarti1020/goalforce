import React, { useEffect, useState } from 'react';
import { ref, onValue, update, set,get } from 'firebase/database';
import { db } from '../../firebase';
import Sidebar from '../../Sidebar';

const PendingRequest = ({user}) => {
  const [requests, setRequests] = useState([]);
  const [approvedRequests, setApprovedRequests] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [walletBalance, setWalletBalance] = useState('');

  // Fetching requests and storing them
  useEffect(() => {
    const adminRequestRef = ref(db, 'adminRequests/');
    onValue(adminRequestRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const requestsArray = Object.keys(data).map(uid => {
          const request = data[uid];
          if (request.requestType !== 'withdrawal' && request.type !== 'withdrawal') {
            return { uid, request };
          }
          return null;
        }).filter(request => request !== null);

        // Sort by timestamp
        requestsArray.sort((a, b) => b.request.timestamp - a.request.timestamp);
        
        // Split into pending and approved requests
        const pendingRequests = requestsArray.filter(req => req.request.status === 'pending');
        const approvedRequests = requestsArray.filter(req => req.request.status === 'approved');

        setRequests(pendingRequests);
        setApprovedRequests(approvedRequests);
      } else {
        setRequests([]);
        setApprovedRequests([]);
      }
    });
  }, []);

  // Handle approve button click
  const handleApprove = (plan, uid) => {
    const request = requests.find(req => req.uid === uid && req.plan === plan);
    if (request.request.status === 'pending') {
      setSelectedRequest(request);
      setIsModalOpen(true); // Open modal to approve wallet balance
    } else {
      alert(`This request has already been ${request.request.status}.`);
    }
  };

  // Handle wallet balance submission
  // const handleSubmitBalance = () => {
  //   if (selectedRequest && walletBalance) {
  //     const parsedBalance = parseFloat(walletBalance);

  //     if (isNaN(parsedBalance) || parsedBalance <= 0) {
  //       alert('Please enter a valid positive wallet balance.');
  //       return;
  //     }

  //     const { uid, plan } = selectedRequest;

  //     // Update wallet balance for the request
  //     const adminRequestRef = ref(db, `adminRequests/${uid}`);
  //     update(adminRequestRef, {
  //       status: 'approved',
  //       walletBalance: parsedBalance,
  //     });

  //     // Also update the user's wallet balance
  //     const userRequestRef = ref(db, `users/${uid}/requests/${plan}`);
  //     update(userRequestRef, {
  //       walletBalance: parsedBalance,
  //       status: 'approved',
  //     }).then(() => {
  //       alert('Request approved and wallet balance updated!');
  //       setIsModalOpen(false);
  //       setWalletBalance('');
  //     }).catch((error) => {
  //       console.error('Error updating wallet balance:', error);
  //       alert('An error occurred while approving the request.');
  //     });
  //   } else {
  //     alert('Please enter a valid wallet balance.');
  //   }
  // };
const handleSubmitBalance = () => {
  if (!selectedRequest || !walletBalance) {
    alert('Please enter a valid wallet balance.');
    return;
  }

  const parsedBalance = parseFloat(walletBalance);
  if (isNaN(parsedBalance) || parsedBalance <= 0) {
    alert('Please enter a valid positive wallet balance.');
    return;
  }

  const { uid, plan } = selectedRequest;
  const userRef = ref(db, `users/${uid}/requests/${plan}`);

  // Use get() instead of onValue to fetch the data once
  get(userRef).then((snapshot) => {
    const currentBalance = snapshot.val()?.walletBalance || 0;
    const newBalance = currentBalance + parsedBalance;

    // Create a batch update using Promise.all
    const updates = [
      // Update admin request
      update(ref(db, `adminRequests/${uid}`), {
        status: 'approved',
        walletBalance: newBalance,
      }),
      // Update user request
      update(ref(db, `users/${uid}/requests/${plan}`), {
        walletBalance: newBalance,
        status: 'approved',
      })
    ];

    return Promise.all(updates);
  })
  .then(() => {
    setIsModalOpen(false);
    setWalletBalance('');
    alert('Request approved and wallet balance updated!');
  })
  .catch((error) => {
    console.error('Error updating wallet balance:', error);
    alert('An error occurred while approving the request.');
  });
};


  // Reject request logic
  const handleReject = (plan, uid) => {
    const requestRef = ref(db, `users/${uid}/requests/${plan}`);
    update(requestRef, { status: 'rejected' });

    const adminRequestRef = ref(db, `adminRequests/${plan}/${uid}`);
    set(adminRequestRef, null);

    alert('Request rejected!');
  };

  return (
    <div className="flex">
      <Sidebar isAdmin={user ? user.isAdmin : true} />
    <div className="admin-panel">
      <h2 className="text-3xl text-center mb-6 p-5 mt-20"> Wallet Balance Requests</h2>
      
      {/* Pending Requests */}
       <h3 className="text-2xl mb-1 p-5 text-center">Pending Requests</h3>
      <div className="requests-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-1 p-4">
       
        {requests.length === 0 ? (
          <p>No pending requests.</p>
        ) : (
          requests.map((request) => (
            <div key={`${request.uid}-${request.plan}`} className="request-card p-4 mb-4 bg-gray-300 rounded-lg">
              <h3 className="text-xl font-semibold">Plan: {request.plan}</h3>
              <p><strong>Name:</strong> {request.request.name}</p>
              <p><strong>Mobile Number:</strong> {request.request.phoneNumber}</p>
              <p>Status: {request.request.status}</p>
              <p>Requested on: {new Date(request.request.timestamp).toLocaleString()}</p>
              <div className="flex gap-4 mt-2">
                <button
                  className="bg-green-600 text-white p-2 rounded"
                  onClick={() => handleApprove(request.plan, request.uid)}
                >
                  Approve
                </button>
                <button
                  className="bg-red-600 text-white p-2 rounded"
                  onClick={() => handleReject(request.plan, request.uid)}
                >
                  Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Approved Requests */}
       <h3 className="text-2xl mb-1 p-5 text-center">Approved Requests</h3>
      <div className="requests-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-1 mt-1 p-4">
       
        {approvedRequests.length === 0 ? (
          <p>No approved requests.</p>
        ) : (
          approvedRequests.map((request) => (
            <div key={`${request.uid}-${request.plan}`} className="request-card p-4 mb-4 bg-gray-300 rounded-lg">
              {/*<h3 className="text-xl font-semibold">Plan: {request.plan}</h3>*/}
              <p><strong>Name:</strong> {request.request.name}</p>
              <p><strong>Mobile Number:</strong> {request.request.phoneNumber}</p>
              <p>Status: {request.request.status}</p>
              <p>Requested on: {new Date(request.request.timestamp).toLocaleString()}</p>
            </div>
          ))
        )}
      </div>

      {/* Modal for entering wallet balance */}
      {isModalOpen && selectedRequest && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-xl font-semibold mb-4">Approve Wallet Balance</h2>
            <p><strong>Name:</strong> {selectedRequest.request.name}</p>
            <p><strong>Mobile Number:</strong> {selectedRequest.request.phoneNumber}</p>
            <p><strong>Plan:</strong> {selectedRequest.plan}</p>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700">Enter Wallet Balance</label>
              <input
                type="number"
                value={walletBalance}
                onChange={(e) => setWalletBalance(e.target.value)}
                className="mt-2 p-2 w-full border border-gray-300 rounded"
                placeholder="Enter amount"
              />
            </div>
            <div className="mt-4 flex justify-between">
              <button
                onClick={() => setIsModalOpen(false)}
                className="bg-gray-300 text-black px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitBalance}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Submit Balance
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

export default PendingRequest;
