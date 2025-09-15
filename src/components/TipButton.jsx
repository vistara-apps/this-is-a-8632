import React, { useState } from 'react';
import { DollarSign, Heart, X } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const TipButton = ({ onTipSent, variant = 'default' }) => {
  const [showTipModal, setShowTipModal] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState(5);
  const [customAmount, setCustomAmount] = useState('');
  const [tipMessage, setTipMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { createSession } = usePaymentContext();

  const predefinedAmounts = [1, 5, 10, 25, 50];

  const handleTip = async () => {
    setIsProcessing(true);
    try {
      const amount = customAmount ? parseFloat(customAmount) : selectedAmount;
      await createSession(`$${amount.toFixed(2)}`);
      
      // Notify parent component
      onTipSent(amount, tipMessage);
      
      // Reset form
      setTipMessage('');
      setCustomAmount('');
      setSelectedAmount(5);
      setShowTipModal(false);
      
      // Show success feedback
      alert(`Successfully tipped $${amount.toFixed(2)}!`);
    } catch (error) {
      console.error('Tip failed:', error);
      alert(`Tip failed: ${error.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const getFinalAmount = () => {
    return customAmount ? parseFloat(customAmount) || 0 : selectedAmount;
  };

  return (
    <>
      <button
        onClick={() => setShowTipModal(true)}
        className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
          variant === 'small'
            ? 'px-3 py-1 text-xs'
            : ''
        } bg-accent text-white hover:bg-teal-600`}
      >
        <DollarSign className="h-4 w-4 mr-2" />
        Tip Creator
      </button>

      {/* Tip Modal */}
      {showTipModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-modal w-full max-w-md">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Send a Tip
              </h3>
              <button
                onClick={() => setShowTipModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-sm text-gray-600 mb-6">
                Show your appreciation for great content!
              </p>

              {/* Amount Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Amount
                </label>
                <div className="grid grid-cols-5 gap-2 mb-4">
                  {predefinedAmounts.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => {
                        setSelectedAmount(amount);
                        setCustomAmount('');
                      }}
                      className={`py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                        selectedAmount === amount && !customAmount
                          ? 'bg-primary text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      ${amount}
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    max="1000"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(0);
                    }}
                    placeholder="Custom amount"
                    className="block w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message (Optional)
                </label>
                <textarea
                  value={tipMessage}
                  onChange={(e) => setTipMessage(e.target.value)}
                  placeholder="Say something nice..."
                  rows={3}
                  maxLength={100}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {tipMessage.length}/100 characters
                </p>
              </div>

              {/* Summary */}
              <div className="bg-gray-50 rounded-md p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Amount:</span>
                  <span className="text-lg font-bold text-primary">
                    ${getFinalAmount().toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowTipModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleTip}
                  disabled={getFinalAmount() <= 0 || isProcessing}
                  className="flex-1 px-4 py-2 bg-accent text-white rounded-md hover:bg-teal-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  {isProcessing ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Heart className="h-4 w-4 mr-2" />
                      Send Tip
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TipButton;