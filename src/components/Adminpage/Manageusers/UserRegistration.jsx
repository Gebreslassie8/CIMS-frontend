import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserTable from "../../../forms/UserTable";
import ReusableForm from "../../../forms/ReusableForm";
import ReusableButton from "../../../forms/ReusableButton";
import ValidationSchema from "../../../schema/ValidationSchema";

const mockUsers = [
  {
    id: 1,
    fullName: "John Doe",
    email: "john.doe@example.com",
    role: "Admin",
    idNumber: "ID123456",
    courtAffiliation: "High Court",
    contactNumber: "+123456789",
    dateOfBirth: "1980-01-01",
    gender: "Male",
    nationality: "American",
    maritalStatus: "Married",
    address: {
      streetAddress: "123 Main St",
      city: "New York",
      stateProvince: "NY",
      postalCode: "10001",
      country: "USA",
    },
    emergencyContact: {
      name: "Jane Doe",
      relationship: "Spouse",
      phone: "+987654321",
    },
    professionalLicenseNumber: "LIC987654",
    dateOfRegistration: "2025-01-01",
    profilePictureUrl: null,
  },
  {
    id: 2,
    fullName: "Alice Smith",
    email: "alice.smith@example.com",
    role: "Judge",
    idNumber: "ID789012",
    courtAffiliation: "District Court",
    contactNumber: "+1122334455",
    dateOfBirth: "1975-05-15",
    gender: "Female",
    nationality: "American",
    maritalStatus: "Single",
    address: {
      streetAddress: "456 Elm St",
      city: "Los Angeles",
      stateProvince: "CA",
      postalCode: "90001",
      country: "USA",
    },
    emergencyContact: {
      name: "Bob Smith",
      relationship: "Brother",
      phone: "+5566778899",
    },
    professionalLicenseNumber: "LIC123456",
    dateOfRegistration: "2025-02-01",
    profilePictureUrl: null,
  },
];

const UserRegistration = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState(mockUsers); // initial mock data
  const [modalVisible, setModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);

  const initialValues = {
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    idNumber: "",
    courtAffiliation: "",
    contactNumber: "",
    dateOfBirth: "",
    gender: "",
    streetAddress: "",
    city: "",
    stateProvince: "",
    postalCode: "",
    country: "",
    nationality: "",
    maritalStatus: "",
    emergencyContactName: "",
    emergencyContactRelationship: "",
    emergencyContactPhone: "",
    professionalLicenseNumber: "",
    dateOfRegistration: "",
    profilePicture: null,
  };

  const fields = [
    { name: "fullName", label: "Full Name", type: "text", placeholder: "Enter full name" },
    { name: "email", label: "Email", type: "email", placeholder: "Enter email" },
    { name: "password", label: "Password", type: "password", placeholder: "Enter password" },
    { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "Confirm password" },
    {
      name: "role",
      label: "Role",
      type: "select",
      options: [
        { value: "", label: "Select Role" },
        { value: "Admin", label: "Admin" },
        { value: "Law Officer", label: "Law Officer" },
        { value: "Judge", label: "Judge" },
        { value: "Advocator", label: "Advocator" },
        { value: "User", label: "User" },
      ],
    },
    { name: "idNumber", label: "ID Number", type: "text", placeholder: "Enter ID Number" },
    { name: "courtAffiliation", label: "Court Affiliation", type: "text", placeholder: "Enter court" },
    { name: "contactNumber", label: "Contact Number", type: "text", placeholder: "Enter contact number" },
    { name: "dateOfBirth", label: "Date of Birth", type: "text" },
    {
      name: "gender",
      label: "Gender",
      type: "select",
      options: [
        { value: "", label: "Select Gender" },
        { value: "Male", label: "Male" },
        { value: "Female", label: "Female" },
        { value: "Other", label: "Other" },
      ],
    },
    { name: "nationality", label: "Nationality", type: "text", placeholder: "Enter nationality" },
    {
      name: "maritalStatus",
      label: "Marital Status",
      type: "select",
      options: [
        { value: "", label: "Select" },
        { value: "Single", label: "Single" },
        { value: "Married", label: "Married" },
        { value: "Others", label: "Others" },
      ],
    },
    { name: "streetAddress", label: "Street Address", type: "text", placeholder: "Enter street" },
    { name: "city", label: "City", type: "text", placeholder: "Enter city" },
    { name: "stateProvince", label: "State/Province", type: "text", placeholder: "Enter state/province" },
    { name: "postalCode", label: "Postal Code", type: "text", placeholder: "Enter postal code" },
    { name: "country", label: "Country", type: "text", placeholder: "Enter country" },
    { name: "emergencyContactName", label: "Emergency Contact Name", type: "text", placeholder: "Name" },
    { name: "emergencyContactRelationship", label: "Emergency Contact Relationship", type: "text", placeholder: "Relationship" },
    { name: "emergencyContactPhone", label: "Emergency Contact Phone", type: "text", placeholder: "Phone" },
    { name: "professionalLicenseNumber", label: "Professional License", type: "text", placeholder: "License #" },
    { name: "dateOfRegistration", label: "Date of Registration", type: "text" },
    { name: "profilePicture", label: "Profile Picture", type: "file" },
  ];

  // Edit fields without password
  const editFields = [
    { name: "fullName", label: "Full Name", type: "text", placeholder: "Enter full name" },
    { name: "email", label: "Email", type: "email", placeholder: "Enter email" },
    {
      name: "role",
      label: "Role",
      type: "select",
      options: [
        { value: "", label: "Select Role" },
        { value: "Admin", label: "Admin" },
        { value: "Law Officer", label: "Law Officer" },
        { value: "Judge", label: "Judge" },
        { value: "Advocator", label: "Advocator" },
        { value: "User", label: "User" },
      ],
    },
    { name: "idNumber", label: "ID Number", type: "text", placeholder: "Enter ID Number" },
    { name: "courtAffiliation", label: "Court Affiliation", type: "text", placeholder: "Enter court" },
    { name: "contactNumber", label: "Contact Number", type: "text", placeholder: "Enter contact number" },
    { name: "dateOfBirth", label: "Date of Birth", type: "text" },
    {
      name: "gender",
      label: "Gender",
      type: "select",
      options: [
        { value: "", label: "Select Gender" },
        { value: "Male", label: "Male" },
        { value: "Female", label: "Female" },
        { value: "Other", label: "Other" },
      ],
    },
    { name: "nationality", label: "Nationality", type: "text", placeholder: "Enter nationality" },
    {
      name: "maritalStatus",
      label: "Marital Status",
      type: "select",
      options: [
        { value: "", label: "Select" },
        { value: "Single", label: "Single" },
        { value: "Married", label: "Married" },
        { value: "Others", label: "Others" },
      ],
    },
    { name: "streetAddress", label: "Street Address", type: "text", placeholder: "Enter street" },
    { name: "city", label: "City", type: "text", placeholder: "Enter city" },
    { name: "stateProvince", label: "State/Province", type: "text", placeholder: "Enter state/province" },
    { name: "postalCode", label: "Postal Code", type: "text", placeholder: "Enter postal code" },
    { name: "country", label: "Country", type: "text", placeholder: "Enter country" },
    { name: "emergencyContactName", label: "Emergency Contact Name", type: "text", placeholder: "Name" },
    { name: "emergencyContactRelationship", label: "Emergency Contact Relationship", type: "text", placeholder: "Relationship" },
    { name: "emergencyContactPhone", label: "Emergency Contact Phone", type: "text", placeholder: "Phone" },
    { name: "professionalLicenseNumber", label: "Professional License", type: "text", placeholder: "License #" },
    { name: "dateOfRegistration", label: "Date of Registration", type: "text" },
  ];

  const handleSubmit = (values, { resetForm }) => {
    const newUser = {
      id: Date.now(),
      ...values,
      address: {
        streetAddress: values.streetAddress,
        city: values.city,
        stateProvince: values.stateProvince,
        postalCode: values.postalCode,
        country: values.country,
      },
      emergencyContact: {
        name: values.emergencyContactName,
        relationship: values.emergencyContactRelationship,
        phone: values.emergencyContactPhone,
      },
      profilePictureUrl: values.profilePicture ? URL.createObjectURL(values.profilePicture) : null,
    };

    setUsers(prev => [...prev, newUser]);
    resetForm();
    setModalVisible(false);
  };

  const handleEditSubmit = (values, { resetForm }) => {
    const updatedUser = {
      ...editingUser,
      ...values,
      address: {
        streetAddress: values.streetAddress,
        city: values.city,
        stateProvince: values.stateProvince,
        postalCode: values.postalCode,
        country: values.country,
      },
      emergencyContact: {
        name: values.emergencyContactName,
        relationship: values.emergencyContactRelationship,
        phone: values.emergencyContactPhone,
      },
    };

    setUsers(users.map(u => u.id === editingUser.id ? updatedUser : u));
    setEditingUser(null);
    resetForm();
  };

  const handleDelete = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const editInitialValues = editingUser ? {
    ...editingUser,
    streetAddress: editingUser.address?.streetAddress || "",
    city: editingUser.address?.city || "",
    stateProvince: editingUser.address?.stateProvince || "",
    postalCode: editingUser.address?.postalCode || "",
    country: editingUser.address?.country || "",
    emergencyContactName: editingUser.emergencyContact?.name || "",
    emergencyContactRelationship: editingUser.emergencyContact?.relationship || "",
    emergencyContactPhone: editingUser.emergencyContact?.phone || "",
  } : {};

  return (
    <div className="max-w-7xl mx-auto p-8">
      {/* Add User Button */}
      <div className="flex justify-end mb-4">
        <ReusableButton
          label="Add New User"
          onClick={() => setModalVisible(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        />
      </div>

      {/* User Table */}
      <UserTable
        users={users}
        onEdit={(user) => setEditingUser(user)}
        onDelete={handleDelete}
        onView={(user) => setViewingUser(user)}
      />

      {/* Add User Modal */}
      {modalVisible && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-3xl p-6 max-h-[90vh] overflow-auto relative">
            {/* Close Button */}
            <ReusableButton
              label="×"
              onClick={() => setModalVisible(false)}
              className="absolute top-3 right-4 text-gray-600 hover:text-black text-2xl bg-transparent shadow-none"
            />

            <h3 className="text-2xl font-bold mb-4">Register New User</h3>

            {/* Registration Form */}
            <ReusableForm
              id="user-registration"
              fields={fields}
              initialValues={initialValues}
              validationSchema={ValidationSchema}
              onSubmit={handleSubmit}
              render={(formik) => (
                <ReusableButton
                  type="submit"
                  label={formik.isSubmitting ? "Registering..." : "Register Account"}
                  disabled={formik.isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md"
                />
              )}
            />
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-3xl p-6 max-h-[90vh] overflow-auto relative">
            {/* Close Button */}
            <ReusableButton
              label="×"
              onClick={() => setEditingUser(null)}
              className="absolute top-3 right-4 text-gray-600 hover:text-black text-2xl bg-transparent shadow-none"
            />

            <h3 className="text-2xl font-bold mb-4">Edit User: {editingUser.fullName}</h3>

            {/* Edit Form */}
            <ReusableForm
              id="edit-user-form"
              fields={editFields}
              initialValues={editInitialValues}
              validationSchema={ValidationSchema}
              onSubmit={handleEditSubmit}
              render={(formik) => (
                <ReusableButton
                  type="submit"
                  label={formik.isSubmitting ? "Updating..." : "Update User"}
                  disabled={formik.isSubmitting}
                  className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-md"
                />
              )}
            />
          </div>
        </div>
      )}

      {/* View User Modal */}
      {viewingUser && (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl p-8 max-h-[95vh] overflow-y-auto relative animate-fadeIn">
      {/* Close Button */}
      <ReusableButton
        label="×"
        onClick={() => setViewingUser(null)}
        className="absolute top-6 right-6 text-gray-500 hover:text-gray-800 hover:bg-gray-100 text-3xl bg-transparent shadow-none rounded-full w-10 h-10 flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-md"
      />

      <h3 className="text-3xl font-bold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700 pb-3 border-b border-gray-200">
        User Details: {viewingUser.fullName}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base">
        <div className="space-y-3">
          <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">ID</p>
            <p className="text-lg font-bold text-gray-900">{viewingUser.id}</p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Full Name</p>
            <p className="text-lg font-semibold text-gray-900">{viewingUser.fullName}</p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Email</p>
            <p className="text-lg font-medium text-blue-700 break-words">{viewingUser.email}</p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Role</p>
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold mt-1 ${
              viewingUser.role === 'Admin' ? 'bg-red-100 text-red-800 border border-red-200' :
              viewingUser.role === 'Judge' ? 'bg-purple-100 text-purple-800 border border-purple-200' :
              viewingUser.role === 'Law Officer' ? 'bg-blue-100 text-blue-800 border border-blue-200' :
              'bg-green-100 text-green-800 border border-green-200'
            }`}>
              {viewingUser.role}
            </span>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">ID Number</p>
            <p className="text-lg font-mono font-bold text-gray-900">{viewingUser.idNumber}</p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Court Affiliation</p>
            <p className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
              </svg>
              {viewingUser.courtAffiliation}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Contact Number</p>
            <p className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              {viewingUser.contactNumber}
            </p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Date of Birth</p>
            <p className="text-lg font-medium text-gray-900">{viewingUser.dateOfBirth}</p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Gender</p>
            <p className="text-lg font-medium text-gray-900">{viewingUser.gender}</p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Nationality</p>
            <p className="text-lg font-medium text-gray-900">{viewingUser.nationality}</p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Marital Status</p>
            <p className="text-lg font-medium text-gray-900">{viewingUser.maritalStatus}</p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Registration Date</p>
            <p className="text-lg font-medium text-gray-900">{viewingUser.dateOfRegistration}</p>
          </div>
        </div>

        <div className="md:col-span-2 space-y-3">
          <div className="bg-gradient-to-r from-blue-50 to-white p-5 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Address
            </p>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <p className="text-base font-medium text-gray-900">
                {viewingUser.address
                  ? `${viewingUser.address.streetAddress}, ${viewingUser.address.city}, ${viewingUser.address.stateProvince}, ${viewingUser.address.postalCode}, ${viewingUser.address.country}`
                  : "N/A"}
              </p>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-5 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Emergency Contact
            </p>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <p className="text-base font-medium text-gray-900">
                {viewingUser.emergencyContact
                  ? `${viewingUser.emergencyContact.name} (${viewingUser.emergencyContact.relationship}) - ${viewingUser.emergencyContact.phone}`
                  : "N/A"}
              </p>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-5 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
              </svg>
              Professional License
            </p>
            <p className="text-base font-bold text-gray-900 bg-white p-4 rounded-lg border border-gray-200">
              {viewingUser.professionalLicenseNumber || "N/A"}
            </p>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white p-5 rounded-xl border border-blue-100 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
              Profile Picture
            </p>
            <div className="flex items-center gap-6">
              {viewingUser.profilePictureUrl ? (
                <>
                  <img
                    src={viewingUser.profilePictureUrl}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-2">Profile image preview</p>
                    <ReusableButton
                      label="View Full Size"
                      onClick={() => window.open(viewingUser.profilePictureUrl, '_blank')}
                      className="text-sm px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                    />
                  </div>
                </>
              ) : (
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center border-4 border-white shadow-lg">
                  <span className="text-gray-500 text-sm font-medium">No Image</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)}
    </div>
  );
};

export default UserRegistration;