import React, { useState } from 'react';
// import { Card } from '@/components/ui/card';
import { db } from './firebase'; // Import the Firebase database methods
import { ref, set } from 'firebase/database'; // Import Realtime Database methods
const Profile = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    address: '',
    bankName: '',
    branch: '',
    ifsCode: '',
    accountName: '',
    accountNo: '',
    pancard: '',
    aadhar: '',
    phonePe: '',
    googlePe: '',
    paytm: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    // Assuming you have the user object (you set it when the user logs in)
    const user = JSON.parse(localStorage.getItem("user"));  // Get the user from localStorage or state
  
    // Add user profile data to Firebase
    const userRef = ref(db,'users/' + user.uid); // Reference to the user's data node
    try {
      await set(userRef, formData); // formData holds user profile data from the form
      console.log("User profile updated successfully!");
    } catch (error) {
      console.error("Error saving profile data:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-600 p-6">
      {/* <Card className="max-w-4xl mx-auto bg-white/95 rounded-lg shadow-xl p-6"> */}
      
      <div className='max-w-4xl mx-auto bg-white/95 rounded-lg shadow-xl p-6'>
      <h1 className='p-2 text-2xl text-gray-900'>Profile Update</h1>
      <hr className='p-5'/>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Information */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">NAME</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">EMAIL</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">PHONE</label>
              <input
                type="tel"
                name="phone"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">ADDRESS</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Bank Details */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">BANK NAME</label>
              <input
                type="text"
                name="bankName"
                value={formData.bankName}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">BRANCH</label>
              <input
                type="text"
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">IFS CODE</label>
              <input
                type="text"
                name="ifsCode"
                value={formData.ifsCode}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">ACCOUNT NAME</label>
              <input
                type="text"
                name="accountName"
                value={formData.accountName}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">ACCOUNT NO</label>
              <input
                type="text"
                name="accountNo"
                value={formData.accountNo}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">PANCARD</label>
              <input
                type="text"
                name="pancard"
                value={formData.pancard}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Payment Details */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">AADHAR</label>
              <input
                type="text"
                name="aadhar"
                value={formData.aadhar}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">PHONEPE</label>
              <input
                type="text"
                name="phonePe"
                value={formData.phonePe}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">GOOGLEPE</label>
              <input
                type="text"
                name="googlePe"
                value={formData.googlePe}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">PAYTM</label>
              <input
                type="text"
                name="paytm"
                value={formData.paytm}
                onChange={handleChange}
                className="w-full p-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <button
              type="submit"
              className="px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              Update
            </button>
          </div>
        </form>
      {/* </Card> */}
    </div>
    </div>
  );
};

export default Profile;