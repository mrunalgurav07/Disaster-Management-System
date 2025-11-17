import React from "react";
import "./Form7.css";
import { useLocation } from "react-router-dom";

function Form7({ onClose }) {

    const location = useLocation();
    const { date } = location.state || {};

  return (
    <div className="form-container">

      <div className="form1-wrapper1">
        <div className="form1-content">
          {/* Header */}
          <div className="form1-table-wrapper">
          <table className="form1-table">
            <thead>
              <tr className="form1-center-text1">
                <th colSpan="5" className="form1-center-text">
                  जिल्हा कोल्हापूर
                </th>
              </tr>
              <tr className="form1-center-text">
                <th colSpan="5" className="form1-center-text">
                तालुका निहाय पावसाची आकडेवारी (पाऊस मि.मी. मध्ये) {date}
                </th>
              </tr>
              <tr className="form1-center-text2">
                <th>अ.क्र.</th>
                <th>तालुका</th>
                <th>मागील महिन्यातील ऐकूण आकडेवारी</th>
                <th>माहे {date} मधील ऐकुण पाऊस</th>
                <th>आजच्या दिनांक पर्यंत ऐकुण झालेला पाऊस</th>
              </tr>
              <tr className="form1-center-text2">
                <th>1</th>
                <th>कागल</th>
                <th>0.0</th>
                <th>0.00</th>
                <th>0.00</th>
              </tr>
            </thead>
            <tbody>{/* Add dynamic rows here */}</tbody>
          </table>
          </div>

          {/* Footer */}
          <div className="form1-footer">
            <p>तहसीलदार कागल करिता</p>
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
                <th colSpan="5" className="form1-center-text">
                  जिल्हा कोल्हापूर तालुका कागल
                </th>
              </tr>
              <tr className="form1-center-text">
                <th colSpan="5" className="form1-center-text">
                  मंडळ निहाय पावसाची आकडेवारी (पाऊस मि.मी. मध्ये) {date}
                </th>
              </tr>
              <tr className="form1-center-text3">
                <th>अ.क्र.</th>
                <th>मंडळ</th>
                <th>मागील महिन्यातील ऐकूण आकडेवारी</th>
                <th>माहे {date} मधील ऐकुण पाऊस</th>
                <th>आजच्या दिनांक पर्यंत ऐकुण झालेला पाऊस</th>
              </tr>
              <tr className="form1-center-text3">
                <th>1</th>
                <th>कागल</th>
                <th> </th>
                <th> </th>
                <th> </th>
              </tr>
              <tr className="form1-center-text3">
                <th>2</th>
                <th>सिध्दनेर्ली</th>
                <th> </th>
                <th> </th>
                <th> </th>
              </tr>
              <tr className="form1-center-text3">
                <th>3</th>
                <th>केनवडे</th>
                <th> </th>
                <th> </th>
                <th> </th>
              </tr>
              <tr className="form1-center-text3">
                <th>4</th>
                <th>कापशी</th>
                <th> </th>
                <th> </th>
                <th> </th>
              </tr>
              <tr className="form1-center-text3">
                <th>5</th>
                <th>खडकेवाडा</th>
                <th> </th>
                <th> </th>
                <th> </th>
              </tr>
              <tr className="form1-center-text3">
                <th>6</th>
                <th>मुरगुड</th>
                <th> </th>
                <th> </th>
                <th> </th>
              </tr>
              <tr className="form1-center-text3">
                <th>7</th>
                <th>बिद्री</th>
                <th> </th>
                <th> </th>
                <th> </th>
              </tr>
              <tr className="form1-center-text3">
                <th colSpan={2}>Total</th>
                <th> </th>
                <th> </th>
                <th> </th>
              </tr>
              <tr className="form1-center-text3">
                <th colSpan={2}>Avg</th>
                <th>0.00</th>
                <th>0.00</th>
                <th>0.00</th>
              </tr>
            </thead>
            <tbody>{/* Add dynamic rows here */}</tbody>
          </table>
          </div>

          {/* Footer */}
          <div className="form1-footer">
            <p>तहसीलदार कागल करिता</p>
          </div>
         </div>
        </div>

      </div>
  );
}

export default Form7;
