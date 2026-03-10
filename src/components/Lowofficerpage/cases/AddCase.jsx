import React, { useState, useEffect, useMemo } from 'react';

// --- Icon Components (using SVG for simplicity) ---
const CaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
  </svg>
);

const ViewIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639l4.418-4.418a1.012 1.012 0 0 1 1.414 0l1.414 1.414a1.012 1.012 0 0 1 0 1.414l-4.418 4.418a1.012 1.012 0 0 1-1.414 0l-1.414-1.414A1.012 1.012 0 0 1 2.036 12.322Zm12.122-4.175a1.012 1.012 0 0 1 1.414 0l4.418 4.418a1.012 1.012 0 0 1 0 .639l-4.418 4.418a1.012 1.012 0 0 1-1.414 0l-1.414-1.414a1.012 1.012 0 0 1 0-1.414l4.418-4.418Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6.75 6.75 0 1 0 0-13.5 6.75 6.75 0 0 0 0 13.5Z" />
    </svg>
);

const EditIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
  </svg>
);

const DeleteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12.56 0c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09.922-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

// Base URL for your backend API
// FIX: Using a valid placeholder API to prevent fetch URL parsing errors.
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

// --- Main App Component ---
function AddCase() {
    const [cases, setCases] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedCase, setSelectedCase] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false);
    const [caseToDelete, setCaseToDelete] = useState(null);

    // Fetch Cases from Backend API
    useEffect(() => {
        const fetchCases = async () => {
            setIsLoading(true);
            setError(null);
            try {
                // FIX: Using /posts as a valid endpoint from the placeholder API.
                const response = await fetch(`${API_BASE_URL}/posts?_limit=10`); // Limit to 10 for demo
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();

                // Mocking case data since placeholder API doesn't match our exact schema
                const mockedCases = data.map(post => ({
                    id: post.id,
                    caseNumber: `CIV-${post.id.toString().padStart(5, '0')}`,
                    caseName: post.title.split(' ').slice(0, 3).join(' '), // Shorten title for case name
                    caseType: ['Civil', 'Criminal', 'Family'][post.id % 3],
                    dateFiled: new Date(Date.now() - post.id * 1000 * 60 * 60 * 24).toISOString().split('T')[0],
                    status: ['Open', 'Pending', 'Closed'][post.id % 3],
                    summary: post.body,
                    parties: [
                        { name: 'John Doe', role: 'Plaintiff' },
                        { name: 'Jane Smith', role: 'Defendant' }
                    ]
                }));
                
                mockedCases.sort((a, b) => new Date(b.dateFiled) - new Date(a.dateFiled));
                setCases(mockedCases);
            } catch (err) {
                console.error("Error fetching cases:", err);
                setError("Failed to load cases. Ensure the backend server is running and accessible.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchCases();
    }, []); // Runs once on component mount

    const handleAddCase = async (newCase) => {
        setIsLoading(true);
        setError(null);
        try {
            // NOTE: JSONPlaceholder will not actually save the new case, but will return a 201 status.
            const response = await fetch(`${API_BASE_URL}/posts`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: newCase.caseName,
                    body: newCase.summary,
                    userId: 1, // Mock userId
                }),
            });
            if (!response.ok) {
                const errData = await response.json().catch(() => ({ message: "Unknown error adding case."}));
                throw new Error(errData.message || `HTTP error! status: ${response.status}`);
            }
            const addedPost = await response.json();
            
            // Create a full case object for local state update
            const newCaseData = {
                ...newCase,
                id: addedPost.id || Math.max(...cases.map(c => c.id)) + 1, // Use returned id or mock a new one
            };

            setCases(prevCases => [newCaseData, ...prevCases].sort((a,b) => new Date(b.dateFiled) - new Date(a.dateFiled)));
            setIsAddModalOpen(false);
        } catch (err) {
            console.error("Error adding case:", err);
            setError(`Failed to add case: ${err.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    const handleEditCase = async (caseId, updatedCaseData) => {
        setIsLoading(true);
        setError(null);
        try {
            // NOTE: JSONPlaceholder will not actually update the case, but will return a 200 status.
            const response = await fetch(`${API_BASE_URL}/posts/${caseId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: caseId,
                    title: updatedCaseData.caseName,
                    body: updatedCaseData.summary,
                    userId: 1, // Mock userId
                }),
            });
            if (!response.ok) {
                 const errData = await response.json().catch(() => ({ message: "Unknown error updating case."}));
                throw new Error(errData.message || `HTTP error! status: ${response.status}`);
            }

            // For local state, we use the data we sent, since the response is just a mock
            const returnedUpdatedCase = { ...updatedCaseData, id: caseId };
            setCases(prevCases => 
                prevCases.map(c => (c.id === caseId ? returnedUpdatedCase : c))
                         .sort((a,b) => new Date(b.dateFiled) - new Date(a.dateFiled))
            );
            setIsEditModalOpen(false);
            setSelectedCase(null);
        } catch (err) {
            console.error("Error updating case:", err);
            setError(`Failed to update case: ${err.message}`);
        } finally {
            setIsLoading(false);
        }
    };
    
    const openDeleteConfirmation = (caseItem) => {
        setCaseToDelete(caseItem);
        setShowConfirmDeleteModal(true);
    };

    const handleDeleteCase = async () => {
        if (!caseToDelete) return;
        setIsLoading(true);
        setError(null);
        try {
            // NOTE: JSONPlaceholder will not actually delete the case, but will return a 200 status.
            const response = await fetch(`${API_BASE_URL}/posts/${caseToDelete.id}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                const errData = await response.json().catch(() => ({ message: "Unknown error deleting case."}));
                throw new Error(errData.message || `HTTP error! status: ${response.status}`);
            }
            setCases(prevCases => prevCases.filter(c => c.id !== caseToDelete.id));
            setShowConfirmDeleteModal(false);
            setCaseToDelete(null);
        } catch (err) {
            console.error("Error deleting case:", err);
            setError(`Failed to delete case: ${err.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    const openDetailModal = (caseItem) => {
        setSelectedCase(caseItem);
        setIsDetailModalOpen(true);
    };

    const openEditModal = (caseItem) => {
        setSelectedCase(caseItem);
        setIsEditModalOpen(true);
    };

    const filteredCases = cases.filter(caseItem => {
        const searchTermLower = searchTerm.toLowerCase();
        return (
            caseItem.caseNumber?.toLowerCase().includes(searchTermLower) ||
            caseItem.caseName?.toLowerCase().includes(searchTermLower) ||
            caseItem.caseType?.toLowerCase().includes(searchTermLower) ||
            caseItem.status?.toLowerCase().includes(searchTermLower) ||
            (caseItem.parties && caseItem.parties.some(p => p.name?.toLowerCase().includes(searchTermLower)))
        );
    });
    
    return (
        <div className="min-h-screen bg-gray-100 font-inter p-4 sm:p-8">
            <main className="container mx-auto">
                 <div className="flex items-center mb-6">
                    <CaseIcon />
                    <h1 className="text-3xl font-bold text-gray-800 ml-2">Court Case Management</h1>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                    <div></div> {/* Placeholder for alignment */}
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-150 ease-in-out"
                    >
                        <PlusIcon />
                        <span className="ml-2">Add New Case</span>
                    </button>
                </div>

                <div className="mb-6 bg-white p-4 rounded-lg shadow">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <SearchIcon className="text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search cases (e.g., case number, name, type, party)..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                        />
                    </div>
                </div>
                
                {error && <Notification type="error" message={error} onClose={() => setError(null)} />}

                <div className="bg-white rounded-lg shadow overflow-x-auto">
                    {isLoading && !cases.length ? (
                         <div className="text-center p-10">
                            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
                            <p className="mt-4 text-gray-600">Loading cases from backend...</p>
                        </div>
                    ) : (
                        <CaseTable
                            cases={filteredCases}
                            onRowClick={openDetailModal}
                            onEditClick={openEditModal}
                            onDeleteClick={openDeleteConfirmation}
                        />
                    )}

                    {!isLoading && !filteredCases.length && searchTerm && (
                         <div className="text-center p-10">
                            <p className="text-xl text-gray-600">No cases found matching your search criteria.</p>
                        </div>
                    )}

                     {!isLoading && !filteredCases.length && !searchTerm && (
                         <div className="text-center p-10">
                            <CaseIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                            <p className="text-xl text-gray-600">No cases found. Click "Add New Case" to get started.</p>
                            {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
                        </div>
                     )}
                </div>
            </main>

            {isAddModalOpen && (
                <AddCaseModal 
                    isOpen={isAddModalOpen} 
                    onClose={() => setIsAddModalOpen(false)} 
                    onAddCase={handleAddCase} 
                />
            )}
            {isDetailModalOpen && selectedCase && (
                <CaseDetailModal 
                    isOpen={isDetailModalOpen} 
                    onClose={() => setIsDetailModalOpen(false)} 
                    caseItem={selectedCase} 
                />
            )}
            {isEditModalOpen && selectedCase && (
                 <AddCaseModal
                    isOpen={isEditModalOpen}
                    onClose={() => { setIsEditModalOpen(false); setSelectedCase(null); }}
                    onAddCase={(updatedData) => handleEditCase(selectedCase.id, updatedData)}
                    existingCase={selectedCase}
                    isEditMode={true}
                />
            )}
            {showConfirmDeleteModal && caseToDelete && (
                <ConfirmDeleteModal
                    isOpen={showConfirmDeleteModal}
                    onClose={() => { setShowConfirmDeleteModal(false); setCaseToDelete(null); }}
                    onConfirm={handleDeleteCase}
                    itemName={caseToDelete.caseName || caseToDelete.caseNumber}
                />
            )}
        </div>
    );
}

// --- CaseTable Component ---
const CaseTable = ({ cases, onRowClick, onEditClick, onDeleteClick }) => {
    if (!cases || cases.length === 0) {
        return null; // The parent component will handle the "no data" message
    }

    return (
        <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Case Number</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Case Name</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Filed</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {cases.map((caseItem) => (
                    <tr key={caseItem.id || caseItem.caseNumber} onClick={() => onRowClick(caseItem)} className="hover:bg-gray-50 transition-colors cursor-pointer">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{caseItem.caseNumber}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{caseItem.caseName}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{caseItem.caseType}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(caseItem.dateFiled).toLocaleDateString()}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                             <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                caseItem.status === 'Open' ? 'bg-green-100 text-green-800' :
                                caseItem.status === 'Closed' ? 'bg-red-100 text-red-800' :
                                caseItem.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                            }`}>
                                {caseItem.status || 'Unknown'}
                            </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                            <div className="flex items-center justify-center space-x-3">
                                <button
                                    onClick={(e) => { e.stopPropagation(); onRowClick(caseItem); }}
                                    className="text-green-600 hover:text-green-900 transition-colors"
                                    title="View Case"
                                >
                                    <ViewIcon />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); onEditClick(caseItem); }}
                                    className="text-blue-600 hover:text-blue-900 transition-colors"
                                    title="Edit Case"
                                >
                                    <EditIcon />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); onDeleteClick(caseItem); }}
                                    className="text-red-600 hover:text-red-900 transition-colors"
                                    title="Delete Case"
                                >
                                    <DeleteIcon />
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

// --- AddCaseModal / EditCaseModal Component ---
const AddCaseModal = ({ isOpen, onClose, onAddCase, existingCase, isEditMode = false }) => {
    const initialFormState = {
        caseNumber: '',
        caseName: '',
        caseType: 'Civil',
        dateFiled: new Date().toISOString().split('T')[0],
        status: 'Open',
        summary: '',
        parties: [{ name: '', role: 'Plaintiff' }]
    };
    const [caseData, setCaseData] = useState(initialFormState);
    const [formError, setFormError] = useState('');

    useEffect(() => {
        if (isOpen) {
            if (existingCase) {
                setCaseData({
                    caseNumber: existingCase.caseNumber || '',
                    caseName: existingCase.caseName || '',
                    caseType: existingCase.caseType || 'Civil',
                    dateFiled: existingCase.dateFiled ? new Date(existingCase.dateFiled).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
                    status: existingCase.status || 'Open',
                    summary: existingCase.summary || '',
                    parties: existingCase.parties && existingCase.parties.length > 0 ? 
                             existingCase.parties.map(p => ({ name: p.name || '', role: p.role || 'Plaintiff' })) 
                             : [{ name: '', role: 'Plaintiff' }]
                });
            } else {
                setCaseData(initialFormState);
            }
            setFormError('');
        }
    }, [isOpen, existingCase]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setCaseData(prev => ({ ...prev, [name]: value }));
    };

    const handlePartyChange = (index, e) => {
        const { name, value } = e.target;
        const updatedParties = [...caseData.parties];
        updatedParties[index] = { ...updatedParties[index], [name]: value };
        setCaseData(prev => ({ ...prev, parties: updatedParties }));
    };

    const addParty = () => {
        setCaseData(prev => ({
            ...prev,
            parties: [...prev.parties, { name: '', role: 'Defendant' }] 
        }));
    };

    const removeParty = (index) => {
        if (caseData.parties.length <= 1) return; 
        setCaseData(prev => ({
            ...prev,
            parties: prev.parties.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormError('');
        if (!caseData.caseNumber || !caseData.caseName || !caseData.dateFiled) {
            setFormError('Case Number, Case Name, and Date Filed are required.');
            return;
        }
        if (caseData.parties.some(p => !p.name || !p.role)) {
            setFormError('All party names and roles are required.');
            return;
        }
        onAddCase(caseData);
    };
    
    if (!isOpen) return null;

    const caseTypes = ["Civil", "Criminal", "Family", "Appellate", "Probate", "Traffic", "Small Claims", "Other"];
    const caseStatuses = ["Open", "Closed", "Pending", "Appealed", "Dismissed", "Settled"];
    const partyRoles = ["Plaintiff", "Defendant", "Petitioner", "Respondent", "Appellant", "Appellee", "Claimant", "Witness", "Other"];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity duration-300">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-modalEnter">
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-semibold text-gray-800">{isEditMode ? 'Edit Case' : 'Add New Case'}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
                        <CloseIcon/>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-6 flex-grow">
                    {formError && <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">{formError}</div>}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="caseNumber" className="block text-sm font-medium text-gray-700 mb-1">Case Number *</label>
                            <input type="text" name="caseNumber" id="caseNumber" value={caseData.caseNumber} onChange={handleChange} required 
                                   className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"/>
                        </div>
                        <div>
                            <label htmlFor="caseName" className="block text-sm font-medium text-gray-700 mb-1">Case Name *</label>
                            <input type="text" name="caseName" id="caseName" value={caseData.caseName} onChange={handleChange} required
                                   className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"/>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="caseType" className="block text-sm font-medium text-gray-700 mb-1">Case Type</label>
                            <select name="caseType" id="caseType" value={caseData.caseType} onChange={handleChange}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white">
                                {caseTypes.map(type => <option key={type} value={type}>{type}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="dateFiled" className="block text-sm font-medium text-gray-700 mb-1">Date Filed *</label>
                            <input type="date" name="dateFiled" id="dateFiled" value={caseData.dateFiled} onChange={handleChange} required
                                   className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"/>
                        </div>
                    </div>

                     <div>
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select name="status" id="status" value={caseData.status} onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white">
                            {caseStatuses.map(status => <option key={status} value={status}>{status}</option>)}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="summary" className="block text-sm font-medium text-gray-700 mb-1">Summary</label>
                        <textarea name="summary" id="summary" value={caseData.summary} onChange={handleChange} rows="3"
                                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"></textarea>
                    </div>
                    
                    <fieldset className="border border-gray-300 p-4 rounded-lg">
                        <legend className="text-lg font-medium text-gray-800 px-2">Parties Involved</legend>
                        {caseData.parties.map((party, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end mb-4 p-3 bg-gray-50 rounded-md">
                                <div className="md:col-span-1">
                                    <label htmlFor={`partyName-${index}`} className="block text-xs font-medium text-gray-600 mb-1">Party Name *</label>
                                    <input type="text" name="name" id={`partyName-${index}`} value={party.name} onChange={(e) => handlePartyChange(index, e)} required
                                           className="w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-transparent transition"/>
                                </div>
                                <div className="md:col-span-1">
                                    <label htmlFor={`partyRole-${index}`} className="block text-xs font-medium text-gray-600 mb-1">Role *</label>
                                     <select name="role" id={`partyRole-${index}`} value={party.role} onChange={(e) => handlePartyChange(index, e)} required
                                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-transparent transition bg-white">
                                        {partyRoles.map(role => <option key={role} value={role}>{role}</option>)}
                                    </select>
                                </div>
                                <div className="md:col-span-1 flex items-end">
                                    {caseData.parties.length > 1 && (
                                        <button type="button" onClick={() => removeParty(index)} 
                                                className="text-red-500 hover:text-red-700 font-medium py-2 px-3 rounded-md hover:bg-red-50 transition text-sm">
                                            Remove
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                        <button type="button" onClick={addParty} 
                                className="mt-2 text-blue-600 hover:text-blue-800 font-semibold py-2 px-4 rounded-lg border border-blue-600 hover:bg-blue-50 transition duration-150 ease-in-out text-sm">
                            Add Another Party
                        </button>
                    </fieldset>
                    
                    <div className="pt-2 pb-2 flex justify-end space-x-3 border-t border-gray-200 mt-auto sticky bottom-0 bg-white">
                        <button type="button" onClick={onClose} 
                                className="py-2 px-6 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg shadow-sm transition">
                            Cancel
                        </button>
                        <button type="submit" 
                                className="py-2 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition">
                            {isEditMode ? 'Save Changes' : 'Add Case'}
                        </button>
                    </div>
                </form>
            </div>
            {/* FIX: Removed non-standard 'jsx' and 'global' attributes */}
            <style>{`
                @keyframes modalEnter {
                    0% { transform: scale(0.95); opacity: 0; }
                    100% { transform: scale(1); opacity: 1; }
                }
                .animate-modalEnter {
                    animation: modalEnter 0.2s ease-out forwards;
                }
            `}</style>
        </div>
    );
};


// --- CaseDetailModal Component ---
const CaseDetailModal = ({ isOpen, onClose, caseItem }) => {
    if (!isOpen || !caseItem) return null;

    const lastUpdatedDisplay = caseItem.lastUpdated ? new Date(caseItem.lastUpdated).toLocaleString() : 'N/A';
    const createdAtDisplay = caseItem.createdAt ? new Date(caseItem.createdAt).toLocaleString() : 'N/A';


    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-xl max-h-[85vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-modalEnter">
                 <div className="flex justify-between items-center p-5 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800 truncate" title={caseItem.caseName}>{caseItem.caseName}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
                        <CloseIcon />
                    </button>
                </div>
                
                <div className="p-6 space-y-5 overflow-y-auto flex-grow">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Case Number</p>
                            <p className="text-lg text-gray-800">{caseItem.caseNumber}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Status</p>
                            <p className={`text-lg font-semibold ${
                                caseItem.status === 'Open' ? 'text-green-600' :
                                caseItem.status === 'Closed' ? 'text-red-600' :
                                caseItem.status === 'Pending' ? 'text-yellow-600' :
                                'text-gray-800'
                            }`}>{caseItem.status}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Case Type</p>
                            <p className="text-lg text-gray-800">{caseItem.caseType}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Date Filed</p>
                            <p className="text-lg text-gray-800">{new Date(caseItem.dateFiled).toLocaleDateString()}</p>
                        </div>
                    </div>

                    <div>
                        <p className="text-sm font-medium text-gray-500 mb-1">Summary</p>
                        <p className="text-gray-700 bg-gray-50 p-3 rounded-md whitespace-pre-wrap">{caseItem.summary || 'No summary provided.'}</p>
                    </div>

                    {caseItem.parties && caseItem.parties.length > 0 && (
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-2">Parties Involved</p>
                            <ul className="space-y-2">
                                {caseItem.parties.map((party, index) => (
                                    <li key={index} className="p-3 bg-blue-50 rounded-md border border-blue-200">
                                        <span className="font-semibold text-blue-700">{party.name}</span>
                                        <span className="text-sm text-blue-600"> ({party.role})</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    
                     <div className="text-xs text-gray-400 mt-4 pt-2 border-t border-gray-200">
                        <p>Last Updated: {lastUpdatedDisplay}</p>
                        <p>Created At: {createdAtDisplay}</p>
                    </div>
                </div>
                 <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end sticky bottom-0">
                    <button 
                        onClick={onClose} 
                        className="py-2 px-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition"
                    >
                        Close
                    </button>
                </div>
            </div>
             {/* FIX: Removed non-standard 'jsx' and 'global' attributes */}
             <style>{`
                @keyframes modalEnter {
                    0% { transform: scale(0.95); opacity: 0; }
                    100% { transform: scale(1); opacity: 1; }
                }
                .animate-modalEnter {
                    animation: modalEnter 0.2s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

// --- Notification Component ---
const Notification = ({ type, message, onClose }) => {
    const bgColor = type === 'error' ? 'bg-red-500' : 'bg-green-500';
    useEffect(() => {
        if(message) {
            const timer = setTimeout(() => {
                onClose();
            }, 5000); 
            return () => clearTimeout(timer);
        }
    }, [message, onClose]);

    if (!message) return null;

    return (
        <div className={`fixed top-5 right-5 ${bgColor} text-white p-4 rounded-lg shadow-lg z-[100] flex items-center animate-fadeInDown`}>
            <span>{message}</span>
            <button onClick={onClose} className="ml-4 text-xl font-bold hover:text-gray-200">&times;</button>
            {/* FIX: Removed non-standard 'jsx' and 'global' attributes */}
            <style>{`
                @keyframes fadeInDown {
                    0% { opacity: 0; transform: translateY(-20px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeInDown { animation: fadeInDown 0.3s ease-out forwards; }
            `}</style>
        </div>
    );
};

// --- ConfirmDeleteModal Component ---
const ConfirmDeleteModal = ({ isOpen, onClose, onConfirm, itemName }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 transform transition-all duration-300 scale-95 opacity-0 animate-modalEnter">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Confirm Deletion</h2>
                <p className="text-gray-600 mb-6">
                    Are you sure you want to delete the case: <strong className="text-red-600">{itemName}</strong>? This action cannot be undone.
                </p>
                <div className="flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg shadow-sm transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="py-2 px-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-md transition"
                    >
                        Delete
                    </button>
                </div>
            </div>
            {/* FIX: Removed non-standard 'jsx' and 'global' attributes */}
            <style>{`
                @keyframes modalEnter { 0% { transform: scale(0.95); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }
                .animate-modalEnter { animation: modalEnter 0.2s ease-out forwards; }
            `}</style>
        </div>
    );
};


export default AddCase;
