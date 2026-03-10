import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import Colors from "../stayles/Colors";
import ReusableForm from "../forms/ReusableForm";
import Button from "../forms/ReusableButton";
import ResetPasswordValidationSchema from "../schema/ResetPasswordValidationSchema";

const ResetPassword = ({ email }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fields = [
    {
      name: "password",
      type: showPassword ? "text" : "password",
      label: "New Password",
      placeholder: "Enter new password",
      icon: showPassword ? <Eye size={20} /> : <EyeOff size={20} />,
      onIconClick: () => setShowPassword((prev) => !prev),
    },
    {
      name: "confirmPass",
      type: showConfirm ? "text" : "password",
      label: "Confirm Password",
      placeholder: "Confirm new password",
      icon: showConfirm ? <Eye size={20} /> : <EyeOff size={20} />,
      onIconClick: () => setShowConfirm((prev) => !prev),
    },
  ];

  const initialValues = {
    password: "",
    confirmPass: "",
  };

  const handleSubmit = async (values, { resetForm }) => {
    setMessage("");
    setError("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: values.password }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("Password has been reset successfully.");
        setError("");
        resetForm();
      } else {
        setError(data.message || "Failed to reset password.");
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
            Reset Password
          </h2>

          <ReusableForm
            fields={fields}
            initialValues={initialValues}
            validate={ResetPasswordValidationSchema}
            onSubmit={handleSubmit}
            id="resetPasswordForm"
          />

          <Button
            type="submit"
            label={loading ? "Resetting..." : "Reset Password"}
            className="w-full mt-6"
            formId="resetPasswordForm"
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

export default ResetPassword;
