// components/BankPaymentForm.tsx
'use client';

import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

interface BankPaymentFormProps {
  amount: number;
  onSuccess: (paymentIntent: any) => void;
  onError: (error: string) => void;
  isProcessing: boolean;
}

export function BankPaymentForm({ amount, onSuccess, onError, isProcessing }: BankPaymentFormProps) {
  const [bankDetails, setBankDetails] = useState({
    accountNumber: '',
    routingNumber: '',
    accountHolderName: '',
    confirmAccountNumber: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBankDetails({
      ...bankDetails,
      [e.target.name]: e.target.value,
    });
  };

  const validateBankDetails = () => {
    if (!bankDetails.accountNumber || bankDetails.accountNumber.length < 9) {
      onError('Please enter a valid account number');
      return false;
    }
    if (!bankDetails.routingNumber || bankDetails.routingNumber.length !== 9) {
      onError('Please enter a valid 9-digit routing number');
      return false;
    }
    if (!bankDetails.accountHolderName) {
      onError('Please enter account holder name');
      return false;
    }
    if (bankDetails.accountNumber !== bankDetails.confirmAccountNumber) {
      onError('Account numbers do not match');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateBankDetails()) {
      return;
    }

    try {
      // Simulate bank payment processing
      // In production, you would call your backend API which would integrate with a real bank
      const paymentIntent = {
        id: uuidv4(),
        amount: amount,
        currency: 'usd',
        status: 'succeeded',
        paymentMethod: 'bank_transfer',
        bankDetails: {
          accountNumber: bankDetails.accountNumber.slice(-4), // Only store last 4 digits
          routingNumber: bankDetails.routingNumber,
          accountHolderName: bankDetails.accountHolderName,
        },
        createdAt: new Date().toISOString(),
      };

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For demo purposes, always succeed
      // In production, you would verify with bank API
      onSuccess(paymentIntent);
    } catch (error) {
      onError('Payment processing failed. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="border rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Bank Transfer Payment</h2>
        <p className="text-gray-600 mb-4">
          Amount to pay: <span className="font-bold text-lg">${amount.toFixed(2)}</span>
        </p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Account Holder Name
            </label>
            <input
              type="text"
              name="accountHolderName"
              value={bankDetails.accountHolderName}
              onChange={handleInputChange}
              className="w-full border rounded-lg px-3 py-2"
              required
              disabled={isProcessing}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Account Number
            </label>
            <input
              type="text"
              name="accountNumber"
              value={bankDetails.accountNumber}
              onChange={handleInputChange}
              className="w-full border rounded-lg px-3 py-2"
              pattern="[0-9]{9,18}"
              title="Please enter a valid account number (9-18 digits)"
              required
              disabled={isProcessing}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Confirm Account Number
            </label>
            <input
              type="text"
              name="confirmAccountNumber"
              value={bankDetails.confirmAccountNumber}
              onChange={handleInputChange}
              className="w-full border rounded-lg px-3 py-2"
              pattern="[0-9]{9,18}"
              required
              disabled={isProcessing}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Routing Number
            </label>
            <input
              type="text"
              name="routingNumber"
              value={bankDetails.routingNumber}
              onChange={handleInputChange}
              className="w-full border rounded-lg px-3 py-2"
              pattern="[0-9]{9}"
              title="Please enter a valid 9-digit routing number"
              required
              disabled={isProcessing}
            />
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
            <p className="text-sm text-blue-800">
              <strong>Demo Notice:</strong> This is a simulated bank payment. 
              No actual transaction will be processed. In production, this would 
              connect to a real banking API like Plaid, Stripe Financial Connections, 
              or direct bank integration.
            </p>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isProcessing}
        className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {isProcessing ? 'Processing Payment...' : `Pay $${amount.toFixed(2)}`}
      </button>
    </form>
  );
}