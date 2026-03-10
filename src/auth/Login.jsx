import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import Swal from "sweetalert2";
import Colors from "../stayles/Colors";
import ReusableForm from "../forms/ReusableForm";
import Button from "../forms/ReusableButton";
import LoginValidationSchema from "../schema/LoginValidationSchema";

// CONFIG
const MAX_NORMAL_ATTEMPTS = 6;      // Warning until 6 attempts
const MAX_LOCK_ATTEMPTS = 10;       // At 10 attempts → lock
const MAX_BLOCK_ATTEMPTS = 15;      // At 15 attempts → block
const LOCK_TIME_MS = 60 * 1000;     // Lock 1 minute

const mockPassword = "123456";      // Fake password

const KEY = "loginAttemptRecord";

// Load attempt record
const loadRecord = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {
      attempts: 0,
      lockUntil: 0,
      blocked: false,
    };
  } catch {
    return { attempts: 0, lockUntil: 0, blocked: false };
  }
};

// Save
const saveRecord = (rec) =>
  localStorage.setItem(KEY, JSON.stringify(rec));

// Reset
const resetRecord = () => localStorage.removeItem(KEY);

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const fields = [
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
      icon: showPassword ? <Eye /> : <EyeOff />,
      onIconClick: () => setShowPassword(!showPassword),
    },
  ];

  const initialValues = { email: "", password: "" };

  const showCountdownPopup = (durationMs) => {
    let timeLeft = Math.ceil(durationMs / 1000);

    Swal.fire({
      icon: "warning",
      title: "Account Locked",
      html: `<b>${timeLeft}</b> seconds remaining...`,
      allowEscapeKey: false,
      allowOutsideClick: false,
      didOpen: () => {
        const timer = setInterval(() => {
          timeLeft--;
          Swal.update({
            html: `<b>${timeLeft}</b> seconds remaining...`,
          });

          if (timeLeft <= 0) {
            clearInterval(timer);
            Swal.close();
          }
        }, 1000);
      },
    });
  };

  const handleSubmit = (values, { resetForm }) => {
    const record = loadRecord();
    const now = Date.now();

    // BLOCKED ACCOUNT
    if (record.blocked) {
      Swal.fire({
        icon: "error",
        title: "Account Blocked",
        text: "You have exceeded the maximum number of attempts. Contact administrator.",
      });
      return;
    }

    // ACTIVE LOCK
    if (record.lockUntil > now) {
      const remainingMs = record.lockUntil - now;
      showCountdownPopup(remainingMs);
      return;
    }

    // PASSWORD CHECK
    if (values.password !== mockPassword) {
      record.attempts++;

      // Warning popup (first 6 attempts)
      if (record.attempts <= MAX_NORMAL_ATTEMPTS) {
        Swal.fire({
          icon: "warning",
          title: "Incorrect Password",
          text: `Attempt ${record.attempts} of ${MAX_BLOCK_ATTEMPTS}`,
        });
      }

      // Lock popup (10 attempts)
      if (record.attempts === MAX_LOCK_ATTEMPTS) {
        record.lockUntil = now + LOCK_TIME_MS;
        Swal.fire({
          icon: "error",
          title: "Too Many Attempts",
          text: "You are locked for 1 minute.",
        });
      }

      // BLOCK account (15 attempts)
      if (record.attempts >= MAX_BLOCK_ATTEMPTS) {
        record.blocked = true;
        Swal.fire({
          icon: "error",
          title: "Account Blocked",
          text: "You have exceeded all allowed attempts.",
        });
      }

      saveRecord(record);
      return;
    }

    // SUCCESS LOGIN
    resetRecord();
    resetForm();

    Swal.fire({
      icon: "success",
      title: "Login Successful",
      showConfirmButton: false,
      timer: 1500,
    });
  };

  return (
    <div
      className="w-full h-screen flex justify-center items-center px-4"
      style={{
        background: "linear-gradient(135deg, #3db2ff, #7b00ff, #ff00aa)",
      }}
    >
      {/* CARD */}
      <div className="w-[850px] h-[600px] bg-white rounded-3xl shadow-2xl flex overflow-hidden">
        
        {/* LEFT SIDE */}
        <div
          className="w-[420px] h-full"
          style={{
            backgroundImage: "url('/login-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundColor: Colors.deepTeal,
          }}
        ></div>

        {/* RIGHT SIDE */}
        <div className="w-[430px] flex flex-col justify-center items-center px-12">
          <h2 className="text-4xl font-bold mb-8" style={{ color: Colors.deepTeal }}>
            Login
          </h2>

          {/* FORM */}
          <ReusableForm
            id="loginForm"
            fields={fields}
            initialValues={initialValues}
            validationSchema={LoginValidationSchema}
            onSubmit={handleSubmit}
          />

          {/* Forgot password */}
          <div className="w-full flex justify-end mt-3">
            <Link to="/forgotpassword" className="text-sm" style={{ color: Colors.deepTeal }}>
              Forgot Password?
            </Link>
          </div>

          <Button type="submit" label="Login" className="w-full mt-4" formId="loginForm" />

          {/* Signup */}
          <p className="text-sm text-center mt-6 text-gray-600">
            Don’t have an account?{" "}
            <Link to="/signup" className="font-semibold" style={{ color: Colors.deepTeal }}>
              Signup
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
