import React, { useState } from "react";
import "./App.css";

interface User {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  birthDate: Date;
  gender: string;
  occupation: string;
  company: string;
}

const INITIAL_USER_STATE: User = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
  country: "",
  birthDate: new Date(),
  gender: "",
  occupation: "",
  company: "",
};

function App() {
  const [user, setUser] = useState<User>(INITIAL_USER_STATE);

  // ANTI-PATTERN: separate useState for each validation error
  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [zipCodeError, setZipCodeError] = useState("");

  // ANTI-PATTERN: separate useState for UI state that could be derived or grouped
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formTouched, setFormTouched] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  const handleChange = (
    e: React.ChangeEvent<{ name: string; value: string }>
  ) => {
    setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setFormTouched(true);
  };

  const validate = () => {
    let isValid = true;

    if (!user.firstName.trim()) {
      setFirstNameError("First name is required");
      isValid = false;
    } else {
      setFirstNameError("");
    }

    if (!user.lastName.trim()) {
      setLastNameError("Last name is required");
      isValid = false;
    } else {
      setLastNameError("");
    }

    if (!user.email.trim()) {
      setEmailError("Email is required");
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(user.email)) {
      setEmailError("Email is invalid");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (!user.password) {
      setPasswordError("Password is required");
      isValid = false;
    } else if (user.password.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      isValid = false;
    } else {
      setPasswordError("");
    }

    if (user.password !== user.confirmPassword) {
      setConfirmPasswordError("Passwords do not match");
      isValid = false;
    } else {
      setConfirmPasswordError("");
    }

    if (user.phone && !/^\d{10}$/.test(user.phone.replace(/\D/g, ""))) {
      setPhoneError("Phone must be 10 digits");
      isValid = false;
    } else {
      setPhoneError("");
    }

    if (user.zipCode && !/^\d{5}$/.test(user.zipCode)) {
      setZipCodeError("Zip code must be 5 digits");
      isValid = false;
    } else {
      setZipCodeError("");
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormTouched(true);

    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError("");
    setSubmitSuccess(false);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Submitted:", { ...user });

      setSubmitSuccess(true);

      setUser(INITIAL_USER_STATE);
      setFirstNameError("");
      setLastNameError("");
      setEmailError("");
      setPasswordError("");
      setConfirmPasswordError("");
      setPhoneError("");
      setZipCodeError("");
      setFormTouched(false);
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const sections = [
    "Personal Info",
    "Contact Details",
    "Address",
    "Professional",
  ];

  return (
    <div className="app">
      <h1>User Registration</h1>
      <p className="subtitle">Please fill out all the fields below</p>

      {submitSuccess && (
        <div className="alert success">Registration successful!</div>
      )}
      {submitError && <div className="alert error">{submitError}</div>}

      <div className="section-tabs">
        {sections.map((section, i) => (
          <button
            key={section}
            className={`tab ${activeSection === i ? "active" : ""}`}
            onClick={() => setActiveSection(i)}
            type="button"
          >
            {section}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        {activeSection === 0 && (
          <fieldset>
            <legend>Personal Information</legend>

            <div className="field">
              <label htmlFor="firstName">First Name *</label>
              <input
                id="firstName"
                name="firstName"
                value={user.firstName}
                onChange={handleChange}
              />
              {formTouched && firstNameError && (
                <span className="error-msg">{firstNameError}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="lastName">Last Name *</label>
              <input
                id="lastName"
                name="lastName"
                value={user.lastName}
                onChange={handleChange}
              />
              {formTouched && lastNameError && (
                <span className="error-msg">{lastNameError}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="birthDate">Birth Date</label>
              <input
                id="birthDate"
                name="birthDate"
                type="date"
                value={user.birthDate.toISOString().split("T")[0]}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                name="gender"
                value={user.gender}
                onChange={handleChange}
              >
                <option value="">Select...</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer-not">Prefer not to say</option>
              </select>
            </div>
          </fieldset>
        )}

        {activeSection === 1 && (
          <fieldset>
            <legend>Contact Details</legend>

            <div className="field">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                name="email"
                type="email"
                value={user.email}
                onChange={handleChange}
              />
              {formTouched && emailError && (
                <span className="error-msg">{emailError}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={user.phone}
                onChange={handleChange}
              />
              {formTouched && phoneError && (
                <span className="error-msg">{phoneError}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="password">Password *</label>
              <div className="password-wrapper">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={user.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="toggle-pw"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {formTouched && passwordError && (
                <span className="error-msg">{passwordError}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="confirmPassword">Confirm Password *</label>
              <div className="password-wrapper">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={user.confirmPassword}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="toggle-pw"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
              {formTouched && confirmPasswordError && (
                <span className="error-msg">{confirmPasswordError}</span>
              )}
            </div>
          </fieldset>
        )}

        {activeSection === 2 && (
          <fieldset>
            <legend>Address</legend>

            <div className="field">
              <label htmlFor="address">Street Address</label>
              <input
                id="address"
                name="address"
                value={user.address}
                onChange={handleChange}
              />
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  name="city"
                  value={user.city}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="state">State</label>
                <input
                  id="state"
                  name="state"
                  value={user.state}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="zipCode">Zip Code</label>
                <input
                  id="zipCode"
                  name="zipCode"
                  value={user.zipCode}
                  onChange={handleChange}
                />
                {formTouched && zipCodeError && (
                  <span className="error-msg">{zipCodeError}</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="country">Country</label>
                <select
                  id="country"
                  name="country"
                  value={user.country}
                  onChange={handleChange}
                >
                  <option value="">Select...</option>
                  <option value="us">United States</option>
                  <option value="ca">Canada</option>
                  <option value="mx">Mexico</option>
                  <option value="uk">United Kingdom</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </fieldset>
        )}

        {activeSection === 3 && (
          <fieldset>
            <legend>Professional</legend>

            <div className="field">
              <label htmlFor="occupation">Occupation</label>
              <input
                id="occupation"
                name="occupation"
                value={user.occupation}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                value={user.company}
                onChange={handleChange}
              />
            </div>
          </fieldset>
        )}

        <div className="form-actions">
          {activeSection > 0 && (
            <button
              type="button"
              onClick={() => setActiveSection(activeSection - 1)}
            >
              Previous
            </button>
          )}
          {activeSection < sections.length - 1 && (
            <button
              type="button"
              onClick={() => setActiveSection(activeSection + 1)}
            >
              Next
            </button>
          )}
          {activeSection === sections.length - 1 && (
            <button
              type="submit"
              disabled={isSubmitting}
              className="submit-btn"
            >
              {isSubmitting ? "Submitting..." : "Register"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default App;
