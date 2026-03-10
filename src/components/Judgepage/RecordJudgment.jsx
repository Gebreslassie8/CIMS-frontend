import React, { useState } from 'react';
import { 
  Save, 
  Search, 
  FileText, 
  Calendar, 
  User, 
  Upload, 
  Eye,
  Download,
  Clock,
  AlertCircle,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

const RecordDecision = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCase, setSelectedCase] = useState(null);
  const [formData, setFormData] = useState({
    caseNumber: '',
    decisionDate: new Date().toISOString().split('T')[0],
    decisionType: '',
    judgment: '',
    verdict: '',
    fineAmount: '',
    imprisonment: '',
    probation: '',
    additionalNotes: '',
    attachments: []
  });

  // Mock cases pending decision
  const pendingCases = [
    {
      id: 'CR-2024-001',
      caseNumber: 'CR-2024-001',
      title: 'State vs. John Doe',
      type: 'Criminal',
      lastHearing: '2024-02-10',
      parties: ['State Prosecutor', 'John Doe (Accused)'],
      advocate: 'Adv. Michael Johnson',
      nextHearing: '2024-02-15',
      caseSummary: 'Robbery case with CCTV evidence. Final arguments completed.',
      evidence: ['CCTV Footage', 'Witness Statements', 'Recovered Items']
    },
    {
      id: 'CV-2024-045',
      caseNumber: 'CV-2024-045',
      title: 'Smith vs. Johnson Corporation',
      type: 'Civil',
      lastHearing: '2024-02-05',
      parties: ['Mr. Robert Smith (Plaintiff)', 'Johnson Corporation (Defendant)'],
      advocate: 'Adv. Sarah Williams',
      nextHearing: '2024-02-20',
      caseSummary: 'Contract dispute regarding service delivery. Evidence submission completed.',
      evidence: ['Contract Agreement', 'Email Correspondence', 'Payment Records']
    },
    {
      id: 'FL-2024-023',
      caseNumber: 'FL-2024-023',
      title: 'In re: Marriage of Anderson',
      type: 'Family',
      lastHearing: '2024-02-03',
      parties: ['Mr. David Anderson', 'Mrs. Sarah Anderson'],
      advocate: 'Adv. James Miller',
      nextHearing: '2024-02-10',
      caseSummary: 'Divorce proceedings with child custody dispute. Mediation failed.',
      evidence: ['Marriage Certificate', 'Financial Statements', 'Child Reports']
    }
  ];

  // Decision types based on case type
  const decisionTypes = {
    Criminal: ['Guilty', 'Not Guilty', 'Case Dismissed', 'Acquitted'],
    Civil: ['Plaintiff Wins', 'Defendant Wins', 'Case Dismissed', 'Settlement Approved'],
    Family: ['Divorce Granted', 'Custody Awarded', 'Maintenance Ordered', 'Case Dismissed'],
    Property: ['Claim Allowed', 'Claim Dismissed', 'Compensation Awarded', 'Case Transferred']
  };

  // Filter cases
  const filteredCases = pendingCases.filter(caseItem =>
    caseItem.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    caseItem.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle case selection
  const handleCaseSelect = (caseItem) => {
    setSelectedCase(caseItem);
    setFormData(prev => ({
      ...prev,
      caseNumber: caseItem.caseNumber
    }));
  };

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...files.map(file => ({
        name: file.name,
        size: file.size,
        type: file.type.split('/')[1]
      }))]
    }));
  };

  // Remove attachment
  const removeAttachment = (index) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
  };

  // Submit decision
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedCase) {
      alert('Please select a case first');
      return;
    }

    // In a real app, you would send this to your backend
    console.log('Submitting decision:', {
      ...formData,
      selectedCase
    });

    alert('Decision recorded successfully!');
    
    // Reset form
    setFormData({
      caseNumber: '',
      decisionDate: new Date().toISOString().split('T')[0],
      decisionType: '',
      judgment: '',
      verdict: '',
      fineAmount: '',
      imprisonment: '',
      probation: '',
      additionalNotes: '',
      attachments: []
    });
    setSelectedCase(null);
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Record Decision / Judgment</h1>
            <p className="text-gray-600 mt-1">Enter final judgment and case decisions</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center px-4 py-2 bg-white border rounded-lg hover:bg-gray-50">
              <Download size={18} className="mr-2" />
              Download Template
            </button>
            <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <FileText size={18} className="mr-2" />
              Past Decisions
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Case Selection */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <Search className="mr-2" size={20} />
              Select Case
            </h2>
            
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by case number or title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Cases List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredCases.map((caseItem) => (
                <div
                  key={caseItem.id}
                  onClick={() => handleCaseSelect(caseItem)}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedCase?.id === caseItem.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          caseItem.type === 'Criminal' ? 'bg-red-100 text-red-800' :
                          caseItem.type === 'Civil' ? 'bg-blue-100 text-blue-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {caseItem.type}
                        </span>
                        <span className="text-xs text-gray-500">
                          <Clock size={12} className="inline mr-1" />
                          Last hearing: {new Date(caseItem.lastHearing).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="font-bold text-gray-800">{caseItem.caseNumber}</h3>
                      <p className="text-sm text-gray-600">{caseItem.title}</p>
                    </div>
                    <ChevronRight size={20} className="text-gray-400" />
                  </div>
                </div>
              ))}
            </div>

            {/* No Cases */}
            {filteredCases.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <FileText size={32} className="mx-auto mb-2 opacity-50" />
                <p>No cases found</p>
              </div>
            )}
          </div>

          {/* Selected Case Info */}
          {selectedCase && (
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <FileText className="mr-2" size={20} />
                Case Information
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Case Number
                  </label>
                  <div className="p-3 bg-gray-50 rounded-lg font-medium">
                    {selectedCase.caseNumber}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Parties Involved
                  </label>
                  <div className="space-y-2">
                    {selectedCase.parties.map((party, index) => (
                      <div key={index} className="flex items-center p-2 bg-gray-50 rounded">
                        <User size={16} className="text-gray-400 mr-2" />
                        <span className="text-sm">{party}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Case Summary
                  </label>
                  <div className="p-3 bg-gray-50 rounded-lg text-sm">
                    {selectedCase.caseSummary}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Evidence Submitted
                  </label>
                  <div className="space-y-1">
                    {selectedCase.evidence.map((item, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <ChevronRight size={12} className="mr-2" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Decision Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-lg font-semibold mb-6 flex items-center">
              <FileText className="mr-2" size={20} />
              Record Decision
            </h2>

            {/* Case Selection Alert */}
            {!selectedCase && (
              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center">
                  <AlertCircle size={20} className="text-yellow-600 mr-3" />
                  <div>
                    <p className="font-medium text-yellow-800">No case selected</p>
                    <p className="text-sm text-yellow-700 mt-1">
                      Please select a case from the left panel to record a decision
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Decision Form */}
            {selectedCase && (
              <div className="space-y-6">
                {/* Decision Date and Type */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Decision Date *
                    </label>
                    <div className="flex items-center">
                      <Calendar size={20} className="text-gray-400 mr-2" />
                      <input
                        type="date"
                        name="decisionDate"
                        value={formData.decisionDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Decision Type *
                    </label>
                    <select
                      name="decisionType"
                      value={formData.decisionType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Select decision type</option>
                      {decisionTypes[selectedCase.type]?.map((type, index) => (
                        <option key={index} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Verdict */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Verdict / Outcome *
                  </label>
                  <select
                    name="verdict"
                    value={formData.verdict}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select verdict</option>
                    <option value="Convicted">Convicted</option>
                    <option value="Acquitted">Acquitted</option>
                    <option value="Case Dismissed">Case Dismissed</option>
                    <option value="Settled">Settled</option>
                    <option value="Appeal Allowed">Appeal Allowed</option>
                    <option value="Appeal Dismissed">Appeal Dismissed</option>
                  </select>
                </div>

                {/* Judgment Text */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Judgment Text *
                  </label>
                  <textarea
                    name="judgment"
                    value={formData.judgment}
                    onChange={handleInputChange}
                    rows={6}
                    placeholder="Enter the detailed judgment text here..."
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Minimum 100 characters. Use clear, concise language.
                  </p>
                </div>

                {/* Penalties (for criminal cases) */}
                {selectedCase.type === 'Criminal' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fine Amount (ETB)
                      </label>
                      <input
                        type="number"
                        name="fineAmount"
                        value={formData.fineAmount}
                        onChange={handleInputChange}
                        placeholder="0.00"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Imprisonment
                      </label>
                      <input
                        type="text"
                        name="imprisonment"
                        value={formData.imprisonment}
                        onChange={handleInputChange}
                        placeholder="e.g., 5 years"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Probation Period
                      </label>
                      <input
                        type="text"
                        name="probation"
                        value={formData.probation}
                        onChange={handleInputChange}
                        placeholder="e.g., 2 years"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                )}

                {/* Additional Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    name="additionalNotes"
                    value={formData.additionalNotes}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Any additional comments or observations..."
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* File Attachments */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Attach Documents
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload size={24} className="text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-3">
                      Drag & drop files here, or click to browse
                    </p>
                    <input
                      type="file"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer inline-block"
                    >
                      Browse Files
                    </label>
                  </div>

                  {/* Attachments List */}
                  {formData.attachments.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {formData.attachments.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            <FileText size={16} className="text-blue-500 mr-3" />
                            <div>
                              <div className="font-medium">{file.name}</div>
                              <div className="text-sm text-gray-500">{formatFileSize(file.size)} • {file.type}</div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeAttachment(index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-6 border-t">
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                  >
                    <Save size={20} className="mr-2" />
                    Record Decision
                  </button>
                  <p className="text-sm text-gray-500 mt-2 text-center">
                    By submitting, you confirm this is the final judgment for {selectedCase.caseNumber}
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default RecordDecision;