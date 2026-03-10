import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import Colors from "../stayles/Colors";
import ReusableForm from "../forms/ReusableForm";
import Button from "../forms/ReusableButton";
import ValidationSchema from "../schema/ValidationSchema";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);

  const fields = [
    {
      name: "username",
      type: "text",
      label: "Username",
      placeholder: "Enter Your Name",
    },
    {
      name: "email",
      type: "email",
      label: "Email",
      placeholder: "Enter Your Email",
    },
    {
      name: "password",
      type: showPassword ? "text" : "password",
      label: "Password",
      placeholder: "Enter Your Password",
      icon: showPassword ? <Eye size={20} /> : <EyeOff size={20} />,
      onIconClick: () => setShowPassword(!showPassword),
    },
  ];

  const initialValues = {
    username: "",
    email: "",
    password: "",
  };

  const handleSubmit = (values, { resetForm }) => {
    console.log(values);
    resetForm();
  };

  return (
    <div
      className="w-full h-screen flex justify-center items-center px-4"
      style={{
        background: "linear-gradient(135deg, #3db2ff, #7b00ff, #ff00aa)",
      }}
    >
      {/* CARD CONTAINER */}
      <div className="w-[850px] h-[600px] bg-white rounded-3xl shadow-2xl flex overflow-hidden">

        {/* LEFT COLOR / IMAGE PANEL */}
        <div
          className="w-[420px] h-full"
          style={{
            backgroundImage: "url('/signup-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundColor: Colors.deepTeal,
          }}
        ></div>

        {/* RIGHT FORM PANEL */}
        <div className="w-[430px] flex flex-col justify-center items-center px-12">
          <h2
            className="text-4xl font-bold mb-8"
            style={{ color: Colors.deepTeal }}
          >
            Sign Up
          </h2>

          {/* REUSABLE FORM */}
          <ReusableForm
            fields={fields}
            initialValues={initialValues}
            validationSchema={ValidationSchema}
            onSubmit={handleSubmit}
            id="signupForm"
          />

          {/* SUBMIT BUTTON */}
          <Button
            type="submit"
            label="Signup"
            className="w-full mt-6"
            formId="signupForm"
          />

          {/* FOOTER */}
          <p className="text-sm text-center mt-4 text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold"
              style={{ color: Colors.deepTeal }}
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
