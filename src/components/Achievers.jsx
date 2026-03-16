import React, { useEffect, useState } from 'react'; 
import { Phone, Trophy, Users } from 'lucide-react';
import { getDatabase, ref, get } from 'firebase/database';

const Achievers = () => {
  const [achievers, setAchievers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const db = getDatabase();

        // Fetch both users, admin levels, and admin requests data
        const [usersSnapshot, adminLevelsSnapshot, adminRequestsSnapshot] = await Promise.all([
          get(ref(db, 'users')),
          get(ref(db, 'adminLevels')),
          get(ref(db, 'adminRequests')) // Fetch the adminRequests node
        ]);

        if (!usersSnapshot.exists() || !adminLevelsSnapshot.exists() || !adminRequestsSnapshot.exists()) {
          console.log('No data available');
          setLoading(false);
          return;
        }

        const usersData = usersSnapshot.val();
        const adminLevelsData = adminLevelsSnapshot.val();
        const adminRequestsData = adminRequestsSnapshot.val();

        console.log('Users Data:', usersData);
        console.log('Admin Levels Data:', adminLevelsData);
        console.log('Admin Requests Data:', adminRequestsData);

        // Get the admin level configuration (assuming we're using the first one)
        const adminLevel = Object.values(adminLevelsData)[0];
        
        if (!adminLevel) {
          console.log('No admin level configuration found');
          setLoading(false);
          return;
        }

        // Filter users who have met or exceeded the referral requirement
        const filteredAchievers = Object.values(usersData)
          .filter(user => {
            // Check if user has referralsPerLevel data
            if (!user.referralsPerLevel) {
              console.log(`User ${user.name} has no referralsPerLevel`);
              return false;
            }

            // Get the user's referral count for the level
            const referralCount = user.referralsPerLevel[adminLevel.level];
            console.log(`User ${user.name} has ${referralCount} referrals for ${adminLevel.level}`);

            // Check if referral count meets or exceeds the requirement
            return referralCount >= adminLevel.referralLimit;
          })
          .map(user => {
            // Find the wallet balance from adminRequests based on the user's UID
            const adminRequest = adminRequestsData[user.uid];

            // Add wallet balance to the user's data
            if (adminRequest && adminRequest.earnings) {
              user.earnings = adminRequest.earnings;
            }

            return user;
          });

        console.log('Filtered Achievers with Wallet Balance:', filteredAchievers);
        setAchievers(filteredAchievers);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setError(error.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="w-full max-w-4xl mx-auto text-center py-8">
        Loading achievers...
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-4xl mx-auto text-center py-8 text-red-500">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-40 mb-10 overflow-x-auto">
    <div className="text-3xl font-bold flex items-center gap-2 mb-4">
            <Trophy className="h-10 w-8 text-yellow-500 " />
            Top Achievers
          </div>
      <div className="">
        <div className="flex items-center justify-between p-4">
          
        </div>
      </div>
      {achievers.length === 0 ? (
        <div className="text-center py-8 text-gray-500 ">
          <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p className="text-lg">No achievers found yet.</p>
        </div>
      ) : (
        <div className="min-w-full overflow-x-auto">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 min-w-max">
            {achievers.map((user) => (
              <div 
                key={user.uid} 
                className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200"
              >
                <div className="p-4">
                  <div className="bg-green-100 text-green-800 px-2 py-1 rounded-md text-center font-semibold">
                    {user.level || 'Level 1'}
                  </div>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="font-semibold text-lg">{user.name}</h3>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm text-gray-500">Income</span>
                      <span className="font-medium text-green-600">
                        ₹{user.earnings || 0}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Achievers;
