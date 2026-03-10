import React, { useState } from 'react';
import axios from 'axios';
// New component (now focused on New Case Registration)
function RegisterCase() {
  // State for the new case registration form
  const [caseType, setCaseType] = useState('');
  const [caseFilingDate, setCaseFilingDate] = useState(''); // New field
  const [plaintiffName, setPlaintiffName] = useState('');
  const [plaintiffPhone, setPlaintiffPhone] = useState(''); // New field
  const [plaintiffAddress, setPlaintiffAddress] = useState(''); // New field
  const [defendantName, setDefendantName] = useState('');
  const [defendantPhone, setDefendantPhone] = useState(''); // New field
  const [defendantAddress, setDefendantAddress] = useState(''); // New field
  const [caseDescription, setCaseDescription] = useState('');
  const [advocatorId, setAdvocatorId] = useState('');
  const [initialCaseStatus, setInitialCaseStatus] = useState('Pending'); // New field with default
  const [supportingDocuments, setSupportingDocuments] = useState(null); // State for file input
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Function to handle file input change
  const handleFileChange = (e) => {
    setSupportingDocuments(e.target.files[0]); // Store the selected file
  };

  // Function to handle form submission
  const handleNewCaseRegistration = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    setMessage(''); // Clear previous messages
    setIsLoading(true); // Set loading state

    // Basic validation for required fields
    if (
      !caseType ||
      !caseFilingDate ||
      !plaintiffName ||
      !defendantName ||
      !caseDescription ||
      !initialCaseStatus
    ) {
      setMessage('Please fill in all required fields.');
      setIsLoading(false);
      return;
    }

    // In a real application, you would handle file uploads and send data to a backend API.
    // For this simulation, we'll just log the collected data.
    console.log('Registering case with:', {
      caseType,
      caseFilingDate,
      plaintiffName,
      plaintiffPhone,
      plaintiffAddress,
      defendantName,
      defendantPhone,
      defendantAddress,
      caseDescription,
      advocatorId,
      initialCaseStatus,
      fileName: supportingDocuments ? supportingDocuments.name : 'No file selected',
    });

    // Simulate API call for new case registration
    setTimeout(() => {
      setMessage('New case registered successfully!');
      // Clear form fields on success
      setCaseType('');
      setCaseFilingDate('');
      setPlaintiffName('');
      setPlaintiffPhone('');
      setPlaintiffAddress('');
      setDefendantName('');
      setDefendantPhone('');
      setDefendantAddress('');
      setCaseDescription('');
      setAdvocatorId('');
      setInitialCaseStatus('Pending');
      setSupportingDocuments(null); // Clear file input state
      setIsLoading(false); // Reset loading state
    }, 1500); // Simulate 1.5 seconds loading time
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased flex items-center justify-center p-4">
      {/* Main Content Area - Centered and focused on the form */}
      <main className="w-full max-w-3xl">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-8 pb-4 border-b-2 border-blue-300 text-center">New Case Registration</h1>

        <div className="bg-white p-8 rounded-xl shadow-2xl">
          <p className="text-gray-600 mb-6 text-center">
            Use this form to register a new legal case in the system. Please fill in all required details accurately.
          </p>

          <form onSubmit={handleNewCaseRegistration} className="space-y-6">
            {/* Case Type Selection */}
            <div>
              <label htmlFor="caseType" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                Case Type <span className="text-red-500">*</span>
              </label>
              <select
                id="caseType"
                value={caseType}
                onChange={(e) => setCaseType(e.target.value)}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all duration-200"
                required
              >
                <option value="">Select Case Type</option>
                <option value="Civil">Civil Law</option>
                <option value="Criminal">Criminal Law</option>
                <option value="Family">Family Law</option>
                <option value="Commercial">Commercial Law</option>
              </select>
            </div>

            {/* Case Filing Date */}
            <div>
              <label htmlFor="caseFilingDate" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                Case Filing Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="caseFilingDate"
                value={caseFilingDate}
                onChange={(e) => setCaseFilingDate(e.target.value)}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all duration-200"
                required
              />
            </div>

            {/* Plaintiff/Accuser Name */}
            <div>
              <label htmlFor="plaintiffName" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                Plaintiff/Accuser Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="plaintiffName"
                value={plaintiffName}
                onChange={(e) => setPlaintiffName(e.target.value)}
                placeholder="Enter plaintiff's full name"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all duration-200"
                required
              />
            </div>

            {/* Plaintiff Phone Number */}
            <div>
              <label htmlFor="plaintiffPhone" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5z"></path></svg>
                Plaintiff Phone Number
              </label>
              <input
                type="tel"
                id="plaintiffPhone"
                value={plaintiffPhone}
                onChange={(e) => setPlaintiffPhone(e.target.value)}
                placeholder="e.g., +251-912-345678"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all duration-200"
              />
            </div>

            {/* Plaintiff Address */}
            <div>
              <label htmlFor="plaintiffAddress" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                Plaintiff Address
              </label>
              <input
                type="text"
                id="plaintiffAddress"
                value={plaintiffAddress}
                onChange={(e) => setPlaintiffAddress(e.target.value)}
                placeholder="Enter plaintiff's full address"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all duration-200"
              />
            </div>

            {/* Defendant/Accused Name */}
            <div>
              <label htmlFor="defendantName" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                Defendant/Accused Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="defendantName"
                value={defendantName}
                onChange={(e) => setDefendantName(e.target.value)}
                placeholder="Enter defendant's full name"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all duration-200"
                required
              />
            </div>

            {/* Defendant Phone Number */}
            <div>
              <label htmlFor="defendantPhone" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5z"></path></svg>
                Defendant Phone Number
              </label>
              <input
                type="tel"
                id="defendantPhone"
                value={defendantPhone}
                onChange={(e) => setDefendantPhone(e.target.value)}
                placeholder="e.g., +251-912-345678"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all duration-200"
              />
            </div>

            {/* Defendant Address */}
            <div>
              <label htmlFor="defendantAddress" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                Defendant Address
              </label>
              <input
                type="text"
                id="defendantAddress"
                value={defendantAddress}
                onChange={(e) => setDefendantAddress(e.target.value)}
                placeholder="Enter defendant's full address"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all duration-200"
              />
            </div>

            {/* Case Description */}
            <div>
              <label htmlFor="caseDescription" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                Case Description <span className="text-red-500">*</span>
              </label>
              <textarea
                id="caseDescription"
                value={caseDescription}
                onChange={(e) => setCaseDescription(e.target.value)}
                rows="4"
                placeholder="Provide a detailed description of the case, facts, and legal basis."
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all duration-200"
                required
              ></textarea>
            </div>

            {/* Advocator ID (Optional) */}
            <div>
              <label htmlFor="advocatorId" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0H9m7 0a2 2 0 012 2v1H8a2 2 0 012-2h6zm-7.5 13h4.5m-4.5 3h4.5"></path></svg>
                Advocator ID (Optional)
              </label>
              <input
                type="text"
                id="advocatorId"
                value={advocatorId}
                onChange={(e) => setAdvocatorId(e.target.value)}
                placeholder="Enter advocator's ID if applicable"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all duration-200"
              />
            </div>

            {/* Initial Case Status */}
            <div>
              <label htmlFor="initialCaseStatus" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.071 12.071 0 003 12c0 2.891 1.071 5.666 2.942 7.056C7.057 20.929 9.47 22 12 22s4.943-1.071 7.058-2.944A12.071 12.071 0 0021 12c0-2.891-1.071-5.666-2.942-7.056z"></path></svg>
                Initial Case Status <span className="text-red-500">*</span>
              </label>
              <select
                id="initialCaseStatus"
                value={initialCaseStatus}
                onChange={(e) => setInitialCaseStatus(e.target.value)}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all duration-200"
                required
              >
                <option value="Pending">Pending</option>
                <option value="Active">Active</option>
                <option value="On Hold">On Hold</option>
              </select>
            </div>

            {/* Supporting Documents Upload */}
            <div>
              <label htmlFor="supportingDocuments" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                Supporting Documents (e.g., contracts, evidence, IDs)
              </label>
              <input
                type="file"
                id="supportingDocuments"
                onChange={handleFileChange}
                className="mt-1 block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-md file:border-0
                  file:text-sm file:font-semibold
                  file:bg-blue-50 file:text-blue-700
                  hover:file:bg-blue-100 transition-all duration-200"
              />
              {supportingDocuments && (
                <p className="mt-2 text-xs text-gray-500">Selected file: {supportingDocuments.name}</p>
              )}
            </div>

            {/* Submission Button */}
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-semibold text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white mr-3" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                'Register New Case'
              )}
            </button>

            {/* Message Display */}
            {message && (
              <div
                className={`mt-4 p-3 rounded-md text-center text-sm font-medium ${
                  message.includes('successfully') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}
              >
                {message}
              </div>
            )}
          </form>
        </div>
      </main>
    </div>
  );
}

export default RegisterCase;