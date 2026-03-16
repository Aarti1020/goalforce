import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { get, ref } from 'firebase/database';

import Sidebar from '../Sidebar';
import { db } from '../firebase';


const ViewMemberDetails = ({ user }) => {
  const { uid } = useParams(); // Extract userId from URL
  const [userDetails, setUserDetails] = useState(null);

  // Fetch the specific user's details from Firebase Database
  useEffect(() => {
    const fetchUserDetails = async () => {
      const userRef = ref(db, `users/${uid}`);
      const snapshot = await get(userRef);
      if (snapshot.exists()) {
        setUserDetails(snapshot.val()); // Set the specific user's details
      } else {
        console.log("User not found");
      }
    };

    fetchUserDetails();
  }, [uid]); // Re-run if userId changes

  if (!userDetails) return <div>Loading...</div>;

  return (
   <div className="flex flex-col md:flex-row">
  <Sidebar isAdmin={user ? user.isAdmin : true} />
  <div className="bg-white rounded-lg shadow-lg mt-10 p-5 mx-4 sm:mx-6 md:mx-10 lg:mx-12">
    <h1 className="text-center text-xl sm:text-2xl md:text-3xl p-2 text-purple-800 font-semibold text-gray-800">
      User Details
    </h1>
    <div>
      <p>User ID: {userDetails.uid}</p>
      <p>Name: {userDetails.name}</p>
      <p>Phone: {userDetails.phoneNumber}</p>
      <p>Status: {userDetails.status}</p>
      <p>Join Date: {userDetails.joinedDate}</p>
      {/* Add any other user details you want to show */}
    </div>
  </div>
</div>

  );
};

export default ViewMemberDetails;
