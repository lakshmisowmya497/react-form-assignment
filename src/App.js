import { useState } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import "./App.css";

function FormPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    phone: "",
    countryCode: "",
    country: "",
    city: "",
    pan: "",
    aadhaar: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    const newErrors = {};
    Object.keys(form).forEach((key) => {
      if (!form[key]) newErrors[key] = "Required";
    });
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);

    if (Object.keys(err).length === 0) {
      navigate("/success", { state: form });
    }
  };

  return (
    <div className="container">
      <h2>React Form Assignment</h2>

      <form onSubmit={handleSubmit}>
        {Object.keys(form).map((key) => (
          <div className="input-group" key={key}>
            <label>{key.toUpperCase()}</label>

            <input
              type={
                key === "password" ? (showPassword ? "text" : "password") : "text"
              }
              name={key}
              value={form[key]}
              onChange={handleChange}
              className={errors[key] ? "error-input" : ""}
            />

            {key === "password" && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="toggle-btn"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            )}

            {errors[key] && <p className="error-text">{errors[key]}</p>}
          </div>
        ))}

        <button
          className="submit-btn"
          disabled={Object.values(form).some((v) => v === "")}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

function SuccessPage() {
  const location = useLocation();
  const data = location.state;

  return (
    <div className="container">
      <h2>Submitted Details</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<FormPage />} />
      <Route path="/success" element={<SuccessPage />} />
    </Routes>
  );
}
