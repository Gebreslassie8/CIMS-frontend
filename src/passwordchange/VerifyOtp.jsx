import { useState } from "react";
import { FiKey } from "react-icons/fi";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import Colors from "../stayles/Colors";
import ReusableForm from "../forms/ReusableForm";
import Button from "../forms/ReusableButton";

// OTP validation schema
const VerifyOtpValidationSchema = Yup.object().shape({
  otp: Yup.string()
    .required("OTP is required")
    .matches(/^\d{6}$/, "OTP must be a 6-digit number"),
});

const VerifyOtp = ({ email, onOtpVerified }) => {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const fields = [
    {
      name: "otp",
      type: "text",
      label: "OTP",
      placeholder: "Enter the 6-digit OTP",
      maxLength: 6,
      icon: <FiKey size={20} />,
      onInput: (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, "").slice(0, 6);
      },
    },
  ];

  const initialValues = { otp: "" };

  const handleSubmit = async (values, { resetForm }) => {
    setMessage("");
    setError("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: values.otp }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("OTP verified! Proceed to reset password.");
        setError("");
        setOtpVerified(true);
        if (onOtpVerified) onOtpVerified();
        resetForm();
      } else {
        setError(data.message || "Invalid OTP.");
        setMessage("");
        setOtpVerified(false);
      }
    } catch (err) {
      setError("Network error. Please try again.");
      setMessage("");
      setOtpVerified(false);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setMessage("");
    setError("");
    setResending(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("OTP resent to your email.");
      } else {
        setError(data.message || "Failed to resend OTP.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setResending(false);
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
            Verify OTP
          </h2>

          <ReusableForm
            fields={fields}
            initialValues={initialValues}
            validationSchema={VerifyOtpValidationSchema}
            onSubmit={handleSubmit}
            id="verifyOtpForm"
          />

          <Button
            type="submit"
            label={loading ? "Verifying..." : "Verify OTP"}
            className="w-full mt-6"
            formId="verifyOtpForm"
            disabled={loading}
          />

          {message && (
            <p className="text-sm text-green-600 mt-4 text-center">{message}</p>
          )}
          {error && (
            <p className="text-sm text-red-600 mt-4 text-center">{error}</p>
          )}

          {otpVerified && (
            <Link
              to="/resetpassword"
              className="text-blue-600 underline mt-4 block text-center"
              style={{ color: Colors.deepTeal }}
            >
              Go to Reset Password
            </Link>
          )}

          <p className="text-sm text-center mt-4" style={{ color: Colors.smokyGray }}>
            Didn't receive the OTP?{" "}
            <span
              className={`cursor-pointer ${resending ? "opacity-50 pointer-events-none" : ""}`}
              style={{ color: Colors.deepTeal }}
              onClick={resending ? undefined : handleResendOtp}
              aria-disabled={resending}
            >
              {resending ? "Resending..." : "Resend"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;
