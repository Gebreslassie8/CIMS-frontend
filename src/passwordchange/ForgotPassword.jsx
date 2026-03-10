import { useState } from "react";
import { FiMail } from "react-icons/fi";
import { Link } from "react-router-dom";
import Colors from "../stayles/Colors";
import ReusableForm from "../forms/ReusableForm";
import Button from "../forms/ReusableButton";
import ForgotPasswordValidationSchema from "../schema/ForgotPasswordValidationSchema";

const ForgotPassword = ({ onOtpSent }) => {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fields = [
    {
      name: "email",
      type: "email",
      label: "Email",
      placeholder: "Enter your email",
      icon: <FiMail size={20} />,
    },
  ];

  const initialValues = {
    email: "",
  };

  const handleSubmit = async (values, { resetForm }) => {
    setMessage("");
    setError("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: values.email }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("OTP sent to your email.");
        setError("");
        if (onOtpSent) onOtpSent(values.email);
        resetForm();
      } else {
        setError(data.message || "Something went wrong.");
        setMessage("");
      }
    } catch (err) {
      setError("Network error. Please try again.");
      setMessage("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="w-full h-screen flex justify-center items-center px-4"
      style={{
        background: "linear-gradient(135deg, #3db2ff, #7b00ff, #ff00aa)",
      }}
    >
      <div className="w-full max-w-[840px] h-[400px] flex bg-white rounded-xl overflow-hidden shadow-lg">
        {/* Left Section */}
        <div
          className="w-[400px] rounded-tl-xl rounded-bl-xl"
          style={{ backgroundColor: Colors.deepTeal }}
        ></div>

        {/* Right Section - Form */}
        <div className="w-[400px] flex flex-col justify-center items-center px-10">
          <h2
            className="text-3xl font-bold font-['Outfit'] mb-8"
            style={{ color: Colors.deepTeal }}
          >
            Forgot Password
          </h2>

          <ReusableForm
            fields={fields}
            initialValues={initialValues}
            validate={ForgotPasswordValidationSchema}
            onSubmit={handleSubmit}
            id="forgotPasswordForm"
          />

          <Button
            type="submit"
            label={loading ? "Sending..." : "Send"}
            className="w-full mt-6"
            formId="forgotPasswordForm"
            disabled={loading}
          />

          {message && (
            <p className="text-sm text-green-600 mt-4 text-center">{message}</p>
          )}
          {error && (
            <p className="text-sm text-red-600 mt-4 text-center">{error}</p>
          )}

          <p className="text-sm text-center mt-4" style={{ color: Colors.smokyGray }}>
            Remembered your password?{" "}
            <Link to="/login" className="cursor-pointer" style={{ color: Colors.deepTeal }}>
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
