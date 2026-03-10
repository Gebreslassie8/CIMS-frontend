import { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  FileText,
  UploadCloud,
  FileCheck,
  Search,
  User,
  Calendar,
  Eye,
  X,
  AlertCircle,
  Clock,
  FolderOpen,
  FileType,
  FileArchive,
  File,
  Image as ImageIcon,
  FileSpreadsheet
} from "lucide-react";
import Colors from '../../stayles/Colors';

// Mock data for existing cases
const mockCases = [
  { id: "CIV-2025-001", title: "Property Dispute – Abebe vs Kebede", status: "Active", lastUpdated: "2025-01-15", clientName: "Abebe Kebede", caseType: "Civil" },
  { id: "CR-2025-014", title: "Criminal Assault Case – State vs Mulugeta", status: "Active", lastUpdated: "2025-01-10", clientName: "Mulugeta Alemu", caseType: "Criminal" },
  { id: "CIV-2025-019", title: "Family Case – Divorce Petition", status: "Pending", lastUpdated: "2025-01-05", clientName: "Hana Girma", caseType: "Family" },
  { id: "CIV-2024-045", title: "Contract Breach – XYZ Corp vs ABC Ltd", status: "Closed", lastUpdated: "2024-12-20", clientName: "XYZ Corporation", caseType: "Commercial" },
  { id: "CR-2025-007", title: "Theft Case – State vs Daniel", status: "Active", lastUpdated: "2025-01-12", clientName: "Daniel Tesfaye", caseType: "Criminal" },
];

// Document types
const documentTypes = [
  { value: "evidence", label: "Evidence" },
  { value: "affidavit", label: "Affidavit" },
  { value: "contract", label: "Contract" },
  { value: "witness_statement", label: "Witness Statement" },
  { value: "expert_report", label: "Expert Report" },
  { value: "correspondence", label: "Correspondence" },
  { value: "court_order", label: "Court Order" },
  { value: "other", label: "Other" },
];

// Accepted file types
const acceptedFileTypes = {
  pdf: "application/pdf",
  images: "image/jpeg,image/png,image/gif,image/webp",
  docs: "application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  spreadsheets: "application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
};

// Initial recent submissions
const initialRecentSubmissions = [
  { id: 1, fileName: "Evidence_Photos.zip", date: "2025-01-14", caseId: "CIV-2025-001", status: "Verified", docType: "Evidence", size: "2.5 MB", type: "zip" },
  { id: 2, fileName: "Witness_Affidavit.pdf", date: "2025-01-12", caseId: "CR-2025-014", status: "Pending Review", docType: "Affidavit", size: "1.2 MB", type: "pdf" },
  { id: 3, fileName: "Contract_Agreement.docx", date: "2025-01-10", caseId: "CIV-2025-019", status: "Approved", docType: "Contract", size: "0.8 MB", type: "docx" },
  { id: 4, fileName: "Court_Order_Scan.pdf", date: "2025-01-08", caseId: "CIV-2024-045", status: "Archived", docType: "Court Order", size: "0.5 MB", type: "pdf" },
  { id: 5, fileName: "Expert_Report.xlsx", date: "2025-01-06", caseId: "CR-2025-007", status: "Verified", docType: "Expert Report", size: "1.5 MB", type: "xlsx" },
  { id: 6, fileName: "Correspondence_Email.png", date: "2025-01-04", caseId: "CIV-2025-001", status: "Approved", docType: "Correspondence", size: "0.3 MB", type: "png" },
];

// Validation Schema
const SubmitDocumentsSchema = Yup.object().shape({
  caseId: Yup.string().required("Case ID is required"),
  documentType: Yup.string().required("Document type is required"),
  description: Yup.string()
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description cannot exceed 500 characters")
    .required("Description is required"),
  confidentiality: Yup.string().required("Please select confidentiality level"),
  files: Yup.array()
    .min(1, "At least one file is required")
    .required("Files are required"),
});

function SubmitDocuments() {
  const [files, setFiles] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCase, setSelectedCase] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [previewFileName, setPreviewFileName] = useState("");
  const [previewFileType, setPreviewFileType] = useState("");
  const [formKey, setFormKey] = useState(0);
  const [recentSubmissions, setRecentSubmissions] = useState(initialRecentSubmissions);
  const [previewSubmissions, setPreviewSubmissions] = useState([]);

  // Filter cases based on search
  const filteredCases = mockCases.filter(caseItem =>
    caseItem.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    caseItem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    caseItem.clientName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFileSelect = (event, setFieldValue) => {
    const selectedFiles = Array.from(event.target.files);
    
    if (selectedFiles.length > 0) {
      // Check total file size (max 50MB)
      const totalSize = selectedFiles.reduce((acc, file) => acc + file.size, 0);
      const maxSize = 50 * 1024 * 1024; // 50MB
      
      if (totalSize > maxSize) {
        alert("Total file size exceeds 50MB limit");
        return;
      }

      const newFiles = selectedFiles.map(file => ({
        file,
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        type: file.type,
        extension: file.name.split('.').pop().toLowerCase(),
        url: URL.createObjectURL(file),
        id: Date.now() + Math.random() // Unique ID for each file
      }));

      setFiles(prev => [...prev, ...newFiles]);
      setFieldValue("files", [...files.map(f => f.file), ...selectedFiles]);
      
      // Update preview submissions immediately
      const newPreviewSubmissions = newFiles.map(fileData => ({
        id: fileData.id,
        fileName: fileData.name,
        date: new Date().toISOString().split('T')[0],
        caseId: selectedCase?.id || "Not Selected",
        status: "Ready to Submit",
        docType: values.documentType || "Uncategorized",
        size: fileData.size,
        type: fileData.extension,
        url: fileData.url
      }));
      
      setPreviewSubmissions(prev => [...newPreviewSubmissions, ...prev.slice(0, 4)]);
    }
  };

  const removeFile = (index, setFieldValue) => {
    const updatedFiles = [...files];
    const removedFile = updatedFiles.splice(index, 1)[0];
    
    // Cleanup URL
    if (removedFile.url) {
      URL.revokeObjectURL(removedFile.url);
    }
    
    setFiles(updatedFiles);
    setFieldValue("files", updatedFiles.map(f => f.file));
    
    // Remove from preview submissions
    setPreviewSubmissions(prev => prev.filter(sub => sub.id !== removedFile.id));
  };

  const handlePreviewClick = (fileUrl, fileName, fileType) => {
    setPreviewUrl(fileUrl);
    setPreviewFileName(fileName);
    setPreviewFileType(fileType);
    setShowPreviewModal(true);
  };

  const handleRecentSubmissionPreview = (submission) => {
    // For demo purposes, we'll show a placeholder for already submitted files
    // In a real app, you would fetch the actual file from server
    if (submission.type === 'pdf') {
      setPreviewUrl(`/sample-documents/${submission.fileName}`);
    } else if (['jpg', 'jpeg', 'png', 'gif'].includes(submission.type)) {
      setPreviewUrl(`/sample-images/${submission.fileName}`);
    } else {
      // For other file types, show a preview message
      alert(`Preview for ${submission.fileName} would open in its native application.`);
      return;
    }
    setPreviewFileName(submission.fileName);
    setPreviewFileType(submission.type);
    setShowPreviewModal(true);
  };

  const closePreviewModal = () => {
    setShowPreviewModal(false);
    // Don't revoke URL here as it might be needed for actual submissions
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
          
          // Create new submissions from uploaded files
          const newSubmissions = files.map(fileData => ({
            id: Date.now() + Math.random(),
            fileName: fileData.name,
            date: new Date().toISOString().split('T')[0],
            caseId: values.caseId || "Not Selected",
            status: "Submitted",
            docType: values.documentType || "Uncategorized",
            size: fileData.size,
            type: fileData.extension,
            confidentiality: values.confidentiality
          }));
          
          // Add to recent submissions (keep only latest 6)
          setRecentSubmissions(prev => [...newSubmissions, ...prev.slice(0, 6 - newSubmissions.length)]);
          
          // Clear preview submissions
          setPreviewSubmissions([]);
          
          // Simulate successful upload
          setTimeout(() => {
            const fileCount = values.files.length;
            alert(`✅ ${fileCount} document${fileCount > 1 ? 's' : ''} submitted successfully!\n\nCase: ${values.caseId}\nDocument Type: ${values.documentType}\nFiles Submitted: ${fileCount}`);
            
            // Reset the form completely
            resetForm();
            setSubmitting(false);
            
            // Clear all state variables
            setUploadProgress(0);
            setFiles([]);
            setSelectedCase(null);
            setSearchQuery("");
            setShowPreviewModal(false);
            
            // Force form reset by changing key
            setFormKey(prevKey => prevKey + 1);
            
            // Cleanup file URLs
            files.forEach(file => {
              if (file.url) {
                URL.revokeObjectURL(file.url);
              }
            });
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log("Submitting documents:", values);
    simulateUpload(values, setSubmitting, resetForm);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getFileIcon = (fileType, extension) => {
    if (fileType.includes('pdf') || extension === 'pdf') return <FileText size={16} />;
    if (fileType.includes('image') || ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(extension)) return <ImageIcon size={16} />;
    if (fileType.includes('word') || ['doc', 'docx'].includes(extension)) return <File size={16} />;
    if (fileType.includes('excel') || ['xls', 'xlsx'].includes(extension)) return <FileSpreadsheet size={16} />;
    if (fileType.includes('zip') || extension === 'zip' || extension === 'rar') return <FileArchive size={16} />;
    return <FileText size={16} />;
  };

  // Cleanup URLs on unmount
  useEffect(() => {
    return () => {
      files.forEach(file => {
        if (file.url) {
          URL.revokeObjectURL(file.url);
        }
      });
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [files, previewUrl]);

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
      {/* Preview Modal */}
      {showPreviewModal && previewUrl && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b" style={{ backgroundColor: Colors.lightTealShade }}>
              <div className="flex items-center gap-3">
                <FileCheck style={{ color: Colors.deepAqua }} size={24} />
                <div>
                  <h3 className="font-semibold" style={{ color: Colors.deepAqua }}>{previewFileName}</h3>
                  <p className="text-sm" style={{ color: Colors.deepAqua }}>
                    {previewFileType.toUpperCase()} File
                  </p>
                </div>
              </div>
              <button
                onClick={closePreviewModal}
                className="p-2 rounded-lg hover:bg-gray-100 transition"
                style={{ color: Colors.deepTeal }}
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              {previewFileType === 'pdf' ? (
                <iframe
                  src={previewUrl}
                  title="Document Preview"
                  className="w-full h-full"
                  style={{ minHeight: "70vh" }}
                />
              ) : (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(previewFileType) ? (
                <div className="flex items-center justify-center h-full p-4">
                  <img 
                    src={previewUrl} 
                    alt="Preview" 
                    className="max-w-full max-h-[70vh] object-contain rounded-lg"
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full p-8">
                  <FileText size={64} style={{ color: Colors.deepBlueShade }} />
                  <h3 className="text-xl font-semibold mt-4" style={{ color: Colors.deepBlue }}>File Preview</h3>
                  <p className="text-center mt-2" style={{ color: Colors.smokyGray }}>
                    Preview for {previewFileType.toUpperCase()} files is not available in browser.
                    <br />
                    Download the file to view its contents.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2" style={styles.header}>
                  <FolderOpen style={styles.icon} /> Submit Legal Documents
                </h1>
                <p className="mt-1" style={{ color: Colors.smokyGray }}>Upload evidence, affidavits, contracts, and other legal documents</p>
              </div>
              <div className="text-sm" style={{ color: Colors.deepAqua }}>
                <span className="font-semibold">Max: 50MB total • {files.length} file{files.length !== 1 ? 's' : ''} selected</span>
              </div>
            </div>

            <Formik
              key={formKey}
              initialValues={{
                caseId: "",
                documentType: "",
                description: "",
                confidentiality: "confidential",
                files: [],
              }}
              validationSchema={SubmitDocumentsSchema}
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
                            <div className="flex flex-col items-end gap-1">
                              <span className={`px-2 py-1 text-xs rounded-full ${
                                caseItem.status === 'Active' ? 'bg-green-100 text-green-800' :
                                caseItem.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {caseItem.status}
                              </span>
                              <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                                {caseItem.caseType}
                              </span>
                            </div>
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

                  {/* Document Type & Confidentiality */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-semibold flex items-center gap-2 mb-2" style={styles.label}>
                        <FileText style={styles.icon} size={18} />
                        Document Type
                      </label>
                      <Field
                        as="select"
                        name="documentType"
                        className="w-full p-3 rounded-lg focus:ring-2"
                        style={styles.inputField}
                      >
                        <option value="">-- Select Document Type --</option>
                        {documentTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </Field>
                      <ErrorMessage
                        name="documentType"
                        component="p"
                        className="text-sm mt-1"
                        style={styles.errorText}
                      />
                    </div>

                    <div>
                      <label className="font-semibold flex items-center gap-2 mb-2" style={styles.label}>
                        <AlertCircle style={styles.icon} size={18} />
                        Confidentiality Level
                      </label>
                      <Field
                        as="select"
                        name="confidentiality"
                        className="w-full p-3 rounded-lg focus:ring-2"
                        style={styles.inputField}
                      >
                        <option value="confidential">Confidential (Attorney-Client Privilege)</option>
                        <option value="restricted">Restricted (Court Eyes Only)</option>
                        <option value="public">Public Record</option>
                      </Field>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="font-semibold flex items-center gap-2 mb-2" style={styles.label}>
                      <FileText style={styles.icon} size={18} />
                      Document Description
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
                      placeholder="Describe the purpose and content of these documents..."
                    />
                    <ErrorMessage
                      name="description"
                      component="p"
                      className="text-sm mt-1"
                      style={styles.errorText}
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="font-semibold flex items-center gap-2 mb-2" style={styles.label}>
                      <UploadCloud style={styles.icon} size={18} />
                      Upload Documents (Multiple files allowed)
                    </label>

                    <div className="border-2 border-dashed rounded-lg p-6 text-center transition-colors" style={styles.uploadArea}>
                      <UploadCloud className="mx-auto mb-3" size={36} style={{ color: Colors.deepBlueShade }} />
                      <p className="mb-2" style={{ color: Colors.smokyGray }}>Drag & drop your files here, or click to browse</p>
                      <input
                        type="file"
                        accept={`${acceptedFileTypes.pdf},${acceptedFileTypes.images},${acceptedFileTypes.docs},${acceptedFileTypes.spreadsheets},.zip,.rar`}
                        onChange={(e) => handleFileSelect(e, setFieldValue)}
                        className="hidden"
                        id="documents-upload"
                        multiple
                      />
                      <label
                        htmlFor="documents-upload"
                        className="inline-block px-6 py-2 text-white rounded-lg cursor-pointer transition hover:scale-105"
                        style={styles.primaryButton}
                        onMouseEnter={(e) => Object.assign(e.target.style, styles.primaryButtonHover)}
                        onMouseLeave={(e) => Object.assign(e.target.style, styles.primaryButton)}
                      >
                        Browse Files
                      </label>
                      <p className="text-sm mt-3" style={{ color: Colors.mediumGray }}>
                        Accepted: PDF, Images, Word, Excel, ZIP (Max 50MB total)
                      </p>
                    </div>

                    {/* Uploaded Files List */}
                    {files.length > 0 && (
                      <div className="mt-4 space-y-3">
                        <h4 className="font-semibold" style={{ color: Colors.deepBlue }}>
                          Selected Files ({files.length})
                        </h4>
                        {files.map((file, index) => (
                          <div
                            key={index}
                            className="p-3 border rounded-lg flex items-center justify-between"
                            style={{ backgroundColor: Colors.lightTealShade, borderColor: Colors.lightTeal }}
                          >
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded" style={{ backgroundColor: Colors.white }}>
                                {getFileIcon(file.type, file.extension)}
                              </div>
                              <div>
                                <p className="font-medium" style={{ color: Colors.deepAqua }}>{file.name}</p>
                                <p className="text-sm" style={{ color: Colors.deepAqua }}>{file.size}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {(file.type.includes('pdf') || file.type.includes('image') || ['pdf', 'jpg', 'jpeg', 'png', 'gif', 'webp'].includes(file.extension)) && (
                                <button
                                  type="button"
                                  onClick={() => handlePreviewClick(file.url, file.name, file.extension)}
                                  className="px-3 py-1 text-sm rounded transition flex items-center gap-2 hover:scale-105"
                                  style={styles.secondaryButton}
                                  onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                                  onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                                >
                                  <Eye size={14} /> Preview
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => removeFile(index, setFieldValue)}
                                className="p-1 rounded hover:bg-red-50 transition"
                                style={{ color: Colors.red }}
                              >
                                <X size={18} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <ErrorMessage
                      name="files"
                      component="p"
                      className="text-sm mt-2"
                      style={styles.errorText}
                    />
                  </div>

                  {/* Upload Progress */}
                  {isUploading && (
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-1" style={{ color: Colors.smokyGray }}>
                        <span>Uploading {files.length} file{files.length > 1 ? 's' : ''}...</span>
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
                    disabled={isSubmitting || isUploading || files.length === 0}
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
                        <UploadCloud size={18} /> 
                        Submit Documents ({files.length} file{files.length !== 1 ? 's' : ''})
                      </>
                    )}
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        </div>

        {/* Sidebar - Recent Submissions & Info */}
        <div className="space-y-6">
          {/* Preview of Selected Files (Before Submission) */}
          {previewSubmissions.length > 0 && (
            <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
              <h2 className="text-lg font-semibold flex items-center gap-2 mb-4" style={styles.header}>
                <Eye size={18} style={styles.icon} />
                Files Ready to Submit
              </h2>
              <div className="space-y-4">
                {previewSubmissions.map((submission) => (
                  <div key={submission.id} className="p-3 border rounded-lg hover:bg-gray-50" style={styles.recentUploadCard}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="p-1 rounded" style={{ backgroundColor: Colors.lightTealShade }}>
                          {getFileIcon('', submission.type)}
                        </div>
                        <div>
                          <p className="font-medium text-sm truncate max-w-[180px]" style={styles.header}>
                            {submission.fileName}
                          </p>
                          <p className="text-xs mt-1" style={{ color: Colors.gray }}>
                            Case: {submission.caseId} • {submission.size}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handlePreviewClick(submission.url, submission.fileName, submission.type)}
                        className="px-2 py-1 text-xs rounded transition hover:scale-105"
                        style={styles.secondaryButton}
                        onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                        onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                      >
                        <Eye size={12} /> View
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
                        {submission.status}
                      </span>
                      <span className="text-xs" style={{ color: Colors.gray }}>
                        Added: {formatDate(submission.date)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent Submissions (After Submission) */}
          <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-4" style={styles.header}>
              <Clock size={18} style={styles.icon} />
              Recent Submissions
            </h2>
            <div className="space-y-4">
              {recentSubmissions.map((submission) => (
                <div key={submission.id} className="p-3 border rounded-lg hover:bg-gray-50" style={styles.recentUploadCard}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="p-1 rounded" style={{ backgroundColor: Colors.lightTealShade }}>
                        {getFileIcon('', submission.type)}
                      </div>
                      <div>
                        <p className="font-medium text-sm truncate max-w-[180px]" style={styles.header}>
                          {submission.fileName}
                        </p>
                        <p className="text-xs mt-1" style={{ color: Colors.gray }}>
                          Case: {submission.caseId} • Type: {submission.docType}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {(['pdf', 'jpg', 'jpeg', 'png', 'gif'].includes(submission.type)) && (
                        <button
                          type="button"
                          onClick={() => handleRecentSubmissionPreview(submission)}
                          className="px-2 py-1 text-xs rounded transition hover:scale-105"
                          style={styles.secondaryButton}
                          onMouseEnter={(e) => Object.assign(e.target.style, styles.secondaryButtonHover)}
                          onMouseLeave={(e) => Object.assign(e.target.style, styles.secondaryButton)}
                        >
                          <Eye size={12} />
                        </button>
                      )}
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        submission.status === 'Verified' || submission.status === 'Approved' ? 'bg-green-100 text-green-800' :
                        submission.status === 'Pending Review' ? 'bg-yellow-100 text-yellow-800' :
                        submission.status === 'Submitted' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {submission.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs" style={{ color: Colors.gray }}>
                      {submission.size}
                    </span>
                    <span className="text-xs" style={{ color: Colors.gray }}>
                      <Calendar size={12} className="inline mr-1" />
                      {formatDate(submission.date)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Document Guidelines */}
          <div className="rounded-xl p-6" style={styles.infoCard}>
            <h3 className="font-semibold mb-3" style={{ color: Colors.deepAqua }}>📋 Submission Guidelines</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2" style={{ color: Colors.deepAqua }}>
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: Colors.deepAqua }}></div>
                Redact sensitive information before submission
              </li>
              <li className="flex items-start gap-2" style={{ color: Colors.deepAqua }}>
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: Colors.deepAqua }}></div>
                Use descriptive file names for easy identification
              </li>
              <li className="flex items-start gap-2" style={{ color: Colors.deepAqua }}>
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: Colors.deepAqua }}></div>
                Combine related documents into ZIP archives
              </li>
              <li className="flex items-start gap-2" style={{ color: Colors.deepAqua }}>
                <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: Colors.deepAqua }}></div>
                Include page numbers on multi-page documents
              </li>
            </ul>
          </div>

          {/* Document Statistics */}
          <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200">
            <h3 className="font-semibold mb-4" style={styles.header}>📊 Document Overview</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span style={{ color: Colors.smokyGray }}>Total Submissions</span>
                <span className="font-semibold" style={{ color: Colors.deepTeal }}>{recentSubmissions.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ color: Colors.smokyGray }}>Pending Review</span>
                <span className="font-semibold" style={{ color: Colors.deepTeal }}>
                  {recentSubmissions.filter(s => s.status === 'Pending Review').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ color: Colors.smokyGray }}>Ready to Submit</span>
                <span className="font-semibold" style={{ color: Colors.deepTeal }}>{previewSubmissions.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubmitDocuments;