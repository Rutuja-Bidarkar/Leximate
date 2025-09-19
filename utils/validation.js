// Simple validation utilities for the app

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  // Minimum 6 characters for simplicity
  return password && password.length >= 6;
};

export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

export const validateAge = (age) => {
  const ageNum = parseInt(age);
  return ageNum && ageNum >= 5 && ageNum <= 100;
};

export const validateClass = (classGrade) => {
  return classGrade && classGrade.trim().length >= 1;
};

// Simple password hashing (for demo purposes)
// In production, use a proper hashing library like bcrypt
export const hashPassword = (password) => {
  // This is a simple hash for demo purposes only
  // In production, use a proper hashing algorithm
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return hash.toString();
};

// Form validation for registration
export const validateRegistrationForm = (formData) => {
  const errors = {};
  
  if (!validateName(formData.name)) {
    errors.name = 'Name must be at least 2 characters long';
  }
  
  if (!validateAge(formData.age)) {
    errors.age = 'Please enter a valid age (5-100)';
  }
  
  if (!validateClass(formData.classGrade)) {
    errors.classGrade = 'Please enter your class/grade';
  }
  
  if (!validatePassword(formData.password)) {
    errors.password = 'Password must be at least 6 characters long';
  }
  
  if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Form validation for login
export const validateLoginForm = (formData) => {
  const errors = {};
  
  if (!validateName(formData.name)) {
    errors.name = 'Please enter your name';
  }
  
  if (!formData.password) {
    errors.password = 'Please enter your password';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
