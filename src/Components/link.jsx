import { useState } from "react";
import "./link.css";

const LinkPopup = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="container">
      <button className="open-btn" onClick={() => setShowPopup(true)}>
        Show Webinar Link
      </button>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <button className="close-btn" onClick={() => setShowPopup(false)}>
              ✖
            </button>
            <h2>JOIN OUR WHATSAPP COMMUNITY</h2>
            <p className="hosted"> <span className="highlight">RORIRI SOFTWARE SOLUTION</span></p>
            <p className="location">Tirunelveli, kalakad.</p>
            <a href="#" className="set-reminder">Set reminder</a>

            <div className="webinar-link-box">
              <p className="webinar-title">Your whatsapp link</p>
              <div className="whatsapp-link">
                https://event.webinarjam.com/go/live/344/xyz123
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LinkPopup;
