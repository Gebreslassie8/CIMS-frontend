const ResetPasswordValidationSchema = (values = {}) => {
  const errors = {};

  const password = values.password || "";
  const confirmPass = values.confirmPass || "";

  if (!password) {
    errors.password = "Password is required";
  } else if (password.length < 8) {
    errors.password = "Password must be 8 or more characters";
  } else if (!/(?=.*[a-z])(?=.*[A-Z])/.test(password)) {
    errors.password =
      "Password should contain at least one uppercase and lowercase character";
  } else if (!/\d/.test(password)) {
    errors.password = "Password should contain at least one number";
  } else if (
    !/[`!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~]/.test(password)
  ) {
    errors.password =
      "Password should contain at least one special character";
  }

  if (!confirmPass) {
    errors.confirmPass = "Please confirm your password";
  } else if (password !== confirmPass) {
    errors.confirmPass = "Passwords do not match";
  }

  return errors;
};

export default ResetPasswordValidationSchema;
