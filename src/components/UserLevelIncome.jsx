import React, { useState, useEffect } from 'react';  
import { ref, get, update } from 'firebase/database';
import { db } from './firebase';
import Sidebar from '../components/Sidebar';

const UserLevelIncome = ({ user }) => {
  const [userReferrals, setUserReferrals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [referralCount, setReferralCount] = useState(0);
  const [userLevel, setUserLevel] = useState(null);
  const [adminLevels, setAdminLevels] = useState({});
  const [bonusPercentage, setBonusPercentage] = useState(0);
  const [levelCompletedMessage, setLevelCompletedMessage] = useState('');

  useEffect(() => {
    if (!user?.uid) {
      setLoading(false);
      return;
    }

    const fetchAdminLevelsAndUserData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch Admin Levels
        const adminLevelsRef = ref(db, 'adminLevels');
        const adminLevelsSnapshot = await get(adminLevelsRef);
        
        if (!adminLevelsSnapshot.exists()) {
          throw new Error('Admin levels not found');
        }

        const levels = adminLevelsSnapshot.val();
        setAdminLevels(levels);

        // Get user's current level and completed referrals per level
        const userRef = ref(db, `users/${user.uid}`);
        const userSnapshot = await get(userRef);
        const userData = userSnapshot.val() || {};
        const currentUserLevel = userData?.level || "Level 1";
        const referralsPerLevel = userData?.referralsPerLevel || { "Level 1": 0 };
        
        setUserLevel(currentUserLevel);

        // Set bonus percentage based on current level
        const currentLevelData = Object.values(levels).find(
          level => level.level === currentUserLevel
        );
        
        if (currentLevelData) {
          const bonusStr = currentLevelData.bonus || "0 %";
          const currentBonusPercentage = parseFloat(bonusStr.replace('%', '').trim());
          setBonusPercentage(currentBonusPercentage);
        }

        // Fetch User Referrals
        const userReferCodesRef = ref(db, `UserReferCode/${user.uid}/referralCodes`);
        const referralCodesSnapshot = await get(userReferCodesRef);

        if (!referralCodesSnapshot.exists()) {
          setLoading(false);
          return;
        }

        const referralCodes = referralCodesSnapshot.val();
        const adminRequestsRef = ref(db, 'adminRequests');
        const requestsSnapshot = await get(adminRequestsRef);

        let allReferrals = [];
        let totalBonus = 0;
        let currentLevelReferrals = 0;
        let updatedReferralsPerLevel = { ...referralsPerLevel };

        // Fetch current user data from adminRequests
        const currentUserRequestRef = ref(db, `adminRequests/${user.uid}`);
        const currentUserRequestSnapshot = await get(currentUserRequestRef);
        const currentUserData = currentUserRequestSnapshot.val() || {};
        
        if (requestsSnapshot.exists()) {
          const requests = requestsSnapshot.val();
          const sortedRequests = Object.entries(requests)
            .filter(([_, request]) =>
              request.usedrefercode?.Usedreferalcode &&
              Object.values(referralCodes).includes(request.usedrefercode.Usedreferalcode)
            )
            .sort((a, b) => a[1].timestamp - b[1].timestamp);

          let currentProcessingLevel = "Level 1";
          let referralsInCurrentLevel = 0;
          
          allReferrals = sortedRequests.map(([uid, request]) => {
            const levelData = Object.values(levels).find(
              level => level.level === currentProcessingLevel
            );
            const planAmount = parseFloat(levelData?.plan || 0);
            const requiredReferrals = parseInt(levelData?.referralLimit || 0);
            
            const bonusStr = levelData?.bonus || "0 %";
            const bonusPercentage = parseFloat(bonusStr.replace('%', '').trim());
            
            referralsInCurrentLevel++;
            
            if (referralsInCurrentLevel === requiredReferrals) {
              updatedReferralsPerLevel[currentProcessingLevel] = referralsInCurrentLevel;
              const nextLevel = getNextLevel(currentProcessingLevel, levels);
              if (nextLevel) {
                currentProcessingLevel = nextLevel.level;
                referralsInCurrentLevel = 0;
                updatedReferralsPerLevel[currentProcessingLevel] = 0;
              }
            }

            const bonus = (planAmount * bonusPercentage) / 100;
            totalBonus += bonus;

            return {
              id: uid,
              name: request.name || 'Unknown',
              phone: request.phoneNumber || 'N/A',
              plan: planAmount,
              joinDate: new Date(request.timestamp).toLocaleDateString(),
              status: request.status || 'N/A',
              bonus: bonus,
              level: currentProcessingLevel 
            };
          });

          // Update user's level and referrals per level
          await update(userRef, {
            level: currentProcessingLevel,
            referralsPerLevel: updatedReferralsPerLevel
          });

          // Only update the wallet balance if it hasn't been updated before
          const storedEarnings = currentUserData.earnings || 0;
          if (totalBonus > storedEarnings) {
            const additionalEarnings = totalBonus - storedEarnings;
            const currentWalletBalance = currentUserData.walletBalance || 0;
            
            await update(ref(db, `adminRequests/${user.uid}`), {
              ...currentUserData,
              walletBalance: currentWalletBalance + additionalEarnings,
              earnings: totalBonus,
              name: currentUserData.name || user.displayName || '',
              phoneNumber: currentUserData.phoneNumber || '',
              status: currentUserData.status || 'approved',
              timestamp: currentUserData.timestamp || Date.now(),
              uid: user.uid
            });
          }

          setTotalEarnings(totalBonus);
          setReferralCount(allReferrals.length);
          setUserReferrals(allReferrals);
        }

        setLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load data');
        setLoading(false);
      }
    };

    fetchAdminLevelsAndUserData();
  }, [user?.uid]);

  const getNextLevel = (currentLevel, levels) => {
    const levelArray = Object.values(levels);
    const currentIndex = levelArray.findIndex(level => level.level === currentLevel);
    return currentIndex < levelArray.length - 1 ? levelArray[currentIndex + 1] : null;
  };

 if (loading) return (
  <div className="flex min-h-screen items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      <p className="text-lg font-semibold text-gray-700">Loading Data...</p>
    </div>
  </div>
);
  if (error) return <div className="p-4 text-red-500">{error}</div>;

  return (
    <div className="flex">
      <Sidebar isAdmin={user?.isAdmin} />
      <div className="flex-1 p-6 mt-20">
        <div className="mb-6">
          <h1>Your Referral Progress</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-100 p-4 rounded-lg">
              <h3 className="font-semibold">Your Earnings</h3>
              <p className="text-2xl">₹{totalEarnings.toFixed(2)}</p>
            </div>
            <div className="bg-blue-100 p-4 rounded-lg">
              <h3 className="font-semibold">Total Referrals</h3>
              <p className="text-2xl">{referralCount}</p>
            </div>
            <div className="bg-purple-100 p-4 rounded-lg">
              <h3 className="font-semibold">Current Level</h3>
              <p className="text-2xl">{userLevel}</p>
              <p className="text-sm">Bonus: {bonusPercentage}%</p>
            </div>
          </div>
        </div>

        {levelCompletedMessage && (
          <div className="mb-6 p-4 bg-green-100 rounded-lg">
            <p className="text-green-700 font-semibold">{levelCompletedMessage}</p>
          </div>
        )}

        <div>
          <h1>Your Referrals</h1>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 text-left border">Sr.No</th>
                  <th className="p-2 text-left border">Name</th>
                  <th className="p-2 text-left border">Phone</th>
                  <th className="p-2 text-left border">Plan Amount</th>
                  <th className="p-2 text-left border">Join Date</th>
                  <th className="p-2 text-left border">Status</th>
                  <th className="p-2 text-left border">Level</th>
                  <th className="p-2 text-left border">Your Bonus</th>
                </tr>
              </thead>
              <tbody>
                {userReferrals.map((referral, index) => (
                  <tr key={referral.id} className="hover:bg-gray-50">
                    <td className="p-2 border">{index + 1}</td>
                    <td className="p-2 border">{referral.name}</td>
                    <td className="p-2 border">{referral.phone}</td>
                    <td className="p-2 border">₹{referral.plan}.00</td>
                    <td className="p-2 border">{referral.joinDate}</td>
                    <td className="p-2 border">
                      <span className="px-2 py-1 rounded-full bg-green-100 text-green-800">
                        {referral.status}
                      </span>
                    </td>
                    <td className="p-2 border">{referral.level}</td>
                    <td className="p-2 border">₹{referral.bonus.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLevelIncome;
