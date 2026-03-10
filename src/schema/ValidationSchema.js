import * as yup from "yup";

const validEmail = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
const phoneRegex = /^[0-9]{7,15}$/; // basic phone validation
const dateRegex = /^\d{4}-\d{2}-\d{2}$/; // YYYY-MM-DD

const ValidationSchema = yup.object().shape({
  fullName: yup
    .string()
    .min(2, "Full name must be at least 2 characters long")
    .max(50, "Full name must be less than 50 characters")
    .required("Full name is required"),
  
  email: yup
    .string()
    .matches(validEmail, "Invalid Email")
    .required("Email is required"),
  
  password: yup
    .string()
    .min(8, "Password must be 8 or more characters")
    .matches(/(?=.*[a-z])(?=.*[A-Z])/, "Password must contain at least one uppercase and lowercase letter")
    .matches(/\d/, "Password must contain at least one number")
    .matches(/[`!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~]/, "Password must contain at least one special character")
    .required("Password is required"),
  
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required"),
  
  role: yup.string().required("Role is required"),
  idNumber: yup.string().required("ID Number is required"),
  courtAffiliation: yup.string().required("Court affiliation is required"),
  
  contactNumber: yup.string().matches(phoneRegex, "Invalid contact number").required("Contact number is required"),
  dateOfBirth: yup.string().matches(dateRegex, "Date of Birth must be YYYY-MM-DD").required("Date of Birth is required"),
  gender: yup.string().oneOf(["Male", "Female", "Other"], "Select a valid gender").required("Gender is required"),
  
  streetAddress: yup.string().required("Street Address is required"),
  city: yup.string().required("City is required"),
  stateProvince: yup.string().required("State/Province is required"),
  postalCode: yup.string().required("Postal Code is required"),
  country: yup.string().required("Country is required"),
  
  nationality: yup.string().required("Nationality is required"),
  maritalStatus: yup.string().oneOf(["Single", "Married"], "Select a valid marital status").required("Marital status is required"),
  
  emergencyContactName: yup.string().required("Emergency contact name is required"),
  emergencyContactRelationship: yup.string().required("Emergency contact relationship is required"),
  emergencyContactPhone: yup.string().matches(phoneRegex, "Invalid emergency contact number").required("Emergency contact phone is required"),
  professionalLicenseNumber: yup.string().required("Professional license number is required"),
  dateOfRegistration: yup.string().matches(dateRegex, "Date of Registration must be YYYY-MM-DD").required("Date of registration is required"),
  profilePicture: yup.mixed().nullable(),
});

export default ValidationSchema;
