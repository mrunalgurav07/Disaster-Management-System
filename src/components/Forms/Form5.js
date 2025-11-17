import React, { useState } from "react";
import "./Form5.css";
import { useLocation } from "react-router-dom";

function Form5({ onClose }) {

  const location = useLocation();
  const { date } = location.state || {};

  return (
    <div className="form-container">

      <div className="form1-wrapper">
        {/* <div className="form1-header">
          <h2>Daily Rainfall Report dated {date}</h2>
        </div> */}

        <div className="form1-content">
          <table className="form1-table">
            <thead>
              <tr className="form1-center-text">
                <th colSpan="4" >
                   जिल्हा कोल्हापूर , तालुका : कागल
                </th>
              </tr>
              <tr className="form1-center-text">
                <th colSpan="4">
                  अतिवृष्टी पावसाचा अहवाल {date} - {date}
                </th>
              </tr>
              <tr>
                <th className="form1-center-text1">Sr. No.</th>
                <th className="form1-center-text1">Tahsil</th>
                <th className="form1-center-text1">Date</th>
                <th className="form1-center-text1">Rain (mm)</th>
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

export default Form5;
