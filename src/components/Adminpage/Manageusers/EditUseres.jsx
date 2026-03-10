// EditUser.js
import React, { useState } from "react";
import { useLocation, useParams } from "react-router-dom"; // Add useLocation
import UserTable from "../../../forms/UserTable";
import ReusableForm from "../../../forms/ReusableForm";
import ReusableButton from "../../../forms/ReusableButton";
import ValidationSchema from "../../../schema/ValidationSchema";

const EditUser = () => {
    const location = useLocation(); // Get navigation state
    const { id } = useParams(); // Get ID from URL
    const [modalVisible, setModalVisible] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    
    // Get user from navigation state OR find by ID
    const userFromState = location.state?.user;
    
    // Initialize editingUser from navigation state
    React.useEffect(() => {
        if (userFromState) {
            setEditingUser(userFromState);
        }
    }, [userFromState]);

    // Remove the initialUsers prop since we're not using it
    // const [users, setUsers] = useState(initialUsers || []); // DELETE THIS LINE

    const fields = [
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

    const handleEdit = (user) => {
        setEditingUser(user);
        setModalVisible(true);
    };

    const handleSubmit = (values, { resetForm }) => {
        // For now, just show what would be updated
        console.log("Updated user:", values);
        alert(`User ${values.fullName} updated successfully!`);
        
        // In real app, you would update the backend here
        // Then navigate back to users list
        window.history.back();
    };

    const initialFormValues = editingUser
        ? {
            ...editingUser,
            streetAddress: editingUser.address?.streetAddress || "",
            city: editingUser.address?.city || "",
            stateProvince: editingUser.address?.stateProvince || "",
            postalCode: editingUser.address?.postalCode || "",
            country: editingUser.address?.country || "",
            emergencyContactName: editingUser.emergencyContact?.name || "",
            emergencyContactRelationship: editingUser.emergencyContact?.relationship || "",
            emergencyContactPhone: editingUser.emergencyContact?.phone || "",
        }
        : {};

    // Show loading if no user data
    if (!editingUser) {
        return (
            <div className="max-w-7xl mx-auto p-8">
                <div className="text-center py-12">
                    <h2 className="text-2xl font-bold text-gray-600">Loading user data...</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto p-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Edit User: {editingUser.fullName}</h2>
                    <ReusableButton
                        label="← Back to Users"
                        onClick={() => window.history.back()}
                        className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
                    />
                </div>

                <ReusableForm
                    id="edit-user-form"
                    fields={fields}
                    initialValues={initialFormValues}
                    validationSchema={ValidationSchema}
                    onSubmit={handleSubmit}
                    render={(formik) => (
                        <div className="space-y-4">
                            <ReusableButton
                                type="submit"
                                label={formik.isSubmitting ? "Updating..." : "Update User"}
                                disabled={formik.isSubmitting}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md"
                            />
                            <ReusableButton
                                type="button"
                                label="Cancel"
                                onClick={() => window.history.back()}
                                className="w-full bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-md"
                            />
                        </div>
                    )}
                />
            </div>
        </div>
    );
};

export default EditUser;