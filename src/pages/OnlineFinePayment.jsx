import React, { useState } from 'react';
import {
  FaCreditCard,
  FaMoneyBillWave,
  FaMobileAlt,
  FaUniversity,
  FaShieldAlt,
  FaPrint,
  FaEnvelope,
  FaCheckCircle,
  FaChevronDown,
  FaExclamationTriangle
} from 'react-icons/fa';

const OnlineFinePayment = () => {
  const [activeTab, setActiveTab] = useState('payment');
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
    mobileNumber: '',
    bankName: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [showFineDetails, setShowFineDetails] = useState(true);

  const fines = [
    { id: 'F-2023-0456', date: '2023-06-10', description: 'Speeding violation - 20km/h over limit', amount: 150.00 },
    { id: 'F-2023-0789', date: '2023-06-15', description: 'Parking violation - No permit', amount: 75.00 }
  ];

  const totalAmount = fines.reduce((sum, fine) => sum + fine.amount, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
    }, 2000);
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    
    if (v.length >= 3) {
      return `${v.substring(0, 2)}/${v.substring(2)}`;
    }
    return value;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Court Fine Payment</h1>
          <p className="mt-2 text-lg text-gray-600">Pay your fines securely online</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center">
            <div className={`flex items-center ${activeTab === 'payment' ? 'text-blue-600' : 'text-gray-500'}`}>
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${activeTab === 'payment' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                1
              </div>
              <span className="ml-2">Payment Details</span>
            </div>
            
            <div className="flex-1 border-t-2 border-gray-200 mx-4"></div>
            
            <div className={`flex items-center ${paymentSuccess ? 'text-blue-600' : 'text-gray-500'}`}>
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${paymentSuccess ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                {paymentSuccess ? <FaCheckCircle /> : 2}
              </div>
              <span className="ml-2">Confirmation</span>
            </div>
          </div>
        </div>

        {!paymentSuccess ? (
          <div className="bg-white shadow rounded-lg overflow-hidden">
            {/* Fine Summary */}
            <div className="border-b border-gray-200">
              <button 
                onClick={() => setShowFineDetails(!showFineDetails)}
                className="w-full flex justify-between items-center p-4 hover:bg-gray-50 focus:outline-none"
              >
                <div className="flex items-center">
                  <h2 className="text-lg font-medium text-gray-900">Fine Summary</h2>
                  <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    {fines.length} {fines.length === 1 ? 'fine' : 'fines'}
                  </span>
                </div>
                <FaChevronDown className={`text-gray-500 transition-transform ${showFineDetails ? 'transform rotate-180' : ''}`} />
              </button>
              
              {showFineDetails && (
                <div className="px-4 pb-4">
                  <div className="bg-gray-50 rounded-lg overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-100">
                        <tr>
                          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Fine ID
                          </th>
                          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date
                          </th>
                          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Description
                          </th>
                          <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Amount
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {fines.map((fine) => (
                          <tr key={fine.id}>
                            <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                              {fine.id}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                              {fine.date}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-500">
                              {fine.description}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 text-right">
                              ${fine.amount.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr>
                          <td colSpan="3" className="px-4 py-3 text-sm font-medium text-gray-900 text-right">
                            Total Amount Due:
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 text-right">
                            ${totalAmount.toFixed(2)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Payment Method Selection */}
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Payment Method</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => setPaymentMethod('creditCard')}
                  className={`p-4 border rounded-lg flex flex-col items-center ${paymentMethod === 'creditCard' ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
                >
                  <FaCreditCard className="text-2xl text-gray-700 mb-2" />
                  <span>Credit/Debit Card</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('mobilePayment')}
                  className={`p-4 border rounded-lg flex flex-col items-center ${paymentMethod === 'mobilePayment' ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
                >
                  <FaMobileAlt className="text-2xl text-gray-700 mb-2" />
                  <span>Mobile Payment</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('bankTransfer')}
                  className={`p-4 border rounded-lg flex flex-col items-center ${paymentMethod === 'bankTransfer' ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
                >
                  <FaUniversity className="text-2xl text-gray-700 mb-2" />
                  <span>Bank Transfer</span>
                </button>
              </div>
            </div>

            {/* Payment Form */}
            <div className="p-4">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Payment Details</h2>
              
              {paymentMethod === 'creditCard' && (
                <form onSubmit={handlePaymentSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
                        Card Number
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="cardNumber"
                          name="cardNumber"
                          value={formatCardNumber(paymentDetails.cardNumber)}
                          onChange={(e) => {
                            e.target.value = formatCardNumber(e.target.value);
                            handleInputChange(e);
                          }}
                          maxLength="19"
                          placeholder="1234 5678 9012 3456"
                          className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                          <FaCreditCard className="h-5 w-5 text-gray-400" />
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="nameOnCard" className="block text-sm font-medium text-gray-700 mb-1">
                        Name on Card
                      </label>
                      <input
                        type="text"
                        id="nameOnCard"
                        name="nameOnCard"
                        value={paymentDetails.nameOnCard}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div>
                      <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        id="expiryDate"
                        name="expiryDate"
                        value={formatExpiryDate(paymentDetails.expiryDate)}
                        onChange={(e) => {
                          e.target.value = formatExpiryDate(e.target.value);
                          handleInputChange(e);
                        }}
                        maxLength="5"
                        placeholder="MM/YY"
                        className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">
                        CVV
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="cvv"
                          name="cvv"
                          value={paymentDetails.cvv}
                          onChange={handleInputChange}
                          maxLength="4"
                          placeholder="123"
                          className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                          <FaShieldAlt className="h-5 w-5 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-6">
                    <input
                      id="save-card"
                      name="save-card"
                      type="checkbox"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="save-card" className="ml-2 block text-sm text-gray-700">
                      Save card details for future payments
                    </label>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-md mb-6">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <FaShieldAlt className="h-5 w-5 text-blue-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-blue-800">Secure Payment</h3>
                        <p className="text-sm text-blue-700">
                          Your payment information is processed securely. We do not store your credit card details.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      <p>Total Amount Due: <span className="font-bold text-gray-900">${totalAmount.toFixed(2)}</span></p>
                    </div>
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isProcessing ? 'Processing...' : 'Pay Now'}
                    </button>
                  </div>
                </form>
              )}
              
              {paymentMethod === 'mobilePayment' && (
                <div>
                  <div className="mb-4">
                    <label htmlFor="mobileNumber" className="block text-sm font-medium text-gray-700 mb-1">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        id="mobileNumber"
                        name="mobileNumber"
                        value={paymentDetails.mobileNumber}
                        onChange={handleInputChange}
                        placeholder="0912345678"
                        className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <FaMobileAlt className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-md mb-6">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <FaShieldAlt className="h-5 w-5 text-blue-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-blue-800">Mobile Payment</h3>
                        <p className="text-sm text-blue-700">
                          You will receive a payment request on your mobile device to complete the transaction.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      <p>Total Amount Due: <span className="font-bold text-gray-900">${totalAmount.toFixed(2)}</span></p>
                    </div>
                    <button
                      onClick={handlePaymentSubmit}
                      disabled={isProcessing}
                      className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isProcessing ? 'Processing...' : 'Request Payment'}
                    </button>
                  </div>
                </div>
              )}
              
              {paymentMethod === 'bankTransfer' && (
                <div>
                  <div className="mb-4">
                    <label htmlFor="bankName" className="block text-sm font-medium text-gray-700 mb-1">
                      Bank Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="bankName"
                        name="bankName"
                        value={paymentDetails.bankName}
                        onChange={handleInputChange}
                        placeholder="e.g., Commercial Bank of Ethiopia"
                        className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <FaUniversity className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded-md mb-6">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <FaExclamationTriangle className="h-5 w-5 text-yellow-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-yellow-800">Important Information</h3>
                        <div className="text-sm text-yellow-700">
                          <p className="mb-2">For bank transfers, please use the following details:</p>
                          <ul className="list-disc pl-5 space-y-1">
                            <li>Account Name: Ethiopian Federal Courts</li>
                            <li>Account Number: 100034567890</li>
                            <li>Bank: National Bank of Ethiopia</li>
                            <li>Reference: Your Fine ID(s)</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      <p>Total Amount Due: <span className="font-bold text-gray-900">${totalAmount.toFixed(2)}</span></p>
                    </div>
                    <button
                      onClick={handlePaymentSubmit}
                      disabled={isProcessing}
                      className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isProcessing ? 'Processing...' : 'Confirm Transfer'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="p-8 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                <FaCheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h2 className="mt-3 text-2xl font-medium text-gray-900">Payment Successful</h2>
              <p className="mt-2 text-lg text-gray-600">
                Your payment of <span className="font-bold">${totalAmount.toFixed(2)}</span> has been processed successfully.
              </p>
              
              <div className="mt-6 bg-gray-50 rounded-lg p-6 text-left max-w-md mx-auto">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Payment Receipt</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transaction ID:</span>
                    <span className="font-medium">TXN-{Math.floor(Math.random() * 1000000)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">{new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Method:</span>
                    <span className="font-medium capitalize">{paymentMethod.replace(/([A-Z])/g, ' $1').trim()}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-3">
                    <span className="text-gray-600">Total Paid:</span>
                    <span className="font-bold">${totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex justify-center space-x-4">
                <button
                  type="button"
                  className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <FaPrint className="mr-2" />
                  Print Receipt
                </button>
                <button
                  type="button"
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <FaEnvelope className="mr-2" />
                  Email Receipt
                </button>
              </div>
              
              <div className="mt-8">
                <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                  Return to Court Services
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnlineFinePayment;