import React from "react";
import "./Form3.css";
import { useLocation } from "react-router-dom";
import { useState } from "react";

function Form3({ onClose }) {

    const [showMessage, setShowMessage] = useState(true);
    const location = useLocation();
    const { date } = location.state || {};

  return (
    <div className="form-container">
            {showMessage && (
        <div className="form1-message">
          <p className="error-text">
              Parpatra Data is Not uploaded.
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
              <tr>
                <th colSpan="10" className="form1-center-text">
                  जिल्हा : कोल्हापूर, तालुका : कागल
                </th>
              </tr>
              <tr className="form1-center-text">
                <th colSpan="10" className="form1-center-text">
                  प्रपत्र 1 [मृत व्यक्तींचा तपशिल] कालावधी {date}
                </th>
              </tr>
              <tr>
                <th>अ.क्र.</th>
                <th>गावांचे नाव</th>
                <th>दिनांक</th>
                <th>नुकसानीची रक्कम</th>
                <th>माहिती</th>
              </tr>
            </thead>
            <tbody>{/* Add dynamic rows here */}</tbody>
          </table>
          </div>

          <div className="form1-table-wrapper">
          <table className="form1-table">
            <thead>
              <tr>
                <th colSpan="16" className="form1-center-text">
                  जिल्हा : कोल्हापूर, तालुका : कागल
                </th>
              </tr>
              <tr className="form1-center-text">
                <th colSpan="16" className="form1-center-text">
                  प्रपत्र 2 [मृत जनावरांचा तपशिल] कालावधी {date}
                </th>
              </tr>
              <tr>
                <th>अ.क्र.</th>
                <th>गावांचे नाव</th>
                <th>दिनांक</th>
                <th>नुकसानीची रक्कम</th>
                <th>माहिती</th>
              </tr>
            </thead>
            <tbody>{/* Add dynamic rows here */}</tbody>
          </table>
          </div>

          <div className="form1-table-wrapper">
          <table className="form1-table">
            <thead>
              <tr>
                <th colSpan="19" className="form1-center-text">
                  जिल्हा : कोल्हापूर, तालुका : कागल
                </th>
              </tr>
              <tr className="form1-center-text">
                <th colSpan="19" className="form1-center-text">
                  प्रपत्र 3 [पडझड झालेली घरे/गोठे यांचा तपशिल] कालावधी {date}
                </th>
              </tr>
              <tr>
                <th>अ.क्र.</th>
                <th>गावांचे नाव</th>
                <th>दिनांक</th>
                <th>नुकसानीची रक्कम</th>
                <th>माहिती</th>
              </tr>
            </thead>
            <tbody>{/* Add dynamic rows here */}</tbody>
          </table>
          </div>

          <div className="form1-table-wrapper">
          <table className="form1-table">
            <thead>
              <tr>
                <th colSpan="19" className="form1-center-text">
                  जिल्हा : कोल्हापूर, तालुका : कागल
                </th>
              </tr>
              <tr className="form1-center-text">
                <th colSpan="19" className="form1-center-text">
                  प्रपत्र 4 [आपत्ती निहाय मृत व्यक्तींची संख्या] कालावधी {date}
                </th>
              </tr>
              <tr>
                <th>अ.क्र.</th>
                <th>गावांचे नाव</th>
                <th>दिनांक</th>
                <th>नुकसानीची रक्कम</th>
                <th>माहिती</th>
              </tr>
            </thead>
            <tbody>{/* Add dynamic rows here */}</tbody>
          </table>
          </div>

          <div className="form1-table-wrapper">
          <table className="form1-table">
            <thead>
              <tr>
                <th colSpan="19" className="form1-center-text">
                  जिल्हा : कोल्हापूर, तालुका : कागल
                </th>
              </tr>
              <tr className="form1-center-text">
                <th colSpan="19" className="form1-center-text">
                  प्रपत्र 5 [सार्वजनिक/खाजगी मालमत्तेच्या नुकसानीबाबतचा तपशिल] कालावधी {date}
                </th>
              </tr>
              <tr>
                <th>अ.क्र.</th>
                <th>गावांचे नाव</th>
                <th>दिनांक</th>
                <th>नुकसानीची रक्कम</th>
                <th>माहिती</th>
              </tr>
            </thead>
            <tbody>{/* Add dynamic rows here */}</tbody>
          </table>
          </div>

          <div className="form1-table-wrapper">
          <table className="form1-table">
            <thead>
              <tr>
                <th colSpan="19" className="form1-center-text">
                  जिल्हा : कोल्हापूर, तालुका : कागल
                </th>
              </tr>
              <tr className="form1-center-text">
                <th colSpan="19" className="form1-center-text">
                  प्रपत्र 6 [ अतिवृष्टीमुळे तात्पुरत्या स्वरुपात निराधार झालेल्या व्यक्तीबाबत माहिती] कालावधी {date}
                </th>
              </tr>
              <tr>
                <th>अ.क्र.</th>
                <th>गावांचे नाव</th>
                <th>दिनांक</th>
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

export default Form3;
