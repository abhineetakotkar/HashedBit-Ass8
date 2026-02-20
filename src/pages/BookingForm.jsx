import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CinemaLayout from "../components/CinemaLayout";

function BookingForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  const [errors, setErrors] = useState({});

 
  const handleChange = (e) => {
    const { name, value } = e.target;

    
    if (name === "mobile") {
      if (!/^\d*$/.test(value)) return; 
      if (value.length > 10) return; 
    }

    setFormData({
      ...formData,
      [name]: value
    });
  };

  
  const validate = () => {
    let newErrors = {};

    
    if (formData.name.trim() === "") {
      newErrors.name = "Name is required";
    }

  
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Enter valid email address";
    }

   
    if (!/^\d{10}$/.test(formData.mobile)) {
      newErrors.mobile = "Mobile must be exactly 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validate();

    if (!isValid) return; 

    navigate("/success", { state: formData });
  };

  return (
    <CinemaLayout>
      <h1>Book Your Seat</h1>

      <form onSubmit={handleSubmit} noValidate>

        
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        <br />
        <span style={{ color: "red" }}>{errors.name}</span>
        <br /><br />

       
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <br />
        <span style={{ color: "red" }}>{errors.email}</span>
        <br /><br />

       
        <input
          type="tel"
          name="mobile"
          placeholder="Mobile (10 digits)"
          value={formData.mobile}
          onChange={handleChange}
        />
        <br />
        <span style={{ color: "red" }}>{errors.mobile}</span>
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </CinemaLayout>
  );
}

export default BookingForm;