export const validateEmail = (email) => {
  if (!email.trim()) {
    return "Email is required";
  }

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(email)) {
    return "Enter a valid email";
  }

  return "";
};

export const validatePassword = (password) => {
  if (!password.trim()) {
    return "Password is required";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters";
  }

  return "";
};
export function validateName(name) {
  if (!name.trim()) {
    return "Full Name is required";
  }

  if (name.trim().length < 3) {
    return "Name must be at least 3 characters";
  }

  return "";
}

export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) {
    return "Confirm Password is required";
  }

  if (password !== confirmPassword) {
    return "Passwords do not match";
  }

  return "";
}

export function validateTerms(accepted) {
  if (!accepted) {
    return "Please accept Terms & Conditions";
  }

  return "";
}