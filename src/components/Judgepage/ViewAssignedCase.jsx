import React, { useState } from "react";
import { 
  FiCalendar, FiClock, FiSearch, FiPrinter, FiDownload, 
  FiAlertCircle, FiFileText, FiUsers, FiMessageSquare,
  FiBell, FiEdit, FiEye, FiX, FiSave, FiCheck
} from "react-icons/fi";
import { 
  FaBalanceScale, FaGavel, FaUserTie, FaExclamationTriangle,
  FaClipboardList, FaStickyNote, FaRegCalendarCheck
} from "react-icons/fa";
import { GiSandsOfTime, GiScrollQuill } from "react-icons/gi";

// Modal Components
const CaseDetailsModal = ({ caseData, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Case Details: {caseData.caseNumber}</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <FiX className="h-5 w-5 text-gray-600" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Basic Info */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl">
                <div className="flex items-center space-x-3 mb-4">
                  {caseData.caseType === 'Civil' && <FaBalanceScale className="h-8 w-8 text-blue-600" />}
                  {caseData.caseType === 'Criminal' && <FaGavel className="h-8 w-8 text-red-600" />}
                  {caseData.caseType === 'Family' && <FaUserTie className="h-8 w-8 text-purple-600" />}
                  <div>
                    <h3 className="font-bold text-xl text-gray-800">{caseData.caseNumber}</h3>
                    <p className="text-gray-600">{caseData.caseType} Case</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider">Case Title</label>
                    <p className="font-semibold text-gray-800 mt-1">{caseData.caseTitle}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider">Status</label>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-1 ${
                        caseData.status === 'Pre-Trial' ? 'bg-blue-100 text-blue-800' :
                        caseData.status === 'Discovery' ? 'bg-indigo-100 text-indigo-800' :
                        caseData.status === 'Mediation' ? 'bg-purple-100 text-purple-800' :
                        caseData.status === 'Trial' ? 'bg-orange-100 text-orange-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {caseData.status}
                      </span>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</label>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-1 ${
                        caseData.priority === 'High' ? 'bg-red-100 text-red-800' :
                        caseData.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {caseData.priority}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white border border-gray-200 p-5 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                  <FiCalendar className="mr-2 text-blue-600" />
                  Hearing Schedule
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500">Next Hearing</label>
                    <div className="flex items-center mt-1">
                      <FiClock className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="font-medium">{new Date(caseData.nextHearingDate).toLocaleDateString('en-US', { 
                        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
                      })}</span>
                    </div>
                    <div className="ml-6 text-gray-600">
                      {caseData.nextHearingTime} • {caseData.courtroom}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-gray-500">Case Age</label>
                    <div className="flex items-center mt-1">
                      <GiSandsOfTime className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="font-medium">{caseData.caseAge} days</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Middle Column - Parties & Documents */}
            <div className="space-y-6">
              <div className="bg-white border border-gray-200 p-5 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                  <FiUsers className="mr-2 text-indigo-600" />
                  Parties Involved
                </h4>
                <div className="space-y-3">
                  {caseData.parties.map((party, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm font-medium text-gray-800">{party.name}</div>
                      <div className="text-xs text-gray-500 mt-1">{party.role}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white border border-gray-200 p-5 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                  <FiFileText className="mr-2 text-green-600" />
                  Case Documents
                </h4>
                <div className="space-y-2">
                  {Array.from({ length: caseData.documents }, (_, i) => (
                    <div key={i} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                      <div className="flex items-center">
                        <FiFileText className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-700">Document {i + 1}.pdf</span>
                      </div>
                      <button className="text-blue-600 hover:text-blue-800 text-xs font-medium">
                        View
                      </button>
                    </div>
                  ))}
                  <button className="w-full py-2 border border-dashed border-gray-300 rounded-lg text-gray-500 hover:text-gray-700 hover:border-gray-400 transition-colors text-sm">
                    + Add Document
                  </button>
                </div>
              </div>
            </div>
            
            {/* Right Column - Case Summary & Actions */}
            <div className="space-y-6">
              <div className="bg-white border border-gray-200 p-5 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-3">Case Summary</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{caseData.caseSummary}</p>
                
                <h4 className="font-bold text-gray-800 mt-5 mb-3">Last Action</h4>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-700">{caseData.lastAction}</p>
                  <p className="text-xs text-gray-500 mt-1">Pending for {caseData.daysPending} days</p>
                </div>
                
                {caseData.flags && caseData.flags.length > 0 && (
                  <>
                    <h4 className="font-bold text-gray-800 mt-5 mb-3">Special Flags</h4>
                    <div className="space-y-2">
                      {caseData.flags.map((flag, index) => (
                        <div key={index} className="flex items-center p-2 bg-yellow-50 rounded-lg">
                          <FiAlertCircle className="h-4 w-4 text-yellow-600 mr-2" />
                          <span className="text-sm text-yellow-700">{flag}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-5 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-3">Quick Actions</h4>
                <div className="grid grid-cols-2 gap-2">
                  <button className="flex flex-col items-center justify-center p-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all">
                    <FiBell className="h-5 w-5 text-blue-600 mb-1" />
                    <span className="text-xs font-medium text-gray-700">Set Reminder</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-3 bg-white border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all">
                    <GiScrollQuill className="h-5 w-5 text-green-600 mb-1" />
                    <span className="text-xs font-medium text-gray-700">Draft Order</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="sticky bottom-0 bg-white border-t px-6 py-4 flex justify-end space-x-3">
          <button 
            onClick={onClose}
            className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Close
          </button>
          <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center">
            <FiSave className="mr-2" />
            Save Notes
          </button>
        </div>
      </div>
    </div>
  );
};

const AddNoteModal = ({ caseData, isOpen, onClose, onSave }) => {
  const [note, setNote] = useState("");
  const [category, setCategory] = useState("general");

  if (!isOpen) return null;

  const handleSave = () => {
    if (note.trim()) {
      onSave(caseData.id, note, category);
      setNote("");
      onClose();
    }
  };

  return (
           <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="px-6 py-4 border-b flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Add Judicial Note</h2>
            <p className="text-sm text-gray-600">{caseData.caseNumber}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <FiX className="h-5 w-5 text-gray-600" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Note Category
            </label>
            <div className="grid grid-cols-2 gap-2">
              {['general', 'evidence', 'witness', 'procedural', 'substantive'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`px-3 py-2 text-sm rounded-lg border ${
                    category === cat 
                      ? 'border-blue-500 bg-blue-50 text-blue-700' 
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => setCategory(cat)}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Note
            </label>
            <textarea
              className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              placeholder="Enter your judicial notes here..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <div className="flex justify-between mt-2">
              <span className="text-xs text-gray-500">
                Note will be saved to case file
              </span>
              <span className={`text-xs ${
                note.length > 500 ? 'text-red-500' : 'text-gray-500'
              }`}>
                {note.length}/500
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <FiCheck className="h-4 w-4 text-green-500" />
            <span>Note will be timestamped and attributed to your judicial account</span>
          </div>
        </div>
        
        <div className="px-6 py-4 border-t flex justify-end space-x-3">
          <button 
            onClick={onClose}
            className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            disabled={!note.trim()}
            className={`px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center ${
              note.trim() 
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
          >
            <FiSave className="mr-2" />
            Save Note
          </button>
        </div>
      </div>
    </div>
  );
};

const SetReminderModal = ({ caseData, isOpen, onClose, onSetReminder }) => {
  const [reminderDate, setReminderDate] = useState("");
  const [reminderTime, setReminderTime] = useState("09:00");
  const [reminderType, setReminderType] = useState("hearing");
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    const reminderData = {
      caseId: caseData.id,
      caseNumber: caseData.caseNumber,
      date: reminderDate,
      time: reminderTime,
      type: reminderType,
      notes
    };
    onSetReminder(reminderData);
    onClose();
  };

  return (
       <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="px-6 py-4 border-b flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Set Case Reminder</h2>
            <p className="text-sm text-gray-600">{caseData.caseNumber}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <FiX className="h-5 w-5 text-gray-600" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reminder Type
            </label>
            <select
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={reminderType}
              onChange={(e) => setReminderType(e.target.value)}
            >
              <option value="hearing">Hearing Preparation</option>
              <option value="decision">Decision Deadline</option>
              <option value="evidence">Evidence Review</option>
              <option value="procedural">Procedural Deadline</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={reminderDate}
                onChange={(e) => setReminderDate(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time
              </label>
              <input
                type="time"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes (Optional)
            </label>
            <textarea
              className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              placeholder="Add reminder details..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-start">
              <FiBell className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <p className="text-sm text-blue-700">
                  Reminders will appear on your dashboard and you'll receive notifications.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="px-6 py-4 border-t flex justify-end space-x-3">
          <button 
            onClick={onClose}
            className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium flex items-center"
          >
            <FiBell className="mr-2" />
            Set Reminder
          </button>
        </div>
      </div>
    </div>
  );
};

const DraftDecisionModal = ({ caseData, isOpen, onClose, onSaveDraft }) => {
  const [draftType, setDraftType] = useState("order");
  const [draftContent, setDraftContent] = useState("");
  const [templates, setTemplates] = useState([
    "Standard Judgment Template",
    "Evidentiary Order",
    "Procedural Ruling",
    "Case Dismissal",
    "Default Judgment"
  ]);
  const [selectedTemplate, setSelectedTemplate] = useState("");

  if (!isOpen) return null;

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    // In a real app, this would load template content
    setDraftContent(`Draft content for ${template} in case ${caseData.caseNumber}...`);
  };

  const handleSaveDraft = () => {
    if (draftContent.trim()) {
      onSaveDraft(caseData.id, draftContent, draftType);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Draft Decision</h2>
            <p className="text-sm text-gray-600">{caseData.caseNumber} - {caseData.caseTitle}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <FiX className="h-5 w-5 text-gray-600" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Templates & Tools */}
            <div className="space-y-6">
              <div className="bg-gray-50 p-5 rounded-xl">
                <h3 className="font-bold text-gray-800 mb-3">Decision Type</h3>
                <div className="space-y-2">
                  {['order', 'judgment', 'ruling', 'opinion'].map((type) => (
                    <button
                      key={type}
                      className={`w-full text-left px-4 py-3 rounded-lg border ${
                        draftType === type 
                          ? 'border-blue-500 bg-blue-50 text-blue-700' 
                          : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                      onClick={() => setDraftType(type)}
                    >
                      <div className="font-medium">{type.charAt(0).toUpperCase() + type.slice(1)}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {type === 'order' && 'Procedural orders and directives'}
                        {type === 'judgment' && 'Final case judgments'}
                        {type === 'ruling' && 'Evidentiary rulings'}
                        {type === 'opinion' && 'Written judicial opinions'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="bg-gray-50 p-5 rounded-xl">
                <h3 className="font-bold text-gray-800 mb-3">Legal Templates</h3>
                <div className="space-y-2">
                  {templates.map((template) => (
                    <button
                      key={template}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                        selectedTemplate === template 
                          ? 'bg-blue-100 text-blue-700 border border-blue-300' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      onClick={() => handleTemplateSelect(template)}
                    >
                      {template}
                    </button>
                  ))}
                </div>
                <button className="w-full mt-3 py-2 border border-dashed border-gray-300 rounded-lg text-gray-500 hover:text-gray-700 hover:border-gray-400 transition-colors text-sm">
                  + Add Custom Template
                </button>
              </div>
            </div>
            
            {/* Middle & Right Column - Editor */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                <div className="border-b px-4 py-3 bg-gray-50">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-700">Judicial Draft</span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                        Auto-saved
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                        Spell Check
                      </button>
                      <button className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                        Format
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="p-4">
                  <textarea
                    className="w-full h-96 p-4 border-0 focus:ring-0 resize-none font-serif text-gray-700 leading-relaxed"
                    placeholder="Begin drafting your decision here..."
                    value={draftContent}
                    onChange={(e) => setDraftContent(e.target.value)}
                  />
                  
                  <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span>{draftContent.length} characters</span>
                      <span>{draftContent.split(/\s+/).length} words</span>
                    </div>
                    <div className="flex items-center">
                      <FiCheck className="h-4 w-4 text-green-500 mr-1" />
                      <span>Draft saved to secure judicial database</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 bg-gray-50 p-5 rounded-xl">
                <h3 className="font-bold text-gray-800 mb-3">Legal Citations</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Statute § 123.45",
                    "Case Law: Smith v. Jones",
                    "Constitutional Provision",
                    "Court Rules § 5.1"
                  ].map((citation, index) => (
                    <button
                      key={index}
                      className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-left hover:border-blue-300 hover:bg-blue-50 transition-colors"
                    >
                      <div className="font-medium text-sm">{citation}</div>
                      <div className="text-xs text-gray-500 mt-1">Click to insert</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="sticky bottom-0 bg-white border-t px-6 py-4 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            <span className="font-medium">Note:</span> Drafts are confidential and accessible only to judicial staff
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={onClose}
              className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button 
              onClick={handleSaveDraft}
              className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all font-medium flex items-center"
            >
              <GiScrollQuill className="mr-2" />
              Save Draft
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Component
const ViewAssignedCase = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [viewMode, setViewMode] = useState('upcoming');
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    caseType: 'all',
    status: 'all',
    priority: 'all'
  });
  
  // Modal states
  const [modalState, setModalState] = useState({
    caseDetails: { isOpen: false, caseData: null },
    addNote: { isOpen: false, caseData: null },
    setReminder: { isOpen: false, caseData: null },
    draftDecision: { isOpen: false, caseData: null }
  });

  // Mock data for cases assigned to the judge
  const assignedCases = [
    {
      id: 1,
      caseNumber: "CR-2024-001",
      caseTitle: "State vs. Anderson",
      caseType: "Criminal",
      dateFiled: "2024-01-15",
      nextHearingDate: "2024-06-20",
      nextHearingTime: "09:00",
      status: "Pre-Trial",
      priority: "High",
      courtroom: "Courtroom 101",
      caseSummary: "Burglary charges with prior convictions. Digital evidence from security cameras pending review.",
      lastAction: "Defense motion to suppress evidence filed",
      daysPending: 45,
      caseAge: 156,
      parties: [
        { name: "Prosecutor: ADA Rodriguez", role: "Prosecution" },
        { name: "Defense Atty: James Wilson", role: "Defense" }
      ],
      documents: 5,
      notes: 3,
      flags: ["Evidence pending", "Speedy trial demand"]
    },
    {
      id: 2,
      caseNumber: "CV-2024-045",
      caseTitle: "Doe vs. Acme Corp",
      caseType: "Civil",
      dateFiled: "2024-02-10",
      nextHearingDate: "2024-06-22",
      nextHearingTime: "11:00",
      status: "Discovery",
      priority: "Medium",
      courtroom: "Courtroom 201",
      caseSummary: "Product liability claim involving industrial equipment failure. Expert witness testimonies scheduled.",
      lastAction: "Defendant's motion for summary judgment pending",
      daysPending: 22,
      caseAge: 131,
      parties: [
        { name: "Plaintiff Atty: Sarah Connor", role: "Plaintiff" },
        { name: "Defense Atty: Michael Brown", role: "Defense" }
      ],
      documents: 12,
      notes: 5,
      flags: ["Complex case", "Expert witnesses", "Technical evidence"]
    },
    {
      id: 3,
      caseNumber: "FA-2024-012",
      caseTitle: "In re: Smith Child Custody",
      caseType: "Family",
      dateFiled: "2024-03-05",
      nextHearingDate: "2024-06-25",
      nextHearingTime: "13:30",
      status: "Mediation",
      priority: "Low",
      courtroom: "Courtroom 301",
      caseSummary: "Contested custody modification with allegations of substance abuse. Guardian ad litem appointed.",
      lastAction: "Guardian ad litem report received, psychological evaluation pending",
      daysPending: 8,
      caseAge: 112,
      parties: [
        { name: "Petitioner Atty: Lisa Ray", role: "Petitioner" },
        { name: "Respondent Atty: David Miller", role: "Respondent" },
        { name: "Guardian: Dr. Sarah Johnson", role: "Guardian ad litem" }
      ],
      documents: 8,
      notes: 7,
      flags: ["Sensitive case", "Child interviews needed", "Confidential information"]
    },
    {
      id: 4,
      caseNumber: "CR-2024-008",
      caseTitle: "State vs. Martinez",
      caseType: "Criminal",
      dateFiled: "2024-04-18",
      nextHearingDate: "2024-06-18",
      nextHearingTime: "10:00",
      status: "Trial",
      priority: "High",
      courtroom: "Courtroom 102",
      caseSummary: "First-degree murder with special circumstances. Jury trial in progress with multiple witnesses.",
      lastAction: "Jury selection completed, opening statements scheduled",
      daysPending: 3,
      caseAge: 61,
      parties: [
        { name: "Prosecutor: ADA Johnson", role: "Prosecution" },
        { name: "Defense Atty: Patricia Lee", role: "Defense" }
      ],
      documents: 25,
      notes: 15,
      flags: ["Capital case", "Media attention", "Sensitive evidence"]
    }
  ];

  // Modal handlers
  const openModal = (modalName, caseData) => {
    setModalState({
      ...modalState,
      [modalName]: { isOpen: true, caseData }
    });
  };

  const closeModal = (modalName) => {
    setModalState({
      ...modalState,
      [modalName]: { isOpen: false, caseData: null }
    });
  };

  const handleAddNote = (caseId, note, category) => {
    console.log(`Note added to case ${caseId}:`, { note, category });
    // In real app, save to API
  };

  const handleSetReminder = (reminderData) => {
    console.log('Reminder set:', reminderData);
    // In real app, save to calendar/API
  };

  const handleSaveDraft = (caseId, draftContent, draftType) => {
    console.log(`Draft saved for case ${caseId}:`, { draftContent, draftType });
    // In real app, save to document system
  };

  const handlePrintDocket = () => {
    // In real app, generate printable docket
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Judicial Docket - ${selectedDate}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .case-list { width: 100%; border-collapse: collapse; }
            .case-list th, .case-list td { border: 1px solid #ddd; padding: 8px; }
            .case-list th { background-color: #f8f9fa; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Judicial Docket</h1>
            <h2>Date: ${selectedDate}</h2>
            <p>Judge: Hon. Solomon A.</p>
          </div>
          <table class="case-list">
            <thead>
              <tr>
                <th>Case Number</th>
                <th>Case Title</th>
                <th>Time</th>
                <th>Courtroom</th>
              </tr>
            </thead>
            <tbody>
              ${assignedCases.map(caseItem => `
                <tr>
                  <td>${caseItem.caseNumber}</td>
                  <td>${caseItem.caseTitle}</td>
                  <td>${caseItem.nextHearingTime}</td>
                  <td>${caseItem.courtroom}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const handleExportCases = () => {
    // In real app, export to CSV/PDF
    const csvContent = [
      ['Case Number', 'Case Title', 'Type', 'Status', 'Priority', 'Next Hearing', 'Courtroom'],
      ...assignedCases.map(caseItem => [
        caseItem.caseNumber,
        caseItem.caseTitle,
        caseItem.caseType,
        caseItem.status,
        caseItem.priority,
        `${caseItem.nextHearingDate} ${caseItem.nextHearingTime}`,
        caseItem.courtroom
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `assigned-cases-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Filter cases based on view mode, search term, and filters
  const filteredCases = assignedCases.filter(caseItem => {
    const today = new Date();
    const hearingDate = new Date(caseItem.nextHearingDate);
    
    const matchesViewMode = 
      viewMode === 'all' ||
      (viewMode === 'upcoming' && hearingDate >= today) ||
      (viewMode === 'past' && hearingDate < today);
  
    const matchesSearch = 
      caseItem.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseItem.caseTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseItem.parties.some(party => 
        party.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    
    const matchesFilters = 
      (filters.caseType === 'all' || caseItem.caseType === filters.caseType) &&
      (filters.status === 'all' || caseItem.status === filters.status) &&
      (filters.priority === 'all' || caseItem.priority === filters.priority);
    
    return matchesViewMode && matchesSearch && matchesFilters;
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pre-Trial': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Discovery': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Mediation': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Trial': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      {/* Modals */}
      {modalState.caseDetails.isOpen && (
        <CaseDetailsModal 
          caseData={modalState.caseDetails.caseData}
          isOpen={modalState.caseDetails.isOpen}
          onClose={() => closeModal('caseDetails')}
        />
      )}
      
      {modalState.addNote.isOpen && (
        <AddNoteModal 
          caseData={modalState.addNote.caseData}
          isOpen={modalState.addNote.isOpen}
          onClose={() => closeModal('addNote')}
          onSave={handleAddNote}
        />
      )}
      
      {modalState.setReminder.isOpen && (
        <SetReminderModal 
          caseData={modalState.setReminder.caseData}
          isOpen={modalState.setReminder.isOpen}
          onClose={() => closeModal('setReminder')}
          onSetReminder={handleSetReminder}
        />
      )}
      
      {modalState.draftDecision.isOpen && (
        <DraftDecisionModal 
          caseData={modalState.draftDecision.caseData}
          isOpen={modalState.draftDecision.isOpen}
          onClose={() => closeModal('draftDecision')}
          onSaveDraft={handleSaveDraft}
        />
      )}

      {/* Main Content */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          <div className="mb-6 lg:mb-0">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-2xl shadow-lg">
                <FaGavel className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">My Assigned Cases</h1>
                <p className="text-gray-600 mt-1">Hon. Judge Solomon A. • Sheka Zone 1st Instant Court</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm rounded-lg font-medium">
                Court ID: JUDGE_014
              </span>
              <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-sm rounded-lg font-medium">
                Active Cases: {assignedCases.length}
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search cases..."
                className="pl-12 pr-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full lg:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[
          {
            title: "Total Cases",
            value: assignedCases.length,
            icon: <FaClipboardList className="h-6 w-6" />,
            color: "text-blue-600",
            bg: "bg-gradient-to-br from-blue-50 to-blue-100",
            border: "border-l-4 border-blue-500",
            subtitle: "Active assignments"
          },
          {
            title: "Upcoming Hearings",
            value: assignedCases.filter(c => new Date(c.nextHearingDate) >= new Date()).length,
            icon: <FaRegCalendarCheck className="h-6 w-6" />,
            color: "text-green-600",
            bg: "bg-gradient-to-br from-green-50 to-green-100",
            border: "border-l-4 border-green-500",
            subtitle: "Next 30 days"
          },
          {
            title: "High Priority",
            value: assignedCases.filter(c => c.priority === "High").length,
            icon: <FaExclamationTriangle className="h-6 w-6" />,
            color: "text-red-600",
            bg: "bg-gradient-to-br from-red-50 to-red-100",
            border: "border-l-4 border-red-500",
            subtitle: "Needs attention"
          },
          {
            title: "Pending Decisions",
            value: assignedCases.filter(c => c.status.includes("Pending")).length,
            icon: <GiSandsOfTime className="h-6 w-6" />,
            color: "text-purple-600",
            bg: "bg-gradient-to-br from-purple-50 to-purple-100",
            border: "border-l-4 border-purple-500",
            subtitle: `Avg ${Math.round(assignedCases.reduce((acc, c) => acc + c.daysPending, 0) / assignedCases.length)} days`
          }
        ].map((stat, index) => (
          <div key={index} className={`${stat.bg} ${stat.border} rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">{stat.title}</p>
                <p className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.subtitle}</p>
              </div>
              <div className={`p-3 rounded-lg bg-white/50 ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters and Controls */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex-1">
            <div className="flex flex-wrap gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">View Mode</label>
                <div className="flex rounded-lg border border-gray-300 overflow-hidden">
                  {['upcoming', 'past', 'all'].map((mode) => (
                    <button
                      key={mode}
                      className={`px-4 py-2 text-sm font-medium transition-colors ${
                        viewMode === mode 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                      onClick={() => setViewMode(mode)}
                    >
                      {mode.charAt(0).toUpperCase() + mode.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Today's Date</label>
                <div className="relative">
                  <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Case Type</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={filters.caseType}
                  onChange={(e) => setFilters({...filters, caseType: e.target.value})}
                >
                  <option value="all">All Case Types</option>
                  <option value="Civil">Civil</option>
                  <option value="Criminal">Criminal</option>
                  <option value="Family">Family</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                >
                  <option value="all">All Statuses</option>
                  <option value="Pre-Trial">Pre-Trial</option>
                  <option value="Discovery">Discovery</option>
                  <option value="Mediation">Mediation</option>
                  <option value="Trial">Trial</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={filters.priority}
                  onChange={(e) => setFilters({...filters, priority: e.target.value})}
                >
                  <option value="all">All Priorities</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrintDocket}
              className="flex items-center justify-center px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              <FiPrinter className="mr-2" /> Print Docket
            </button>
            <button
              onClick={handleExportCases}
              className="flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-medium"
            >
              <FiDownload className="mr-2" /> Export Data
            </button>
          </div>
        </div>
      </div>

      {/* Cases List */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200">
        <div className="px-6 py-4 border-b flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {viewMode === 'upcoming' ? 'Upcoming Cases' : 
               viewMode === 'past' ? 'Past Cases' : 
               'All Assigned Cases'}
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({filteredCases.length} cases)
              </span>
            </h2>
          </div>
          <div className="text-sm text-gray-500">
            Showing {filteredCases.length} of {assignedCases.length} total
          </div>
        </div>

        {filteredCases.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {filteredCases.map(caseItem => (
              <div key={caseItem.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Left Side - Case Info */}
                  <div className="flex-1">
                    <div className="flex items-start space-x-4">
                      <div className="mt-1">
                        {caseItem.caseType === 'Civil' && 
                          <FaBalanceScale className="h-8 w-8 text-blue-600" />}
                        {caseItem.caseType === 'Criminal' && 
                          <FaGavel className="h-8 w-8 text-red-600" />}
                        {caseItem.caseType === 'Family' && 
                          <FaUserTie className="h-8 w-8 text-purple-600" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-center justify-between">
                          <div>
                            <h3 className="font-bold text-xl text-gray-800">
                              {caseItem.caseNumber}
                            </h3>
                            <p className="text-gray-600 mt-1">{caseItem.caseTitle}</p>
                          </div>
                          <div className="mt-2 md:mt-0 text-sm text-gray-500">
                            Filed: {new Date(caseItem.dateFiled).toLocaleDateString()} • 
                            Age: {caseItem.caseAge} days
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mt-4">
                          <span className={`px-3 py-1.5 text-xs font-medium rounded-full border ${getPriorityColor(caseItem.priority)}`}>
                            {caseItem.priority} Priority
                          </span>
                          <span className={`px-3 py-1.5 text-xs font-medium rounded-full border ${getStatusColor(caseItem.status)}`}>
                            {caseItem.status}
                          </span>
                          <span className="px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200 rounded-full">
                            {caseItem.documents} documents
                          </span>
                          <span className="px-3 py-1.5 text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200 rounded-full">
                            {caseItem.notes} notes
                          </span>
                        </div>
                        
                        {/* Case Details */}
                        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
                                Next Hearing
                              </h4>
                              <div className="flex items-center text-gray-700">
                                <FiCalendar className="h-4 w-4 text-gray-400 mr-2" />
                                <span className="font-medium">
                                  {new Date(caseItem.nextHearingDate).toLocaleDateString('en-US', { 
                                    weekday: 'long', month: 'short', day: 'numeric' 
                                  })}
                                </span>
                              </div>
                              <div className="flex items-center text-gray-600 ml-6 mt-1">
                                <FiClock className="h-4 w-4 text-gray-400 mr-2" />
                                {caseItem.nextHearingTime} • {caseItem.courtroom}
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
                                Parties
                              </h4>
                              <div className="space-y-2">
                                {caseItem.parties.map((party, index) => (
                                  <div key={index} className="flex items-center">
                                    <FiUsers className="h-3 w-3 text-gray-400 mr-2" />
                                    <span className="text-sm text-gray-700">{party.name}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div>
                              <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
                                Case Summary
                              </h4>
                              <p className="text-sm text-gray-600 leading-relaxed">
                                {caseItem.caseSummary}
                              </p>
                            </div>
                            
                            <div>
                              <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
                                Last Action
                              </h4>
                              <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                                <p className="text-sm text-gray-700">{caseItem.lastAction}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                  Pending for {caseItem.daysPending} days
                                </p>
                              </div>
                            </div>
                            
                            {caseItem.flags && caseItem.flags.length > 0 && (
                              <div>
                                <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
                                  Special Flags
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                  {caseItem.flags.map((flag, index) => (
                                    <span key={index} className="inline-flex items-center px-2.5 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200 rounded-full">
                                      <FiAlertCircle className="h-3 w-3 mr-1" /> {flag}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right Side - Actions */}
                  <div className="lg:w-56 flex flex-col space-y-3">
                    <button 
                      onClick={() => openModal('caseDetails', caseItem)}
                      className="flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all font-medium"
                    >
                      <FiEye className="mr-2" />
                      View Full Case
                    </button>
                    
                    <button 
                      onClick={() => openModal('addNote', caseItem)}
                      className="flex items-center justify-center px-4 py-3 bg-gray-50 text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors font-medium"
                    >
                      <FaStickyNote className="mr-2" />
                      Add Judicial Note
                    </button>
                    
                    <button 
                      onClick={() => openModal('setReminder', caseItem)}
                      className="flex items-center justify-center px-4 py-3 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl hover:bg-emerald-100 transition-colors font-medium"
                    >
                      <FiBell className="mr-2" />
                      Set Reminder
                    </button>
                    
                    {caseItem.status.includes("Trial") && (
                      <button 
                        onClick={() => openModal('draftDecision', caseItem)}
                        className="flex items-center justify-center px-4 py-3 bg-purple-50 text-purple-700 border border-purple-200 rounded-xl hover:bg-purple-100 transition-colors font-medium"
                      >
                        <GiScrollQuill className="mr-2" />
                        Draft Decision
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="inline-block p-4 bg-gray-100 rounded-full mb-4">
              <FiSearch className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No cases found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your filters or search term</p>
            <button
              onClick={() => {
                setViewMode('all');
                setSearchTerm('');
                setFilters({ caseType: 'all', status: 'all', priority: 'all' });
              }}
              className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewAssignedCase;