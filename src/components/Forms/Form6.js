import React from "react";
import "./Form6.css";
import { useLocation } from "react-router-dom";
import { useState } from "react";

function Form6({ onClose }) {

    const [showMessage, setShowMessage] = useState(true);
    const location = useLocation();
    const { date } = location.state || {};

  return (
    <div className="form-container">
            {showMessage && (
        <div className="form1-message">
          <p className="error-text">
               Please Select Date between June to Septmber.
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

      <div className="form1-wrapper1">
        <div className="form1-content">
          {/* Header */}
          <div className="form1-table-wrapper">
          <table className="form1-table">
            <thead>
              <tr className="form1-center-text1">
                <th colSpan="4" className="form1-center-text">
                  जिल्हा undefined , तालुका : undefined
                </th>
              </tr>
              <tr className="form1-center-text">
                <th colSpan="4" className="form1-center-text">
                   Daily Rainfall Report dated {date}
                </th>
              </tr>
            </thead>
            <tbody>{/* Add dynamic rows here */}</tbody>
          </table>
          </div>

          {/* Footer */}
          <div className="form1-footer">
            <p>तहसीलदार कागल</p>
          </div>
         </div>
        </div>

      </div>
  );
}

export default Form6;
