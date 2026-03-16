// src/RefundPolicy.js

import React from 'react';

const RefundPolicy = () => {
  return (
    <div className='bg-gray-900 shadow-md h-[100vh]'>
    <div className="p-5 ">
      <h1 className="text-3xl font-bold text-center text-white mb-6 mt-5">Refund Policy</h1>
      <p className="text-lg text-white mb-4">
        Thank you for shopping with us. If you are not entirely satisfied with your purchase, we're here to help!
      </p>
      
      <h2 className="text-2xl font-semibold text-white mb-3">Returns</h2>
      <p className="text-lg text-white mb-4">
        You have 30 calendar days to return an item from the date you received it. To be eligible for a return, your item
        must be unused and in the same condition that you received it. It must also be in the original packaging.
      </p>

      <h2 className="text-2xl font-semibold text-white mb-3">Refunds</h2>
      <p className="text-lg text-white mb-4">
        Once we receive your item, we will inspect it and notify you that we have received your returned item. We will
        immediately notify you on the status of your refund after inspecting the item. If your return is approved, we will
        initiate a refund to your original payment method. You will receive the credit within a certain amount of days,
        depending on your card issuer’s policies.
      </p>

      <h2 className="text-2xl font-semibold text-white mb-3">Shipping</h2>
      <p className="text-lg text-white mb-4">
        You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are
        non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.
      </p>

      <h2 className="text-2xl font-semibold text-white mb-3">Contact Us</h2>
      <p className="text-lg text-white mb-4">
        If you have any questions on how to return your item to us, please contact us at support@example.com.
      </p>
    </div>
    </div>
  );
};

export default RefundPolicy;
