import React, { useState } from 'react';
import {
    User, Mail, Lock, ShieldCheck, Briefcase, ScanText, Building2, Phone, Calendar, Home, MapPin, Flag, Image, HelpCircle, UserRound, // Existing icons
    Globe, Heart, Contact, ClipboardList, CalendarCheck // New icons for added fields
} from 'lucide-react';

// Main App component
const RegisterClient = () => {
    // State for form fields
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('');
    const [idNumber, setIdNumber] = useState('');
    const [courtAffiliation, setCourtAffiliation] = useState('');
    const [contactNumber, setContactNumber] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [gender, setGender] = useState('');
    const [streetAddress, setStreetAddress] = useState('');
    const [city, setCity] = useState('');
    const [stateProvince, setStateProvince] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [country, setCountry] = useState('');
    const [nationality, setNationality] = useState(''); // New field
    const [maritalStatus, setMaritalStatus] = useState(''); // New field
    const [emergencyContactName, setEmergencyContactName] = useState(''); // New field
    const [emergencyContactRelationship, setEmergencyContactRelationship] = useState(''); // New field
    const [emergencyContactPhone, setEmergencyContactPhone] = useState(''); // New field
    const [professionalLicenseNumber, setProfessionalLicenseNumber] = useState(''); // New field
    const [dateOfRegistration, setDateOfRegistration] = useState(''); // New field
    const [securityQuestion, setSecurityQuestion] = useState('');
    const [securityAnswer, setSecurityAnswer] = useState('');
    const [profilePicture, setProfilePicture] = useState(null); // For file input
    const [message, setMessage] = useState(''); // For displaying success/error messages
    const [isLoading, setIsLoading] = useState(false); // For loading state

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(''); // Clear previous messages

        if (password !== confirmPassword) {
            setMessage('Passwords do not match.');
            return;
        }

        setIsLoading(true); // Set loading state

        // Prepare form data for submission
        const formData = {
            fullName,
            email,
            password, // In a real app, password should be hashed on the backend
            role,
            idNumber,
            courtAffiliation,
            contactNumber,
            dateOfBirth,
            gender,
            address: {
                streetAddress,
                city,
                stateProvince,
                postalCode,
                country,
            },
            nationality,
            maritalStatus,
            emergencyContact: {
                name: emergencyContactName,
                relationship: emergencyContactRelationship,
                phone: emergencyContactPhone,
            },
            professionalLicenseNumber,
            dateOfRegistration,
            securityQuestion,
            securityAnswer,
            // For profile picture, in a real app, you would upload the file to a storage service
            // (e.g., AWS S3, Google Cloud Storage) and store the URL in your MySQL database.
            // Here, we just indicate if a file was selected.
            profilePictureSelected: profilePicture ? true : false,
            createdAt: new Date().toISOString(),
        };

        try {
            // This is a placeholder for your backend API call.
            // Your backend would receive this data, hash the password, and save it to MySQL.
            const response = await fetch('/api/register-user', { // Replace with your actual backend endpoint
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (response.ok) {
                setMessage('User registered successfully! (Data sent to backend)');
                // Clear form fields after successful submission
                setFullName('');
                setEmail('');
                setPassword('');
                setConfirmPassword('');
                setRole('');
                setIdNumber('');
                setCourtAffiliation('');
                setContactNumber('');
                setDateOfBirth('');
                setGender('');
                setStreetAddress('');
                setCity('');
                setStateProvince('');
                setPostalCode('');
                setCountry('');
                setNationality('');
                setMaritalStatus('');
                setEmergencyContactName('');
                setEmergencyContactRelationship('');
                setEmergencyContactPhone('');
                setProfessionalLicenseNumber('');
                setDateOfRegistration('');
                setSecurityQuestion('');
                setSecurityAnswer('');
                setProfilePicture(null);
            } else {
                setMessage(`Error: ${result.message || 'Failed to register user.'}`);
            }
        } catch (error) {
            console.error('Error during registration:', error);
            setMessage(`Network error or unexpected issue: ${error.message}`);
        } finally {
            setIsLoading(false); // End loading state
        }
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md md:max-w-lg lg:max-w-xl mx-auto my-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">CIMS User Registration</h2>
            <p className="text-gray-600 mb-8 text-center">Please fill out the form below to create a new user account for the Court Information Management System.</p>

            <form onSubmit={handleSubmit}>
                {/* Full Name Field */}
                <div className="mb-5 relative">
                    <label htmlFor="fullName" className="block text-gray-700 text-sm font-medium mb-2">Full Name</label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            placeholder="John Doe"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Email Address Field */}
                <div className="mb-5 relative">
                    <label htmlFor="email" className="block text-gray-700 text-sm font-medium mb-2">Email Address</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="john.doe@example.com"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Password Field */}
                <div className="mb-5 relative">
                    <label htmlFor="password" className="block text-gray-700 text-sm font-medium mb-2">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="••••••••"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Confirm Password Field */}
                <div className="mb-6 relative">
                    <label htmlFor="confirmPassword" className="block text-gray-700 text-sm font-medium mb-2">Confirm Password</label>
                    <div className="relative">
                        <ShieldCheck className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="••••••••"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Role Field */}
                <div className="mb-5 relative">
                    <label htmlFor="role" className="block text-gray-700 text-sm font-medium mb-2">Role</label>
                    <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <select
                            id="role"
                            name="role"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out appearance-none"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            required
                        >
                            <option value="">Select a role</option>
                            <option value="Judge">Judge</option>
                            <option value="Lawyer">Lawyer</option>
                            <option value="Clerk">Clerk</option>
                            <option value="Administrator">Administrator</option>
                            <option value="Other">Other</option>
                        </select>
                        {/* Custom arrow for select dropdown */}
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                        </div>
                    </div>
                </div>

                {/* ID Number Field */}
                <div className="mb-5 relative">
                    <label htmlFor="idNumber" className="block text-gray-700 text-sm font-medium mb-2">Bar ID / Employee ID</label>
                    <div className="relative">
                        <ScanText className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            id="idNumber"
                            name="idNumber"
                            placeholder="e.g., 12345 or ABC-6789"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={idNumber}
                            onChange={(e) => setIdNumber(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Professional License/Bar Number Field (New) */}
                <div className="mb-5 relative">
                    <label htmlFor="professionalLicenseNumber" className="block text-gray-700 text-sm font-medium mb-2">Professional License / Bar Number (if applicable)</label>
                    <div className="relative">
                        <ClipboardList className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            id="professionalLicenseNumber"
                            name="professionalLicenseNumber"
                            placeholder="e.g., 98765-XYZ"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={professionalLicenseNumber}
                            onChange={(e) => setProfessionalLicenseNumber(e.target.value)}
                        />
                    </div>
                </div>

                {/* Court/Department Affiliation Field */}
                <div className="mb-5 relative">
                    <label htmlFor="courtAffiliation" className="block text-gray-700 text-sm font-medium mb-2">Court / Department Affiliation</label>
                    <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            id="courtAffiliation"
                            name="courtAffiliation"
                            placeholder="e.g., High Court of Justice, Family Division"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={courtAffiliation}
                            onChange={(e) => setCourtAffiliation(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Contact Number Field */}
                <div className="mb-6 relative">
                    <label htmlFor="contactNumber" className="block text-gray-700 text-sm font-medium mb-2">Contact Number</label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="tel" // Use type="tel" for phone numbers
                            id="contactNumber"
                            name="contactNumber"
                            placeholder="e.g., +1234567890"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={contactNumber}
                            onChange={(e) => setContactNumber(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Date of Birth Field */}
                <div className="mb-5 relative">
                    <label htmlFor="dateOfBirth" className="block text-gray-700 text-sm font-medium mb-2">Date of Birth</label>
                    <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="date"
                            id="dateOfBirth"
                            name="dateOfBirth"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={dateOfBirth}
                            onChange={(e) => setDateOfBirth(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Gender Field */}
                <div className="mb-5 relative">
                    <label htmlFor="gender" className="block text-gray-700 text-sm font-medium mb-2">Gender</label>
                    <div className="relative">
                        <UserRound className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <select
                            id="gender"
                            name="gender"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out appearance-none"
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                            required
                        >
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Non-binary">Non-binary</option>
                            <option value="Prefer not to say">Prefer not to say</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                        </div>
                    </div>
                </div>

                {/* Nationality Field (New) */}
                <div className="mb-5 relative">
                    <label htmlFor="nationality" className="block text-gray-700 text-sm font-medium mb-2">Nationality</label>
                    <div className="relative">
                        <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            id="nationality"
                            name="nationality"
                            placeholder="e.g., American, Ethiopian"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={nationality}
                            onChange={(e) => setNationality(e.target.value)}
                        />
                    </div>
                </div>

                {/* Marital Status Field (New) */}
                <div className="mb-5 relative">
                    <label htmlFor="maritalStatus" className="block text-gray-700 text-sm font-medium mb-2">Marital Status</label>
                    <div className="relative">
                        <Heart className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <select
                            id="maritalStatus"
                            name="maritalStatus"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out appearance-none"
                            value={maritalStatus}
                            onChange={(e) => setMaritalStatus(e.target.value)}
                        >
                            <option value="">Select status</option>
                            <option value="Single">Single</option>
                            <option value="Married">Married</option>
                            <option value="Divorced">Divorced</option>
                            <option value="Widowed">Widowed</option>
                            <option value="Other">Other</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                        </div>
                    </div>
                </div>

                {/* Address Section */}
                <div className="mb-6 p-4 border border-gray-200 rounded-md bg-gray-50">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center"><Home className="mr-2" size={20} /> Address Information</h3>

                    {/* Street Address */}
                    <div className="mb-4 relative">
                        <label htmlFor="streetAddress" className="block text-gray-700 text-sm font-medium mb-2">Street Address</label>
                        <div className="relative">
                            <input
                                type="text"
                                id="streetAddress"
                                name="streetAddress"
                                placeholder="123 Main St"
                                className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                                value={streetAddress}
                                onChange={(e) => setStreetAddress(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* City */}
                    <div className="mb-4 relative">
                        <label htmlFor="city" className="block text-gray-700 text-sm font-medium mb-2">City</label>
                        <div className="relative">
                            <input
                                type="text"
                                id="city"
                                name="city"
                                placeholder="Anytown"
                                className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* State/Province & Postal Code */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="relative">
                            <label htmlFor="stateProvince" className="block text-gray-700 text-sm font-medium mb-2">State/Province</label>
                            <input
                                type="text"
                                id="stateProvince"
                                name="stateProvince"
                                placeholder="CA"
                                className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                                value={stateProvince}
                                onChange={(e) => setStateProvince(e.target.value)}
                            />
                        </div>
                        <div className="relative">
                            <label htmlFor="postalCode" className="block text-gray-700 text-sm font-medium mb-2">Postal Code</label>
                            <input
                                type="text"
                                id="postalCode"
                                name="postalCode"
                                placeholder="90210"
                                className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                                value={postalCode}
                                onChange={(e) => setPostalCode(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Country */}
                    <div className="relative">
                        <label htmlFor="country" className="block text-gray-700 text-sm font-medium mb-2">Country</label>
                        <div className="relative">
                            <Flag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                id="country"
                                name="country"
                                placeholder="United States"
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                                value={country}
                                onChange={(e) => setCountry(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Emergency Contact Section (New) */}
                <div className="mb-6 p-4 border border-gray-200 rounded-md bg-gray-50">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center"><Contact className="mr-2" size={20} /> Emergency Contact</h3>

                    {/* Emergency Contact Name */}
                    <div className="mb-4 relative">
                        <label htmlFor="emergencyContactName" className="block text-gray-700 text-sm font-medium mb-2">Name</label>
                        <input
                            type="text"
                            id="emergencyContactName"
                            name="emergencyContactName"
                            placeholder="Emergency Contact Name"
                            className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={emergencyContactName}
                            onChange={(e) => setEmergencyContactName(e.target.value)}
                        />
                    </div>

                    {/* Emergency Contact Relationship */}
                    <div className="mb-4 relative">
                        <label htmlFor="emergencyContactRelationship" className="block text-gray-700 text-sm font-medium mb-2">Relationship</label>
                        <input
                            type="text"
                            id="emergencyContactRelationship"
                            name="emergencyContactRelationship"
                            placeholder="e.g., Parent, Spouse"
                            className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={emergencyContactRelationship}
                            onChange={(e) => setEmergencyContactRelationship(e.target.value)}
                        />
                    </div>

                    {/* Emergency Contact Phone */}
                    <div className="relative">
                        <label htmlFor="emergencyContactPhone" className="block text-gray-700 text-sm font-medium mb-2">Phone Number</label>
                        <input
                            type="tel"
                            id="emergencyContactPhone"
                            name="emergencyContactPhone"
                            placeholder="e.g., +1234567890"
                            className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={emergencyContactPhone}
                            onChange={(e) => setEmergencyContactPhone(e.target.value)}
                        />
                    </div>
                </div>

                {/* Date of Registration/Hire Field (New) */}
                <div className="mb-5 relative">
                    <label htmlFor="dateOfRegistration" className="block text-gray-700 text-sm font-medium mb-2">Date of Registration / Hire</label>
                    <div className="relative">
                        <CalendarCheck className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="date"
                            id="dateOfRegistration"
                            name="dateOfRegistration"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={dateOfRegistration}
                            onChange={(e) => setDateOfRegistration(e.target.value)}
                        />
                    </div>
                </div>

                {/* Profile Picture Upload (Placeholder) */}
                <div className="mb-6 relative">
                    <label htmlFor="profilePicture" className="block text-gray-700 text-sm font-medium mb-2">Profile Picture (Optional)</label>
                    <div className="relative flex items-center border border-gray-300 rounded-md focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition duration-200 ease-in-out">
                        <Image className="absolute left-3 text-gray-400" size={20} />
                        <input
                            type="file"
                            id="profilePicture"
                            name="profilePicture"
                            accept="image/*"
                            className="w-full pl-10 pr-4 py-2 opacity-0 absolute inset-0 cursor-pointer"
                            onChange={(e) => setProfilePicture(e.target.files[0])}
                        />
                        <span className="flex-1 pl-10 py-2 text-gray-500 truncate">
                            {profilePicture ? profilePicture.name : 'Choose file...'}
                        </span>
                        <span className="bg-blue-100 text-blue-700 text-sm py-2 px-4 rounded-r-md border-l border-blue-200">Browse</span>
                    </div>
                    {profilePicture && (
                        <p className="text-xs text-gray-500 mt-1">Selected: {profilePicture.name}</p>
                    )}
                </div>

                {/* Security Question Section */}
                <div className="mb-6 p-4 border border-gray-200 rounded-md bg-gray-50">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center"><HelpCircle className="mr-2" size={20} /> Security Question</h3>

                    <div className="mb-4 relative">
                        <label htmlFor="securityQuestion" className="block text-gray-700 text-sm font-medium mb-2">Select a Security Question</label>
                        <div className="relative">
                            <select
                                id="securityQuestion"
                                name="securityQuestion"
                                className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out appearance-none"
                                value={securityQuestion}
                                onChange={(e) => setSecurityQuestion(e.target.value)}
                            >
                                <option value="">Choose a question</option>
                                <option value="What is your mother's maiden name?">What is your mother's maiden name?</option>
                                <option value="What was the name of your first pet?">What was the name of your first pet?</option>
                                <option value="What is your favorite book?">What is your favorite book?</option>
                                <option value="In what city were you born?">In what city were you born?</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <label htmlFor="securityAnswer" className="block text-gray-700 text-sm font-medium mb-2">Your Answer</label>
                        <input
                            type="text"
                            id="securityAnswer"
                            name="securityAnswer"
                            placeholder="Your answer"
                            className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={securityAnswer}
                            onChange={(e) => setSecurityAnswer(e.target.value)}
                        />
                    </div>
                </div>


                {/* Message display */}
                {message && (
                    <div className={`mb-4 p-3 rounded-md text-center ${message.includes('Error') || message.includes('Failed') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {message}
                    </div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 ease-in-out font-semibold text-lg shadow-md flex items-center justify-center"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    ) : (
                        'Register Account'
                    )}
                </button>
            </form>

            <div className="mt-6 text-center text-gray-500 text-sm">
                Already have an account? <a href="#" className="text-blue-600 hover:underline">Log in here</a>.
            </div>
        </div>
    );
};

export default RegisterClient;
