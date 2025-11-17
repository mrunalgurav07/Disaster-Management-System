import React from "react";
import "./Form4.css";
import { useLocation } from "react-router-dom";
import { useState } from "react";

function Form4({ onClose }) {

    const [showMessage, setShowMessage] = useState(true);
    const location = useLocation();
    const { date } = location.state || {};

  return (
    <div className="form-container">
            {showMessage && (
        <div className="form1-message">
          <p className="error-text">
              All Circles are Not uploaded Rain details.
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
                  जिल्हा : कोल्हापूर, तालुका : कागल
                </th>
              </tr>
              <tr className="form1-center-text">
                <th colSpan="4" className="form1-center-text">
                  अवकाळी पावसाचा अहवाल dated {date}
                </th>
              </tr>
              <tr className="form1-center-text2">
                <th>Sr. No.</th>
                <th>Tahsil</th>
                <th>Circle</th>
                <th>Rain as on Today {date} (mm)</th>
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

        <div className="form1-wrapper1">
        <div className="form1-content">
          {/* Header */}
          <div className="form1-table-wrapper">
          <table className="form1-table">
            <thead>
              <tr className="form1-center-text1">
                <th colSpan="4" className="form1-center-text">
                  जिल्हा : कोल्हापूर, तालुका : कागल
                </th>
              </tr>
              <tr className="form1-center-text">
                <th colSpan="4" className="form1-center-text">
                  अवकाळी पावसाचा अहवाल 
                </th>
              </tr>
              <tr className="form1-center-text3">
                <th>अ.क्र.</th>
                <th>गावांचे नाव</th>
                <th>नुकसानीची रक्कम</th>
                <th>माहिती</th>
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

export default Form4;
