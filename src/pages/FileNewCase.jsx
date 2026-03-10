import React, { useState } from 'react';
import {
  FaFileAlt,
  FaUser,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaBalanceScale,
  FaGavel,
  FaMoneyBillWave,
  FaPaperclip,
  FaChevronDown,
  FaChevronUp,
  FaCheckCircle,
  FaSpinner,
  FaPlus,
  FaMobileAlt,
  FaChevronRight,
  FaChevronLeft,
  FaTimes
} from 'react-icons/fa';

const FileNewCase = () => {
  const [step, setStep] = useState(1);
  const [caseType, setCaseType] = useState('civil');
  const [formData, setFormData] = useState({
    plaintiffName: '',
    plaintiffContact: '',
    defendantName: '',
    defendantContact: '',
    caseDescription: '',
    location: '',
    dateOfIncident: '',
    documents: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const [showDocuments, setShowDocuments] = useState(false);

  const caseTypes = [
    { value: 'civil', label: 'Civil Case', icon: <FaBalanceScale className="mr-2" /> },
    { value: 'criminal', label: 'Criminal Case', icon: <FaGavel className="mr-2" /> },
    { value: 'family', label: 'Family Case', icon: <FaUser className="mr-2" /> },
    { value: 'commercial', label: 'Commercial Case', icon: <FaMoneyBillWave className="mr-2" /> }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      documents: [...prev.documents, ...files]
    }));
    // Trigger animation
    const uploadArea = document.getElementById('upload-area');
    uploadArea.classList.add('animate-pulse');
    setTimeout(() => uploadArea.classList.remove('animate-pulse'), 1000);
  };

  const removeDocument = (index) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const nextStep = () => {
    setStep(step + 1);
    // Scroll to top of form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = () => {
    setStep(step - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Enhanced input field component
  const InputField = ({ label, name, value, onChange, type = 'text', icon, placeholder, required = true }) => (
    <div className="mb-4 transition-all duration-200">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className={`relative rounded-md shadow-sm transition-all duration-200 ${activeField === name ? 'ring-2 ring-blue-500' : ''}`}>
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setActiveField(name)}
          onBlur={() => setActiveField(null)}
          placeholder={placeholder}
          className={`block w-full ${icon ? 'pl-10' : 'pl-3'} pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition-all duration-200`}
          required={required}
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">File a New Case</h1>
          <p className="text-lg text-gray-600">Submit your case to the court electronically</p>
        </div>

        {/* Progress Steps with animation */}
        <div className="mb-8">
          <nav className="flex items-center justify-center">
            <ol className="flex items-center space-x-8">
              {[1, 2, 3].map((stepNumber) => (
                <li key={stepNumber} className="flex items-center">
                  <span className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${step === stepNumber ? 'bg-blue-600 text-white scale-110' : step > stepNumber ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'}`}>
                    {step > stepNumber ? <FaCheckCircle className="text-green-600" /> : stepNumber}
                  </span>
                  {stepNumber < 3 && (
                    <span className={`h-1 w-16 transition-all duration-300 ${step > stepNumber ? 'bg-green-100' : 'bg-gray-200'}`}></span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-4 text-center text-sm text-gray-600 font-medium">
            {step === 1 && 'Case Information'}
            {step === 2 && 'Upload Documents'}
            {step === 3 && 'Review & Submit'}
          </div>
        </div>

        {!isSubmitted ? (
          <div className="bg-white shadow-xl rounded-lg overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Case Information */}
              {step === 1 && (
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Case Information</h2>
                  
                  <div className="mb-8">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Case Type</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {caseTypes.map((type) => (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() => {
                            setCaseType(type.value);
                            // Add click animation
                            const btn = document.getElementById(`case-type-${type.value}`);
                            btn.classList.add('ring-2', 'ring-blue-500', 'scale-105');
                            setTimeout(() => {
                              btn.classList.remove('ring-2', 'ring-blue-500', 'scale-105');
                            }, 300);
                          }}
                          id={`case-type-${type.value}`}
                          className={`p-4 border rounded-lg flex items-center transition-all duration-200 ${caseType === type.value ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-300 hover:border-blue-300 hover:shadow-sm'}`}
                        >
                          {React.cloneElement(type.icon, { className: `text-xl ${caseType === type.value ? 'text-blue-600' : 'text-gray-600'}` })}
                          <span className={`ml-2 ${caseType === type.value ? 'font-medium text-blue-800' : 'text-gray-700'}`}>{type.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Plaintiff Information</h3>
                      <InputField
                        label="Full Name"
                        name="plaintiffName"
                        value={formData.plaintiffName}
                        onChange={handleInputChange}
                        icon={<FaUser className="h-5 w-5 text-gray-400" />}
                        placeholder="Plaintiff's full name"
                      />
                      <InputField
                        label="Contact Information"
                        name="plaintiffContact"
                        value={formData.plaintiffContact}
                        onChange={handleInputChange}
                        icon={<FaMobileAlt className="h-5 w-5 text-gray-400" />}
                        placeholder="Phone or email"
                      />
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Defendant Information</h3>
                      <InputField
                        label="Full Name"
                        name="defendantName"
                        value={formData.defendantName}
                        onChange={handleInputChange}
                        icon={<FaUser className="h-5 w-5 text-gray-400" />}
                        placeholder="Defendant's full name"
                      />
                      <InputField
                        label="Contact Information"
                        name="defendantContact"
                        value={formData.defendantContact}
                        onChange={handleInputChange}
                        icon={<FaMobileAlt className="h-5 w-5 text-gray-400" />}
                        placeholder="Phone or email (if known)"
                      />
                    </div>
                  </div>

                  <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                    <InputField
                      label="Case Description"
                      name="caseDescription"
                      value={formData.caseDescription}
                      onChange={handleInputChange}
                      type="textarea"
                      placeholder="Describe the case details..."
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <InputField
                        label="Location of Incident"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        icon={<FaMapMarkerAlt className="h-5 w-5 text-gray-400" />}
                        placeholder="Where did the incident occur?"
                      />
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <InputField
                        label="Date of Incident"
                        name="dateOfIncident"
                        value={formData.dateOfIncident}
                        onChange={handleInputChange}
                        type="date"
                        icon={<FaCalendarAlt className="h-5 w-5 text-gray-400" />}
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      type="button"
                      onClick={nextStep}
                      className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 hover:shadow-md transform hover:-translate-y-1"
                    >
                      Next Step <FaChevronRight className="inline ml-1" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Upload Documents */}
              {step === 2 && (
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Upload Documents</h2>
                  
                  <div 
                    id="upload-area"
                    className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 cursor-pointer"
                    onClick={() => document.getElementById('file-upload').click()}
                  >
                    <div className="flex justify-center">
                      <FaPaperclip className="h-12 w-12 text-gray-400" />
                    </div>
                    <h3 className="mt-2 text-lg font-medium text-gray-900">Drag and drop files here</h3>
                    <p className="mt-1 text-sm text-gray-600">or</p>
                    <label htmlFor="file-upload" className="mt-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer transition-all duration-200 transform hover:scale-105">
                      <FaPlus className="mr-2" />
                      <span>Select files</span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        onChange={handleFileUpload}
                        multiple
                      />
                    </label>
                    <p className="mt-1 text-xs text-gray-500">
                      PDF, DOC, DOCX, JPG, PNG up to 10MB
                    </p>
                  </div>

                  {formData.documents.length > 0 && (
                    <div className="mt-8">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-medium text-gray-900">Selected Documents ({formData.documents.length})</h3>
                        <button
                          type="button"
                          onClick={() => setShowDocuments(!showDocuments)}
                          className="text-blue-600 hover:text-blue-800 flex items-center"
                        >
                          {showDocuments ? 'Hide' : 'Show'} {showDocuments ? <FaChevronUp className="ml-1" /> : <FaChevronDown className="ml-1" />}
                        </button>
                      </div>
                      
                      {showDocuments && (
                        <ul className="border border-gray-200 rounded-md divide-y divide-gray-200">
                          {formData.documents.map((file, index) => (
                            <li key={index} className="pl-3 pr-4 py-3 flex items-center justify-between text-sm hover:bg-gray-50 transition-colors duration-150">
                              <div className="w-0 flex-1 flex items-center">
                                <FaFileAlt className="flex-shrink-0 h-5 w-5 text-gray-400" />
                                <span className="ml-2 flex-1 w-0 truncate">{file.name}</span>
                                <span className="ml-2 text-gray-500">{Math.round(file.size / 1024)} KB</span>
                              </div>
                              <div className="ml-4 flex-shrink-0">
                                <button
                                  type="button"
                                  onClick={() => removeDocument(index)}
                                  className="font-medium text-red-600 hover:text-red-500 p-1 rounded-full hover:bg-red-50 transition-colors duration-200"
                                >
                                  <FaTimes />
                                </button>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  <div className="mt-8 flex justify-between">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-3 border border-gray-300 font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 hover:shadow-md"
                    >
                      <FaChevronLeft className="inline mr-1" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 hover:shadow-md transform hover:-translate-y-1"
                    >
                      Next Step <FaChevronRight className="inline ml-1" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Review & Submit */}
              {step === 3 && (
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Review & Submit</h2>
                  
                  <div className="bg-blue-50 p-6 rounded-lg mb-8 border border-blue-100">
                    <h3 className="text-lg font-medium text-blue-800 mb-4">Case Summary</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h4 className="font-medium text-gray-700 mb-2">Case Type</h4>
                        <p className="text-gray-900 font-medium">
                          {caseTypes.find(type => type.value === caseType)?.label}
                        </p>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm">
                        <h4 className="font-medium text-gray-700 mb-2">Date Submitted</h4>
                        <p className="text-gray-900 font-medium">
                          {new Date().toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        type="button"
                        className="w-full p-4 bg-gray-50 text-left flex justify-between items-center hover:bg-gray-100 transition-colors duration-200"
                        onClick={() => setShowSection('partyInfo')}
                      >
                        <h3 className="text-lg font-medium text-gray-900">Party Information</h3>
                        {activeSection === 'partyInfo' ? <FaChevronUp /> : <FaChevronDown />}
                      </button>
                      {activeSection === 'partyInfo' && (
                        <div className="p-4 bg-white">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-medium text-gray-700 mb-2">Plaintiff</h4>
                              <p className="text-gray-900">{formData.plaintiffName}</p>
                              <p className="text-gray-600">{formData.plaintiffContact}</p>
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-700 mb-2">Defendant</h4>
                              <p className="text-gray-900">{formData.defendantName}</p>
                              <p className="text-gray-600">{formData.defendantContact}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        type="button"
                        className="w-full p-4 bg-gray-50 text-left flex justify-between items-center hover:bg-gray-100 transition-colors duration-200"
                        onClick={() => setShowSection('caseDetails')}
                      >
                        <h3 className="text-lg font-medium text-gray-900">Case Details</h3>
                        {activeSection === 'caseDetails' ? <FaChevronUp /> : <FaChevronDown />}
                      </button>
                      {activeSection === 'caseDetails' && (
                        <div className="p-4 bg-white">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                              <h4 className="font-medium text-gray-700 mb-1">Location</h4>
                              <p className="text-gray-900">{formData.location || 'Not specified'}</p>
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-700 mb-1">Date of Incident</h4>
                              <p className="text-gray-900">{formData.dateOfIncident || 'Not specified'}</p>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-700 mb-1">Description</h4>
                            <p className="text-gray-900 whitespace-pre-line">{formData.caseDescription}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        type="button"
                        className="w-full p-4 bg-gray-50 text-left flex justify-between items-center hover:bg-gray-100 transition-colors duration-200"
                        onClick={() => setShowSection('documents')}
                      >
                        <h3 className="text-lg font-medium text-gray-900">Documents ({formData.documents.length})</h3>
                        {activeSection === 'documents' ? <FaChevronUp /> : <FaChevronDown />}
                      </button>
                      {activeSection === 'documents' && formData.documents.length > 0 && (
                        <div className="p-4 bg-white">
                          <ul className="divide-y divide-gray-200">
                            {formData.documents.map((file, index) => (
                              <li key={index} className="py-3 flex justify-between items-center">
                                <div className="flex items-center">
                                  <FaFileAlt className="flex-shrink-0 h-5 w-5 text-gray-400" />
                                  <span className="ml-3 text-gray-900 truncate max-w-xs">{file.name}</span>
                                </div>
                                <span className="text-sm text-gray-500">{Math.round(file.size / 1024)} KB</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-10 flex justify-between border-t border-gray-200 pt-6">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-3 border border-gray-300 font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 hover:shadow-md"
                    >
                      <FaChevronLeft className="inline mr-1" /> Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-3 bg-blue-600 text-white font-medium rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 hover:shadow-md transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? (
                        <>
                          <FaSpinner className="animate-spin inline mr-2" />
                          Submitting...
                        </>
                      ) : (
                        'Submit Case'
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        ) : (
          <div className="bg-white shadow-xl rounded-lg overflow-hidden transform transition-all duration-500 hover:shadow-2xl">
            <div className="p-8 text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 animate-bounce">
                <FaCheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="mt-4 text-2xl font-bold text-gray-900">Case Submitted Successfully</h2>
              <p className="mt-2 text-lg text-gray-600">
                Your case has been received and is being processed.
              </p>
              
              <div className="mt-8 bg-blue-50 p-6 rounded-lg border border-blue-200 max-w-md mx-auto transform transition-all duration-300 hover:scale-[1.02]">
                <h3 className="text-lg font-medium text-blue-800 mb-4">Case Details</h3>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Case Reference:</span>
                    <span className="font-medium text-gray-900">CR-{Math.floor(Math.random() * 1000000)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date Submitted:</span>
                    <span className="font-medium text-gray-900">{new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Case Type:</span>
                    <span className="font-medium text-gray-900">
                      {caseTypes.find(type => type.value === caseType)?.label}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <p className="text-sm text-gray-600 mb-6 max-w-lg mx-auto">
                  You will receive a confirmation email with further instructions. A court representative may contact you if additional information is required.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a
                    href="#"
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 hover:shadow-md transform hover:-translate-y-1"
                  >
                    View Case Status
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 hover:shadow-md"
                  >
                    Print Confirmation
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileNewCase;