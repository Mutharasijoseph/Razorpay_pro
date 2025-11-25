import React, { useState, useCallback } from "react";
import Popup from "./Payment";
import { ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";


function Form() {
 
  const [formData, setFormData] = useState({
    category: "",
    name: "",
    mobile: "",
    email: "",
    collegeName: "",
    dob: "",
    passoutYear: "",
    workingStatus: "",
    location: "",
    department: "",
  });
  const [errors, setErrors] = useState({});
  const [isPopupVisible, setPopupVisible] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.name || formData.name.length < 3)
      newErrors.name = "Name must be at least 3 characters long";
    if (!formData.mobile || !/^[0-9]{10}$/.test(formData.mobile))
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email";
    if (!formData.collegeName || formData.collegeName.length < 2)
      newErrors.collegeName = "College Name must be at least 2 characters long";
    if (!formData.dob) newErrors.dob = "Date of Birth is required";
    else {
      const age =
        new Date().getFullYear() - new Date(formData.dob).getFullYear();
      if (age < 18 || age > 60) newErrors.dob = "Age must be between 18 and 60";
    }
    if (!formData.passoutYear)
      newErrors.passoutYear = "Passout Year is required";
    if (!formData.workingStatus)
      newErrors.workingStatus = "Working status is required";
    if (!formData.location || formData.location.length < 3)
      newErrors.location = "Location must be at least 3 characters long";
    if (!formData.department || formData.department.length < 2)
      newErrors.department = "Department must be at least 2 characters long";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log(formData);
      setPopupVisible(true);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleClosePopup = () => {
    setPopupVisible(false);
  };

  return (
    <>
      <div className="row justify-content-center w-100">
        <div className="col-md-10">
          <div className="card shadow-lg">
            <div className="card-header bg-primary text-white text-center">
              <img
                src="./logo.png"
                alt="Logo"
                style={{
                  width: "200px",
                  height: "auto",
                  marginBottom: "15px",
                }}
              />
              <h3>User Registration Form</h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                {/* Row 1 */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Category</label>
                    <select
                      className="form-select"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      <option value="">Select Category</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Data Science">Data Science</option>
                      <option value="AI/ML">AI/ML</option>
                      <option value="Cybersecurity">Cybersecurity</option>
                    </select>
                    {errors.category && (
                      <small className="text-danger">{errors.category}</small>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && (
                      <small className="text-danger">{errors.name}</small>
                    )}
                  </div>
                </div>

                {/* Row 2 */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Mobile Number</label>
                    <input
                      type="number"
                      className="form-control"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                    />
                    {errors.mobile && (
                      <small className="text-danger">{errors.mobile}</small>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <small className="text-danger">{errors.email}</small>
                    )}
                  </div>
                </div>

                {/* Row 3 */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Department</label>
                    <input
                      type="text"
                      className="form-control"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                    />
                    {errors.department && (
                      <small className="text-danger">{errors.department}</small>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">College Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="collegeName"
                      value={formData.collegeName}
                      onChange={handleChange}
                    />
                    {errors.collegeName && (
                      <small className="text-danger">
                        {errors.collegeName}
                      </small>
                    )}
                  </div>
                </div>

                {/* Row 4 */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Date of Birth</label>
                    <input
                      type="date"
                      className="form-control"
                      name="dob"
                      value={formData.dob}
                      onChange={handleChange}
                    />
                    {errors.dob && (
                      <small className="text-danger">{errors.dob}</small>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Passout Year</label>
                    <select
                      className="form-select"
                      name="passoutYear"
                      value={formData.passoutYear}
                      onChange={handleChange}
                    >
                      <option value="">Select Year</option>
                      {[...Array(new Date().getFullYear() - 2010 + 1)].map(
                        (_, i) => {
                          const year = 2010 + i;
                          return (
                            <option key={year} value={year}>
                              {year}
                            </option>
                          );
                        }
                      )}
                    </select>
                    {errors.passoutYear && (
                      <small className="text-danger">
                        {errors.passoutYear}
                      </small>
                    )}
                  </div>
                </div>

                {/* Row 5 */}
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Working Status</label>
                    <div>
                      <input
                        type="radio"
                        name="workingStatus"
                        value="Yes"
                        onChange={handleChange}
                      />{" "}
                      Yes
                      <input
                        type="radio"
                        name="workingStatus"
                        value="No"
                        onChange={handleChange}
                        className="ms-3"
                      />{" "}
                      No
                    </div>
                    {errors.workingStatus && (
                      <small className="text-danger">
                        {errors.workingStatus}
                      </small>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      className="form-control"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                    />
                    {errors.location && (
                      <small className="text-danger">{errors.location}</small>
                    )}
                  </div>
                </div>
                <div className=" text-white p-3 d-flex justify-content-end">
                  <button
                    type="submit"
                    style={{
                      width: "100px",
                      backgroundColor: "#007bff",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      padding: "10px",
                      cursor: "pointer",
                      transition: "background-color 0.3s",
                    }}
                    onMouseOver={(e) =>
                      (e.target.style.backgroundColor = "#0056b3")
                    }
                    onMouseOut={(e) =>
                      (e.target.style.backgroundColor = "#007bff")
                    }
                  >
                    Submit
                  </button>
                </div>
                <ToastContainer position="top-center" autoClose={3000} hideProgressBar />

              </form>
            </div>
          </div>
        </div>
        {/* Popup Box */}
        {isPopupVisible && <Popup onClose={handleClosePopup} />}
      </div>
    </>
  );
}

export default Form;
