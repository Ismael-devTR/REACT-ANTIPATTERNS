import { useState } from "react";
import "./App.css";

function App() {
  // One useState per field
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [country, setCountry] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("");
  const [occupation, setOccupation] = useState("");
  const [company, setCompany] = useState("");

  // One useState per validation error
  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [zipCodeError, setZipCodeError] = useState("");

  // Separate useState for each UI concern
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formTouched, setFormTouched] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  const validate = () => {
    let isValid = true;

    if (!firstName.trim()) {
      setFirstNameError("First name is required");
      isValid = false;
    } else {
      setFirstNameError("");
    }

    if (!lastName.trim()) {
      setLastNameError("Last name is required");
      isValid = false;
    } else {
      setLastNameError("");
    }

    if (!email.trim()) {
      setEmailError("Email is required");
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Email is invalid");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (!password) {
      setPasswordError("Password is required");
      isValid = false;
    } else if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      isValid = false;
    } else {
      setPasswordError("");
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match");
      isValid = false;
    } else {
      setConfirmPasswordError("");
    }

    if (phone && !/^\d{10}$/.test(phone.replace(/\D/g, ""))) {
      setPhoneError("Phone must be 10 digits");
      isValid = false;
    } else {
      setPhoneError("");
    }

    if (zipCode && !/^\d{5}$/.test(zipCode)) {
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

      console.log("Submitted:", {
        firstName,
        lastName,
        email,
        password,
        phone,
        address,
        city,
        state,
        zipCode,
        country,
        birthDate,
        gender,
        occupation,
        company,
      });

      setSubmitSuccess(true);

      // Resetting every field individually
      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setPhone("");
      setAddress("");
      setCity("");
      setState("");
      setZipCode("");
      setCountry("");
      setBirthDate("");
      setGender("");
      setOccupation("");
      setCompany("");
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
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  setFormTouched(true);
                }}
              />
              {formTouched && firstNameError && (
                <span className="error-msg">{firstNameError}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="lastName">Last Name *</label>
              <input
                id="lastName"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                  setFormTouched(true);
                }}
              />
              {formTouched && lastNameError && (
                <span className="error-msg">{lastNameError}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="birthDate">Birth Date</label>
              <input
                id="birthDate"
                type="date"
                value={birthDate}
                onChange={(e) => {
                  setBirthDate(e.target.value);
                  setFormTouched(true);
                }}
              />
            </div>

            <div className="field">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                value={gender}
                onChange={(e) => {
                  setGender(e.target.value);
                  setFormTouched(true);
                }}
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
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setFormTouched(true);
                }}
              />
              {formTouched && emailError && (
                <span className="error-msg">{emailError}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setFormTouched(true);
                }}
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
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setFormTouched(true);
                  }}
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
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setFormTouched(true);
                  }}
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
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setFormTouched(true);
                }}
              />
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    setFormTouched(true);
                  }}
                />
              </div>

              <div className="field">
                <label htmlFor="state">State</label>
                <input
                  id="state"
                  value={state}
                  onChange={(e) => {
                    setState(e.target.value);
                    setFormTouched(true);
                  }}
                />
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="zipCode">Zip Code</label>
                <input
                  id="zipCode"
                  value={zipCode}
                  onChange={(e) => {
                    setZipCode(e.target.value);
                    setFormTouched(true);
                  }}
                />
                {formTouched && zipCodeError && (
                  <span className="error-msg">{zipCodeError}</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="country">Country</label>
                <select
                  id="country"
                  value={country}
                  onChange={(e) => {
                    setCountry(e.target.value);
                    setFormTouched(true);
                  }}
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
                value={occupation}
                onChange={(e) => {
                  setOccupation(e.target.value);
                  setFormTouched(true);
                }}
              />
            </div>

            <div className="field">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                value={company}
                onChange={(e) => {
                  setCompany(e.target.value);
                  setFormTouched(true);
                }}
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
