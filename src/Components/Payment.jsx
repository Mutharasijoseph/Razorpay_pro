import React, { useCallback } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

function Popup({ onClose }) {
  const navigate = useNavigate()
  const processPayment = useCallback(async () => {
    const loadRazorpayScript = () => {
      return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });
    };

    // Load Razorpay script dynamically
    const isScriptLoaded = await loadRazorpayScript();
    if (!isScriptLoaded) {
      toast.error("Failed to load Razorpay. Please try again later.");
      return;
    }

    // Payment options
    const options = {
      key: "rzp_test_sYDXizFjDxb4Vw", // Replace with your Razorpay key
      amount: "", // Amount in paise (3000 INR)
      currency: "INR",
      
      name: "Acme Corp",
      description: "Test Transaction",
      image: "https://example.com/your_logo", // Optional logo URL
      handler: (response) => {
        console.log(response);
        toast.success("Payment Successful!");
        setTimeout(()=>{
          navigate("/thankyou")
        },3000);
      },
      prefill: {
        name: "Piyush Garg",
        email: "youremail@example.com",
        contact: "9999999999",
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#3399cc",
      },
    };

    try {
      const rzpay = new window.Razorpay(options);
      rzpay.open();
      onClose()
    } catch (error) {
      console.error("Error initializing Razorpay:", error);
      toast.error("Error occurred while initializing payment. Please try again.");
    }
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: "1000",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "20px",
          borderRadius: "10px",
          width: "90%",
          maxWidth: "350px",
          textAlign: "center",
          boxShadow: "0px 5px 10px rgba(0, 0, 0, 0.2)",
          position: "relative",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            background: "transparent",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
          }}
        >
          ❌
        </button>

        {/* Image */}
        <img
          src="/images/payment.jpg"
          alt="Payment"
          style={{ width: "80px", marginBottom: "10px" }}
        />

        {/* Content */}
        <p style={{ fontSize: "16px", fontWeight: "bold" }}>
          To confirm your registration
        </p>

        {/* Pay Button */}
        <button
          onClick={processPayment}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            backgroundColor: "#28a745",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          Pay
        </button>
      </div>
    </div>
  );
}

export default Popup;
