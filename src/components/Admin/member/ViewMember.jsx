// import React, { useEffect, useState } from 'react'; 
// import { get, ref, set } from 'firebase/database';
// import { db } from '../../firebase';
// import Sidebar from '../../Sidebar';

// const ViewMember = ({ user, uid }) => {
//   const [users, setUsers] = useState([]);
//   const [viewUser, setViewUser] = useState(null); 
//   const [editUser, setEditUser] = useState(null); 
//   const [referCodes, setReferCodes] = useState({}); // State to hold referral codes for each user

//   useEffect(() => {
//     const fetchUsers = async () => {
//       const usersRef = ref(db, 'users/');
//       const snapshot = await get(usersRef);
//       if (snapshot.exists()) {
//         setUsers(Object.values(snapshot.val())); 
//       } else {
//         console.log("No users found");
//       }
//     };

//     fetchUsers();
//   }, []);

//   // Fetch referral codes when a user is selected
//   const fetchReferCodeForUser = async (userUid) => {
//     const RefercodeRef = ref(db, `UserReferCode/${userUid}/referralCodes`);
    
//     try {
//       const snapshot = await get(RefercodeRef);
//       if (snapshot.exists()) {
//         setReferCodes(prev => ({ ...prev, [userUid]: snapshot.val() })); // Store referral codes by user UID
//       } else {
//         console.log("No referral codes found for this user");
//       }
//     } catch (error) {
//       console.error("Error fetching referral codes: ", error);
//     }
//   };

//   const handleViewUser = (userDetails) => {
//     setViewUser(userDetails);
//     fetchReferCodeForUser(userDetails.uid); // Fetch referral codes for the selected user
//   };

//   const handleCloseModal = () => {
//     setViewUser(null);
//   };

//   const handleSaveChanges = async (updatedUser) => {
//     try {
//       const userRef = ref(db, `users/${updatedUser.uid}`);
//       await set(userRef, updatedUser); 
//       alert("User details updated successfully!");
//       setEditUser(null); 
//     } catch (error) {
//       console.error("Error updating user details: ", error);
//     }
//   };

//   return (
//     <div className='flex'>
//       <Sidebar isAdmin={user ? user.isAdmin : true} />
//       <div className="bg-white rounded-lg shadow-lg mt-10 p-5 w-full">
//         <h1 className='text-center text-xl p-2 text-purple-800 font-semibold mt-10'>View Member</h1>
//         <table className="w-full border-collapse">
//           <thead>
//             <tr className="bg-gray-100 text-left">
//               <th className="p-3 font-medium">SI No</th>
//               <th className="p-3 font-medium">Name</th>
//               <th className="p-3 font-medium">Phone Number</th>
//               <th className="p-3 font-medium">Status</th>
//               <th className="p-3 font-medium">Pay status</th>
//               <th className="p-3 font-medium">99 Plan Refer Code</th>
//               <th className="p-3 font-medium">999 Plan Refer Code</th>
//               <th className="p-3 font-medium">9999 Plan Refer Code</th>
//               <th className="p-3 font-medium">Date</th>
//               <th className="p-3 font-medium">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.length > 0 ? (
//               users.map((user, index) => (
//                 <tr key={index}>
//                   <td className="p-3 border-b">{index + 1}</td>
//                   <td className="p-3 border-b">{user.name || 'Rupesh'}</td>
//                   <td className="p-3 border-b">{user.phoneNumber || '9749444664'}</td>
//                   <td className="p-3 border-b text-green-500">Active</td>
//                   <td className="p-3 border-b text-green-500">Paid</td>
                  
//                   {/* Fetch and display referral codes dynamically for each user */}
//                   <td className="p-3 border-b text-green-500">
//                     {referCodes[user.uid] ? referCodes[user.uid]['99'] : 'Loading...'}
//                   </td>
//                   <td className="p-3 border-b text-green-500">
//                     {referCodes[user.uid] ? referCodes[user.uid]['999'] : 'Loading...'}
//                   </td>
//                   <td className="p-3 border-b text-green-500">
//                     {referCodes[user.uid] ? referCodes[user.uid]['9999'] : 'Loading...'}
//                   </td>
//                   <td className="p-3 border-b">{user.joinedDate || '2024-06-29'}</td>
//                   <td className="p-3 border-b flex space-x-2">
//                     <span
//                       className="text-blue-500 hover:text-blue-700 cursor-pointer"
//                       onClick={() => handleViewUser(user)}
//                     >
//                       View
//                     </span>
//                     <span
//                       className="text-blue-500 hover:text-blue-700 cursor-pointer"
//                       onClick={() => setEditUser(user)} 
//                     >
//                       Edit
//                     </span>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="10" className="p-3 text-center border-b">
//                   No users available
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Modal for viewing user details */}
//       {viewUser && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
//             <h2 className="text-xl font-semibold mb-4">User Details</h2>
//             <div className="mb-2"><strong>Name:</strong> {viewUser.name || 'Rupesh'}</div>
//             <div className="mb-2"><strong>Phone:</strong> {viewUser.phoneNumber || '9749444664'}</div>
//             <div className="mb-2"><strong>Status:</strong> Active</div>
//             <div className="mb-2"><strong>Pay Status:</strong> Paid</div>
//             <div className="mb-2"><strong>Joined Date:</strong> {viewUser.joinedDate || '2024-06-29'}</div>
//             <button
//               className="mt-4 bg-red-500 text-white py-2 px-4 rounded"
//               onClick={handleCloseModal}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Modal for editing user details */}
//       {editUser && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
//             <h2 className="text-xl font-semibold mb-4">Edit User Details</h2>
//             <div className="mb-2"><strong>User ID:</strong> {editUser.uid}</div>
//             <div className="mb-2">
//               <strong>Name:</strong>
//               <input
//                 type="text"
//                 value={editUser.name}
//                 onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
//                 className="border border-gray-300 p-2 rounded"
//               />
//             </div>
//             <div className="mb-2">
//               <strong>Password:</strong>
//               <input
//                 type="password"
//                 value={editUser.password}
//                 onChange={(e) => setEditUser({ ...editUser, password: e.target.value })}
//                 className="border border-gray-300 p-2 rounded"
//               />
//             </div>
//             <div className="mb-2">
//               <strong>Phone:</strong>
//               <input
//                 type="text"
//                 value={editUser.phoneNumber}
//                 onChange={(e) => setEditUser({ ...editUser, phoneNumber: e.target.value })}
//                 className="border border-gray-300 p-2 rounded"
//               />
//             </div>
//             <button
//               className="mt-4 bg-blue-500 text-white py-2 px-4 rounded"
//               onClick={() => handleSaveChanges(editUser)}
//             >
//               Save Changes
//             </button>
//             <button
//               className="mt-4 ml-2 bg-red-500 text-white py-2 px-4 rounded"
//               onClick={() => setEditUser(null)} 
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ViewMember;
import React, { useEffect, useState } from 'react'; 
import { get, ref, set } from 'firebase/database';
import { db } from '../../firebase';
import Sidebar from '../../Sidebar';

const ViewMember = ({ user, uid }) => {
  const [users, setUsers] = useState([]);
  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [referCodes, setReferCodes] = useState({});
  const [userLevels, setUserLevels] = useState({}); // State to store currentLevel

  useEffect(() => {
    const fetchUsers = async () => {
      const usersRef = ref(db, 'users/');
      const snapshot = await get(usersRef);

      if (snapshot.exists()) {
        const usersData = Object.values(snapshot.val());
        setUsers(usersData);

        // Fetching the currentLevel for each user
        const userLevelsData = {};
        for (const user of usersData) {
          const currentLevel = user.level || "0"; // Default if no level found
          userLevelsData[user.uid] = currentLevel;
        }
        setUserLevels(userLevelsData);

        // Fetch referral codes for each user
        usersData.forEach(async (user) => {
          const referCodeRef = ref(db, `UserReferCode/${user.uid}/referralCodes/`);
          const referCodeSnapshot = await get(referCodeRef);
          if (referCodeSnapshot.exists()) {
            setReferCodes((prevReferCodes) => ({
              ...prevReferCodes,
              [user.uid]: referCodeSnapshot.val(),
            }));
          }
        });
      } else {
        console.log("No users found");
      }
    };

    fetchUsers();
  }, []);

  const handleViewUser = (userDetails) => {
    setViewUser(userDetails);
  };

  const handleCloseModal = () => {
    setViewUser(null);
  };

  const handleSaveChanges = async (updatedUser) => {
    try {
      const userRef = ref(db, `users/${updatedUser.uid}`);
      await set(userRef, updatedUser);
      alert("User details updated successfully!");
      setEditUser(null);
    } catch (error) {
      console.error("Error updating user details: ", error);
    }
  };

  return (
    <div className='flex'>
      <Sidebar isAdmin={user ? user.isAdmin : true} />
      <div className="bg-white rounded-lg shadow-lg mt-10 p-5 w-full">
        <h1 className='text-center text-xl p-2 text-purple-800 font-semibold mt-10'>View Member</h1>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 font-medium">SI No</th>
              <th className="p-3 font-medium">Name</th>
              <th className="p-3 font-medium">Phone Number</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium">Pay status</th>
              <th className="p-3 font-medium">199 Plan Refer Code</th>
              <th className="p-3 font-medium">999 Plan Refer Code</th>
              <th className="p-3 font-medium">9999 Plan Refer Code</th>
              <th className="p-3 font-medium">Current Level</th>
              <th className="p-3 font-medium">Date</th>
              <th className="p-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => (
                <tr key={index}>
                  <td className="p-3 border-b">{index + 1}</td>
                  <td className="p-3 border-b">{user.name || 'Rupesh'}</td>
                  <td className="p-3 border-b">{user.phoneNumber || '9749444664'}</td>
                  <td className="p-3 border-b text-green-500">Active</td>
                  <td className="p-3 border-b text-green-500">Paid</td>
                  <td className="p-3 border-b text-green-500">
                    {referCodes[user.uid] ? referCodes[user.uid]['199'] : 'Loading...'}
                  </td>
                  <td className="p-3 border-b text-green-500">
                    {referCodes[user.uid] ? referCodes[user.uid]['999'] : 'Loading...'}
                  </td>
                  <td className="p-3 border-b text-green-500">
                    {referCodes[user.uid] ? referCodes[user.uid]['9999'] : 'Loading...'}
                  </td>
                  <td className="p-3 border-b text-gray-900 font-semibold">
                    {userLevels[user.uid] || '0'}
                  </td>
                  <td className="p-3 border-b">{user.joinedDate || '2024-06-29'}</td>
                  <td className="p-4 border-b flex space-x-2">
                    <span
                      className="text-blue-500 hover:text-blue-700 cursor-pointer"
                      onClick={() => handleViewUser(user)}
                    >
                      View
                    </span>
                    <span
                      className="text-blue-500 hover:text-blue-700 cursor-pointer"
                      onClick={() => setEditUser(user)}
                    >
                      Edit
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="p-3 text-center border-b">
                  No users available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal for viewing user details */}
      {viewUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
            <h2 className="text-xl font-semibold mb-4">User Details</h2>
            <div className="mb-2"><strong>Name:</strong> {viewUser.name || 'Rupesh'}</div>
            <div className="mb-2"><strong>Phone:</strong> {viewUser.phoneNumber || '9749444664'}</div>
            <div className="mb-2"><strong>Status:</strong> Active</div>
            <div className="mb-2"><strong>Pay Status:</strong> Paid</div>
            <div className="mb-2"><strong>Joined Date:</strong> {viewUser.joinedDate || '2024-06-29'}</div>
            <button
              className="mt-4 bg-red-500 text-white py-2 px-4 rounded"
              onClick={handleCloseModal}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Modal for editing user details */}
      {editUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
            <h2 className="text-xl font-semibold mb-4">Edit User Details</h2>
            <div className="mb-2"><strong>User ID:</strong> {editUser.uid}</div>
            <div className="mb-2">
              <strong>Name:</strong>
              <input
                type="text"
                value={editUser.name}
                onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
                className="border border-gray-300 p-2 rounded"
              />
            </div>
           {/* <div className="mb-2">
              <strong>Password:</strong>
              <input
                type="password"
                value={editUser.password}
                onChange={(e) => setEditUser({ ...editUser, password: e.target.value })}
                className="border border-gray-300 p-2 rounded"
              />
            </div>*/}
            <div className="mb-2">
              <strong>Phone:</strong>
              <input
                type="text"
                value={editUser.phoneNumber}
                onChange={(e) => setEditUser({ ...editUser, phoneNumber: e.target.value })}
                className="border border-gray-300 p-2 rounded"
              />
            </div>
            <button
              className="mt-4 bg-blue-500 text-white py-2 px-4 rounded"
              onClick={() => handleSaveChanges(editUser)}
            >
              Save Changes
            </button>
            <button
              className="mt-4 ml-2 bg-red-500 text-white py-2 px-4 rounded"
              onClick={() => setEditUser(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewMember;


