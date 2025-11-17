import React, { useState } from "react";
import "./Form1.css";
import { useLocation } from "react-router-dom";

function Form1({ onClose }) {
  const [showMessage, setShowMessage] = useState(true);
  const location = useLocation();
  const { date } = location.state || {};

  return (
    <div className="form-container">
      {showMessage && (
        <div className="form1-message">
          <p className="error-text">
            All Circles are Not uploaded Rain details. Report is generated between June to October.
            <button
              type="button"
              className="form1-close"
              onClick={() => setShowMessage(false)}
            >
              ×
            </button>
          </p>
        </div>
      )}

      <div className="form1-wrapper">

        <div className="form1-content">
          <table className="form1-table">
            <thead>
              <tr className="form1-center-text">
                <th colSpan="6" >
                  Kolhapur District , तालुका : कागल
                </th>
              </tr>
              <tr>
                <th colSpan="6" className="form1-center-text">
                  Daily Rainfall Report dated {date}
                </th>
              </tr>
              <tr>
                <th className="form1-center-text1">Sr. No.</th>
                <th className="form1-center-text1">Tahsil</th>
                <th className="form1-center-text1">Circle</th>
                <th className="form1-center-text1">Total Rain Before {date} (mm)</th>
                <th className="form1-center-text1">Rain as on Today {date} (mm)</th>
                <th className="form1-center-text1">Total Rain (mm)</th>
              </tr>
            </thead>
            <tbody>
              {/* You can dynamically map table rows here */}
            </tbody>
          </table>

          <div className="form1-footer">
            <p>तहसीलदार कागल</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Form1;
