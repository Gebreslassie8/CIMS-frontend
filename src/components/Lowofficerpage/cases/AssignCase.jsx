import React, { useState, useMemo } from 'react';

// --- SVG ICONS (replacing react-icons) ---
const SearchIcon = ({ className }) => (
    <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const CloseIcon = ({ className }) => (
    <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

const ChevronDownIcon = ({ className }) => (
     <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
);


// --- MOCK DATA ---
const initialCases = [
    { id: 'CS-2024-001', title: 'Network Infrastructure Upgrade', client: 'Acme Corporation', assignedTo: 'Jane Doe', status: 'In Progress' },
    { id: 'CS-2024-002', title: 'Software Licensing Renewal', client: 'Globex Inc.', assignedTo: 'John Smith', status: 'Resolved' },
    { id: 'CS-2024-003', title: 'Onboarding for New Client', client: 'Stark Industries', assignedTo: 'Unassigned', status: 'Open' },
    { id: 'CS-2023-987', title: 'Q4 Financial Report Audit', client: 'Wayne Enterprises', assignedTo: 'Peter Parker', status: 'Closed' },
    { id: 'CS-2024-005', title: 'Server Maintenance', client: 'Cyberdyne Systems', assignedTo: 'Sarah Connor', status: 'In Progress' },
    { id: 'CS-2024-006', title: 'New Website Design Mockup', client: 'Ollivanders Wand Shop', assignedTo: 'Unassigned', status: 'Open' },
];

const teamMembers = ['Jane Doe', 'John Smith', 'Peter Parker', 'Sarah Connor', 'Bruce Wayne'];

// --- HELPER COMPONENTS ---

const StatusBadge = ({ status }) => {
    const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    const statusClasses = {
        'Open': 'bg-blue-100 text-blue-800',
        'In Progress': 'bg-yellow-100 text-yellow-800',
        'Resolved': 'bg-green-100 text-green-800',
        'Closed': 'bg-gray-100 text-gray-800',
    };
    return <span className={`${baseClasses} ${statusClasses[status] || statusClasses['Closed']}`}>{status}</span>;
};

// --- MAIN COMPONENTS ---

const Header = () => (
    <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Case Management</h1>
                <p className="mt-1 text-sm text-gray-500">Overview of all active and pending cases.</p>
            </div>
            <div className="mt-4 sm:mt-0">
                <button className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition duration-300 ease-in-out">
                    + New Case
                </button>
            </div>
        </div>
    </div>
);

const FilterBar = ({ onSearch, onFilter }) => (
    <div className="p-6 bg-gray-50 border-b border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="relative md:col-span-2">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <SearchIcon className="w-5 h-5 text-gray-400" />
                </span>
                <input
                    type="text"
                    onChange={(e) => onSearch(e.target.value)}
                    placeholder="Search by case ID, client name, or keyword..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
            </div>
            <div className="relative">
                 <select
                    onChange={(e) => onFilter(e.target.value)}
                    className="w-full py-2 px-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition appearance-none"
                >
                    <option value="All">All Statuses</option>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Closed">Closed</option>
                </select>
                <ChevronDownIcon className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
        </div>
    </div>
);

const CaseItem = ({ caseData, onAssignClick }) => (
    <div className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-gray-50 transition duration-150 ease-in-out">
        <div className="col-span-12 sm:col-span-4 lg:col-span-3">
            <p className="font-semibold text-gray-900">{caseData.title}</p>
            <p className="text-sm text-gray-500">ID: {caseData.id}</p>
        </div>
        <div className="col-span-6 sm:col-span-3 lg:col-span-3 text-sm text-gray-700">{caseData.client}</div>
        <div className="col-span-6 sm:col-span-2 lg:col-span-2 text-sm text-gray-700">{caseData.assignedTo}</div>
        <div className="col-span-6 sm:col-span-2 lg:col-span-2">
            <StatusBadge status={caseData.status} />
        </div>
        <div className="col-span-6 sm:col-span-1 lg:col-span-2 text-right">
            {caseData.assignedTo === 'Unassigned' ? (
                <button onClick={() => onAssignClick(caseData)} className="bg-blue-100 text-blue-800 font-semibold py-1 px-3 rounded-lg hover:bg-blue-200 text-xs transition-colors">
                    Assign
                </button>
            ) : (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">View</button>
            )}
        </div>
    </div>
);

const CaseList = ({ cases, onAssignClick }) => (
    <div className="overflow-x-auto">
        <div className="min-w-full">
            <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                <div className="col-span-12 sm:col-span-4 lg:col-span-3">Case Details</div>
                <div className="hidden sm:block sm:col-span-3 lg:col-span-3">Client</div>
                <div className="hidden sm:block sm:col-span-2 lg:col-span-2">Assigned To</div>
                <div className="hidden sm:block sm:col-span-2 lg:col-span-2">Status</div>
                <div className="hidden sm:block sm:col-span-1 lg:col-span-2 text-right">Actions</div>
            </div>
            <div className="divide-y divide-gray-200" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
                {cases.length > 0 ? (
                    cases.map(caseItem => <CaseItem key={caseItem.id} caseData={caseItem} onAssignClick={onAssignClick} />)
                ) : (
                    <div className="p-6 text-center text-gray-500">No cases found.</div>
                )}
            </div>
        </div>
    </div>
);

const Pagination = ({ totalResults }) => (
     <div className="p-4 border-t border-gray-200">
        <nav className="flex items-center justify-between text-sm">
            <div>
                <p className="text-gray-600">
                    Showing <span className="font-medium">1</span> to <span className="font-medium">{totalResults}</span> of <span className="font-medium">{totalResults}</span> results
                </p>
            </div>
            <div className="flex items-center space-x-2">
                <button className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed" disabled>Previous</button>
                <button className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100">Next</button>
            </div>
        </nav>
    </div>
);

const AssignCaseModal = ({ isOpen, onClose, onAssign, caseData }) => {
    const [assignee, setAssignee] = useState('');
    const [notes, setNotes] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!assignee) {
            // In a real app, use a more elegant notification system
            alert("Please select a team member.");
            return;
        }
        onAssign(caseData.id, assignee, notes);
        setAssignee('');
        setNotes('');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4 transition-opacity duration-300">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-auto transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale">
                <div className="flex justify-between items-center p-5 border-b border-gray-200">
                    <h3 className="text-xl font-semibold text-gray-900">Assign Case</h3>
                    <button onClick={onClose} className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center">
                        <CloseIcon className="w-5 h-5" />
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <p className="mb-4 text-gray-600">Assigning Case ID: <span className="font-bold text-gray-800">{caseData?.id}</span></p>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="assignee" className="block mb-2 text-sm font-medium text-gray-700">Assign To</label>
                                <select id="assignee" value={assignee} onChange={(e) => setAssignee(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5">
                                    <option value="" disabled>Choose a team member</option>
                                    {teamMembers.map(member => <option key={member} value={member}>{member}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="notes" className="block mb-2 text-sm font-medium text-gray-700">Notes (Optional)</label>
                                <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows="3" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="Add any relevant notes..."></textarea>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-end p-6 space-x-2 border-t border-gray-200 rounded-b">
                        <button type="button" onClick={onClose} className="text-gray-500 bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg border border-gray-200 text-sm font-medium px-5 py-2.5 hover:text-gray-900">Cancel</button>
                        <button type="submit" className="text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center">Confirm Assignment</button>
                    </div>
                </form>
            </div>
            <style>{`
                @keyframes fadeInScale {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fade-in-scale { animation: fadeInScale 0.3s ease-out forwards; }
            `}</style>
        </div>
    );
};


// --- App Component (Main Entry Point) ---
export default function App() {
    const [cases, setCases] = useState(initialCases);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCase, setSelectedCase] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Logic to handle opening the assignment modal
    const handleOpenAssignModal = (caseData) => {
        setSelectedCase(caseData);
        setIsModalOpen(true);
    };

    // Logic to handle closing the modal
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedCase(null);
    };

    // Logic to update a case after assignment
    const handleAssignCase = (caseId, assignee, notes) => {
        setCases(currentCases =>
            currentCases.map(c =>
                c.id === caseId
                    ? { ...c, assignedTo: assignee, status: 'In Progress' }
                    : c
            )
        );
        console.log(`Case ${caseId} assigned to ${assignee}. Notes: ${notes}`);
    };
    
    // Memoized filtering logic
    const filteredCases = useMemo(() => {
        return cases
            .filter(c => statusFilter === 'All' || c.status === statusFilter)
            .filter(c => {
                const search = searchTerm.toLowerCase();
                return (
                    c.id.toLowerCase().includes(search) ||
                    c.title.toLowerCase().includes(search) ||
                    c.client.toLowerCase().includes(search)
                );
            });
    }, [cases, searchTerm, statusFilter]);

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 font-sans">
            <div className="container mx-auto p-4 sm:p-6 lg:p-8">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <Header />
                    <FilterBar onSearch={setSearchTerm} onFilter={setStatusFilter} />
                    <CaseList cases={filteredCases} onAssignClick={handleOpenAssignModal} />
                    <Pagination totalResults={filteredCases.length}/>
                </div>
            </div>

            <AssignCaseModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onAssign={handleAssignCase}
                caseData={selectedCase}
            />
        </div>
    );
}
