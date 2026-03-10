import { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { 
  FileUp, 
  FileText, 
  Hash, 
  UploadCloud, 
  FileCheck, 
  Search, 
  Clock, 
  AlertCircle,
  User,
  Calendar,
  Eye,
  Download,
  X
} from "lucide-react";
import Colors from '../../stayles/Colors';

// ------------------
// MOCK DATA & TYPES
// ------------------
const mockCases = [
  { id: "CIV-2025-001", title: "Property Dispute – Abebe vs Kebede", status: "Active", lastUpdated: "2025-01-15", clientName: "Abebe Kebede" },
  { id: "CR-2025-014", title: "Criminal Assault Case – State vs Mulugeta", status: "Active", lastUpdated: "2025-01-10", clientName: "Mulugeta Alemu" },
  { id: "CIV-2025-019", title: "Family Case – Divorce Petition", status: "Pending", lastUpdated: "2025-01-05", clientName: "Hana Girma" },
  { id: "CIV-2024-045", title: "Contract Breach – XYZ Corp vs ABC Ltd", status: "Closed", lastUpdated: "2024-12-20", clientName: "XYZ Corporation" },
  { id: "CR-2025-007", title: "Theft Case – State vs Daniel", status: "Active", lastUpdated: "2025-01-12", clientName: "Daniel Tesfaye" },
];

const petitionTypes = [
  { value: "motion", label: "Motion" },
  { value: "appeal", label: "Appeal" },
  { value: "complaint", label: "Complaint" },
  { value: "response", label: "Response" },
  { value: "amendment", label: "Amendment" },
  { value: "other", label: "Other" },
];

// Recent uploads history
const recentUploads = [
  { id: 1, fileName: "Motion_to_Dismiss.pdf", date: "2025-01-14", caseId: "CIV-2025-001", status: "Submitted" },
  { id: 2, fileName: "Appeal_Brief.pdf", date: "2025-01-12", caseId: "CR-2025-014", status: "Under Review" },
  { id: 3, fileName: "Complaint_Amendment.pdf", date: "2025-01-10", caseId: "CIV-2025-019", status: "Approved" },
];

// ------------------
// VALIDATION SCHEMA
// ------------------
const UploadPetitionSchema = Yup.object().shape({
  caseId: Yup.string().required("Case ID is required"),
  petitionType: Yup.string().required("Petition type is required"),
  description: Yup.string()
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description cannot exceed 500 characters")
    .required("Description is required"),
  urgency: Yup.string().required("Please select urgency level"),
  file: Yup.mixed()
    .required("Petition file is required")
    .test("fileFormat", "Only PDF files allowed", (value) => {
      return value && value.type === "application/pdf";
    })
    .test("fileSize", "File size must be less than 10MB", (value) => {
      return value && value.size <= 10 * 1024 * 1024;
    }),
});

function UploadPetitions() {
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCase, setSelectedCase] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false); // Add modal state
  const [previewUrl, setPreviewUrl] = useState("");
  const [formKey, setFormKey] = useState(0);

  // Filter cases based on search
  const filteredCases = mockCases.filter(caseItem =>
    caseItem.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    caseItem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    caseItem.clientName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFileSelect = (event, setFieldValue) => {
    const selected = event.target.files[0];
    if (selected) {
      setFieldValue("file", selected);
      setFileName(selected.name);
      setFileSize(`${(selected.size / 1024 / 1024).toFixed(2)} MB`);
      
      // Create preview URL
      const fileUrl = URL.createObjectURL(selected);
      setPreviewUrl(fileUrl);
      setShowPreview(true);
    }
  };

  const handlePreviewClick = () => {
    setShowPreviewModal(true);
  };

  const closePreviewModal = () => {
    setShowPreviewModal(false);
  };

  const handleCaseSelect = (caseId, setFieldValue) => {
    setFieldValue("caseId", caseId);
    const foundCase = mockCases.find(c => c.id === caseId);
    setSelectedCase(foundCase);
  };

  const simulateUpload = (values, setSubmitting, resetForm) => {
    setIsUploading(true);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          
          // Simulate successful upload
          setTimeout(() => {
            alert(`✅ Petition uploaded successfully!\n\nCase: ${values.caseId}\nType: ${values.petitionType}\nFile: ${values.file.name}`);
            
            // Reset the form completely
            resetForm();
            setSubmitting(false);
            
            // Clear all state variables
            setUploadProgress(0);
            setFileName("");
            setFileSize("");
            setSelectedCase(null);
            setSearchQuery("");
            setShowPreview(false);
            setShowPreviewModal(false);
            
            // Force form reset by changing key
            setFormKey(prevKey => prevKey + 1);
            
            // Cleanup preview URL
            if (previewUrl) {
              URL.revokeObjectURL(previewUrl);
              setPreviewUrl("");
            }
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log("Uploading petition:", values);
    simulateUpload(values, setSubmitting, resetForm);
  };

  const handleDownloadTemplate = () => {
    alert("📄 Downloading petition template...");
    // In real app, this would download a template file
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Cleanup preview URL on unmount
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // Inline styles using Colors
  const styles = {
    primaryButton: {
      backgroundColor: Colors.deepTeal,
      color: Colors.white,
      border: `1px solid ${Colors.deepTeal}`,
    },
    primaryButtonHover: {
      backgroundColor: Colors.skyTeal,
      borderColor: Colors.skyTeal,
    },
    secondaryButton: {
      backgroundColor: Colors.white,
      color: Colors.deepTeal,
      border: `1px solid ${Colors.deepTeal}`,
    },
    secondaryButtonHover: {
      backgroundColor: Colors.lightTealShade,
    },
    inputField: {
      backgroundColor: Colors.lightGray,
      color: Colors.gray,
      border: `1px solid ${Colors.deepBlueShade}`,
    },
    header: {
      color: Colors.deepBlue,
    },
    label: {
      color: Colors.smokyGray,
    },
    icon: {
      color: Colors.deepTeal,
    },
    selectedCaseCard: {
      backgroundColor: Colors.lightTealShade,
      borderColor: Colors.lightTeal,
    },
    uploadArea: {
      borderColor: Colors.deepBlueShade,
      backgroundColor: Colors.backgroundColor,
    },
    infoCard: {
      backgroundColor: Colors.lightTealShade,
      borderColor: Colors.lightTeal,
    },
    recentUploadCard: {
      borderColor: Colors.deepBlueShade,
    },
    progressBar: {
      backgroundColor: Colors.lightTeal,
    },
    errorText: {
      color: Colors.red,
    }
  };

  return (
    <div className="max-w-6xl mx-auto" style={{ backgroundColor: Colors.backgroundColor }}>
      {/* PDF Preview Modal */}
      {showPreviewModal && previewUrl && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b" style={{ backgroundColor: Colors.lightTealShade }}>
              <div className="flex items-center gap-3">
                <FileCheck style={{ color: Colors.deepAqua }} size={24} />
                <div>
                  <h3 className="font-semibold" style={{ color: Colors.deepAqua }}>{fileName}</h3>
                  <p className="text-sm" style={{ color: Colors.deepAqua }}>{fileSize}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewUrl}
                  download={fileName}
                  className="px-4 py-2 text-sm rounded-lg transition flex items-center gap-2 hover:scale-105"
                  style={styles.secondaryButton}
                  onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                  onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                >
                  <Download size={16} /> Download
                </a>
                <button
                  onClick={closePreviewModal}
                  className="p-2 rounded-lg hover:bg-gray-100 transition"
                  style={{ color: Colors.deepTeal }}
                >
                  <X size={24} />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-hidden">
              <iframe
                src={`${previewUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                title="PDF Preview"
                className="w-full h-full"
                style={{ minHeight: "70vh" }}
              />
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Upload Form */}
        <div className="lg:col-span-2">
          <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2" style={styles.header}>
                  <FileUp style={styles.icon} /> Upload Petition
                </h1>
                <p className="mt-1" style={{ color: Colors.smokyGray }}>Upload legal petitions and related documents</p>
              </div>
              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="px-4 py-2 text-sm rounded-lg transition flex items-center gap-2 hover:scale-105"
                style={styles.secondaryButton}
                onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
              >
                <Download size={16} /> Download Template
              </button>
            </div>

            <Formik
              key={formKey}
              initialValues={{
                caseId: "",
                petitionType: "",
                description: "",
                urgency: "normal",
                file: null,
              }}
              validationSchema={UploadPetitionSchema}
              onSubmit={handleSubmit}
            >
              {({ setFieldValue, isSubmitting, values, resetForm }) => (
                <Form className="space-y-6">
                  {/* Case Search and Selection */}
                  <div>
                    <label className="font-semibold flex items-center gap-2 mb-2" style={styles.label}>
                      <Search style={styles.icon} size={18} />
                      Search & Select Case
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search by Case ID, Client Name, or Title..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full p-3 rounded-lg focus:ring-2"
                        style={styles.inputField}
                      />
                      <Search className="absolute right-3 top-3.5" size={18} style={{ color: Colors.mediumGray }} />
                    </div>
                    
                    <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 max-h-60 overflow-y-auto p-2">
                      {filteredCases.map((caseItem) => (
                        <div
                          key={caseItem.id}
                          onClick={() => handleCaseSelect(caseItem.id, setFieldValue)}
                          className={`p-4 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                            values.caseId === caseItem.id 
                              ? 'border-2' 
                              : 'border'
                          }`}
                          style={values.caseId === caseItem.id ? styles.selectedCaseCard : styles.recentUploadCard}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold" style={styles.header}>{caseItem.id}</h4>
                              <p className="text-sm mt-1" style={{ color: Colors.smokyGray }}>{caseItem.title}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <User size={14} style={{ color: Colors.gray }} />
                                <span className="text-sm" style={{ color: Colors.gray }}>{caseItem.clientName}</span>
                              </div>
                            </div>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              caseItem.status === 'Active' ? 'bg-green-100 text-green-800' :
                              caseItem.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {caseItem.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <ErrorMessage
                      name="caseId"
                      component="p"
                      className="text-sm mt-2"
                      style={styles.errorText}
                    />
                  </div>

                  {/* Selected Case Info */}
                  {selectedCase && (
                    <div className="rounded-lg p-4" style={styles.infoCard}>
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold" style={{ color: Colors.deepAqua }}>Selected Case</h3>
                          <p className="text-sm" style={{ color: Colors.deepTeal }}>{selectedCase.id} - {selectedCase.title}</p>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1" style={{ color: Colors.deepAqua }}>
                            <User size={14} /> {selectedCase.clientName}
                          </span>
                          <span className="flex items-center gap-1" style={{ color: Colors.deepAqua }}>
                            <Calendar size={14} /> {formatDate(selectedCase.lastUpdated)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Petition Type & Urgency */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-semibold flex items-center gap-2 mb-2" style={styles.label}>
                        <Hash style={styles.icon} size={18} />
                        Petition Type
                      </label>
                      <Field
                        as="select"
                        name="petitionType"
                        className="w-full p-3 rounded-lg focus:ring-2"
                        style={styles.inputField}
                      >
                        <option value="">-- Select Type --</option>
                        {petitionTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </Field>
                      <ErrorMessage
                        name="petitionType"
                        component="p"
                        className="text-sm mt-1"
                        style={styles.errorText}
                      />
                    </div>

                    <div>
                      <label className="font-semibold flex items-center gap-2 mb-2" style={styles.label}>
                        <AlertCircle style={styles.icon} size={18} />
                        Urgency Level
                      </label>
                      <Field
                        as="select"
                        name="urgency"
                        className="w-full p-3 rounded-lg focus:ring-2"
                        style={styles.inputField}
                      >
                        <option value="normal">Normal (5-7 days)</option>
                        <option value="urgent">Urgent (2-3 days)</option>
                        <option value="emergency">Emergency (24 hours)</option>
                      </Field>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="font-semibold flex items-center gap-2 mb-2" style={styles.label}>
                      <FileText style={styles.icon} size={18} />
                      Petition Description
                      <span className="text-sm font-normal ml-auto" style={{ color: Colors.gray }}>
                        {values.description.length}/500
                      </span>
                    </label>
                    <Field
                      as="textarea"
                      name="description"
                      rows="4"
                      className="w-full p-3 rounded-lg focus:ring-2 resize-none"
                      style={styles.inputField}
                      placeholder="Provide a detailed description of the petition, including key arguments and requested relief..."
                    />
                    <ErrorMessage
                      name="description"
                      component="p"
                      className="text-sm mt-1"
                      style={styles.errorText}
                    />
                  </div>

                  {/* File Upload with Preview */}
                  <div>
                    <label className="font-semibold flex items-center gap-2 mb-2" style={styles.label}>
                      <UploadCloud style={styles.icon} size={18} />
                      Upload Petition Document (PDF only, max 10MB)
                    </label>

                    <div className="border-2 border-dashed rounded-lg p-6 text-center transition-colors" style={styles.uploadArea}>
                      <UploadCloud className="mx-auto mb-3" size={36} style={{ color: Colors.deepBlueShade }} />
                      <p className="mb-2" style={{ color: Colors.smokyGray }}>Drag & drop your PDF file here, or click to browse</p>
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(e) => handleFileSelect(e, setFieldValue)}
                        className="hidden"
                        id="file-upload"
                      />
                      <label
                        htmlFor="file-upload"
                        className="inline-block px-6 py-2 text-white rounded-lg cursor-pointer transition hover:scale-105"
                        style={styles.primaryButton}
                        onMouseEnter={(e) => Object.assign(e.target.style, styles.primaryButtonHover)}
                        onMouseLeave={(e) => Object.assign(e.target.style, styles.primaryButton)}
                      >
                        Browse Files
                      </label>
                      <p className="text-sm mt-3" style={{ color: Colors.mediumGray }}>Only .pdf files up to 10MB</p>
                    </div>

                    {/* File Info & Preview */}
                    {fileName && (
                      <div className="mt-4 p-4 border rounded-lg" style={{ 
                        backgroundColor: Colors.lightTealShade, 
                        borderColor: Colors.lightTeal 
                      }}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <FileCheck style={{ color: Colors.deepAqua }} size={24} />
                            <div>
                              <p className="font-medium" style={{ color: Colors.deepAqua }}>{fileName}</p>
                              <p className="text-sm" style={{ color: Colors.deepAqua }}>{fileSize}</p>
                            </div>
                          </div>
                          {showPreview && previewUrl && (
                            <button
                              type="button"
                              onClick={handlePreviewClick}
                              className="px-3 py-1 text-sm rounded transition flex items-center gap-2 hover:scale-105"
                              style={styles.secondaryButton}
                              onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                              onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                            >
                              <Eye size={14} /> Preview
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    <ErrorMessage
                      name="file"
                      component="p"
                      className="text-sm mt-2"
                      style={styles.errorText}
                    />
                  </div>

                  {/* Upload Progress */}
                  {isUploading && (
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-1" style={{ color: Colors.smokyGray }}>
                        <span>Uploading...</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <div className="w-full rounded-full h-2" style={{ backgroundColor: Colors.deepBlueShade }}>
                        <div 
                          className="h-2 rounded-full transition-all duration-300"
                          style={{ ...styles.progressBar, width: `${uploadProgress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || isUploading}
                    className="w-full py-3 rounded-lg transition font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02]"
                    style={styles.primaryButton}
                    onMouseEnter={(e) => !isSubmitting && !isUploading && Object.assign(e.target.style, styles.primaryButtonHover)}
                    onMouseLeave={(e) => !isSubmitting && !isUploading && Object.assign(e.target.style, styles.primaryButton)}
                  >
                    {isUploading ? (
                      <>
                        <Clock size={18} />
                        Uploading... ({uploadProgress}%)
                      </>
                    ) : (
                      <>
                        <FileUp size={18} /> 
                        Upload Petition
                      </>
                    )}
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        </div>

        {/* Sidebar - Recent Uploads & Info */}
        <div className="space-y-6">
          {/* Recent Uploads */}
          <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4" style={styles.header}>
              <Clock size={18} style={styles.icon} />
              Recent Uploads
            </h2>
            <div className="space-y-4">
              {recentUploads.map((upload) => (
                <div key={upload.id} className="p-3 border rounded-lg hover:bg-gray-50" style={styles.recentUploadCard}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <FileText className="mt-1" size={16} style={{ color: Colors.gray }} />
                      <div>
                        <p className="font-medium text-sm truncate max-w-[180px]" style={styles.header}>
                          {upload.fileName}
                        </p>
                        <p className="text-xs mt-1" style={{ color: Colors.gray }}>Case: {upload.caseId}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      upload.status === 'Submitted' ? 'bg-blue-100 text-blue-800' :
                      upload.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {upload.status}
                    </span>
                  </div>
                  <p className="text-xs mt-2 flex items-center gap-1" style={{ color: Colors.gray }}>
                    <Calendar size={12} /> {formatDate(upload.date)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tips */}
          <div className="rounded-xl p-6" style={styles.infoCard}>
            <h3 className="font-semibold mb-3" style={{ color: Colors.deepAqua }}>📝 Upload Guidelines</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2" style={{ color: Colors.deepAqua }}>
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: Colors.deepAqua }}></div>
                Ensure PDF files are not password protected
              </li>
              <li className="flex items-start gap-2" style={{ color: Colors.deepAqua }}>
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: Colors.deepAqua }}></div>
                Include all exhibits and supporting documents
              </li>
              <li className="flex items-start gap-2" style={{ color: Colors.deepAqua }}>
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: Colors.deepAqua }}></div>
                Verify case details before submission
              </li>
              <li className="flex items-start gap-2" style={{ color: Colors.deepAqua }}>
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: Colors.deepAqua }}></div>
                Use descriptive file names (e.g., "Motion_Summary_Judgment.pdf")
              </li>
            </ul>
          </div>

          {/* Case Statistics */}
          <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
            <h3 className="font-semibold mb-4" style={styles.header}>📊 Case Overview</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span style={{ color: Colors.smokyGray }}>Active Cases</span>
                <span className="font-semibold" style={{ color: Colors.deepTeal }}>4</span>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ color: Colors.smokyGray }}>Petitions This Month</span>
                <span className="font-semibold" style={{ color: Colors.deepTeal }}>12</span>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ color: Colors.smokyGray }}>Pending Review</span>
                <span className="font-semibold" style={{ color: Colors.deepTeal }}>3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadPetitions;