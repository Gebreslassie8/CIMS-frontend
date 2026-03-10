import React from 'react';

// --- MOCK DATA ---
// In a real application, this data would come from a parent component or an API call.
const mockCases = [
    { id: 'CS-2024-001', title: 'Network Infrastructure Upgrade', client: 'Acme Corporation', assignedTo: 'Jane Doe', status: 'In Progress' },
    { id: 'CS-2024-002', title: 'Software Licensing Renewal', client: 'Globex Inc.', assignedTo: 'John Smith', status: 'Resolved' },
    { id: 'CS-2024-003', title: 'Onboarding for New Client', client: 'Stark Industries', assignedTo: 'Unassigned', status: 'Open' },
    { id: 'CS-2023-987', title: 'Q4 Financial Report Audit', client: 'Wayne Enterprises', assignedTo: 'Peter Parker', status: 'Closed' },
    { id: 'CS-2024-005', title: 'Server Maintenance', client: 'Cyberdyne Systems', assignedTo: 'Sarah Connor', status: 'In Progress' },
];

// --- HELPER COMPONENTS ---

// A reusable component for status badges, required by CaseItem.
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

// The individual list item component, required by CaseList.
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

// --- PRIMARY CaseList COMPONENT ---
const CaseList = ({ cases, onAssignClick }) => (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
        <div className="min-w-full">
            {/* Case List Headers */}
            <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                <div className="col-span-12 sm:col-span-4 lg:col-span-3">Case Details</div>
                <div className="hidden sm:block sm:col-span-3 lg:col-span-3">Client</div>
                <div className="hidden sm:block sm:col-span-2 lg:col-span-2">Assigned To</div>
                <div className="hidden sm:block sm:col-span-2 lg:col-span-2">Status</div>
                <div className="hidden sm:block sm:col-span-1 lg:col-span-2 text-right">Actions</div>
            </div>
            {/* Case List Body */}
            <div className="divide-y divide-gray-200">
                {cases && cases.length > 0 ? (
                    cases.map(caseItem => <CaseItem key={caseItem.id} caseData={caseItem} onAssignClick={onAssignClick} />)
                ) : (
                    <div className="p-6 text-center text-gray-500">No cases to display.</div>
                )}
            </div>
        </div>
    </div>
);


// --- App Component (To demonstrate the CaseList) ---
export default function App() {
    
    // Placeholder function for the assign action.
    const handleAssignClick = (caseData) => {
        console.log("Assign button clicked for:", caseData);
        // In a real app, this would open a modal or trigger another state change.
        alert(`Assign action for case: ${caseData.id}`);
    };

    return (
        <div className="bg-gray-50 min-h-screen font-sans p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Case List</h1>
            <CaseList cases={mockCases} onAssignClick={handleAssignClick} />
        </div>
    );
}
