import React from "react";
import "./Form2.css";
import { useLocation } from "react-router-dom";
import { useState } from "react";

function Form2() {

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
              <tr className="small-text">
                <th>अ.क्र.</th>
                <th>जिल्हा</th>
                <th>दिनांक</th>
                <th>मृत व्यक्तींची संख्या</th>
                <th>प्रकारांची संख्या</th>
                <th>मदत दिलेल्या प्रकारांची संख्या</th>
                <th>प्रलंबित प्रकारांची संख्या</th>
                <th>दिलेली मदत</th>
                <th>मदत देण्यास प्रलंबित असलेचे कारण</th>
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
                <th>जिल्हा</th>
                <th>दिनांक</th>
                <th colSpan={3}>मोठी दुभाळ जनावरे</th>
                <th colSpan={3}>लहान दुभाळ जनावरे</th>
                <th colSpan={3}>ओढकाम करणारी मोठी जनावरे</th>
                <th colSpan={3}>ओढकाम करणारी लहान जनावरे</th>
                <th rowSpan={2}>इतर</th>
              </tr>
              <tr>
                <th colSpan="3"></th>
                <th>मृत</th>
                <th>मदत</th>
                <th>रक्कम</th>
                <th>मृत</th>
                <th>मदत</th>
                <th>रक्कम</th>
                <th>मृत</th>
                <th>मदत</th>
                <th>रक्कम</th>
                <th>मृत</th>
                <th>मदत</th>
                <th>रक्कम</th>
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
                <th>जिल्हा</th>
                <th>दिनांक</th>
                <th colSpan="3">पूर्णतः पडझड झालेल्या पक्क्या व कच्च्या घरांची संख्या</th>
                <th colSpan="3">अंशतः पडझड पक्क्या झालेल्या घरांची संख्या</th>
                <th colSpan="3">अंशतः पडझड कच्च्या झालेल्या घरांची संख्या</th>
                <th colSpan="3">पडझड/नव झालेल्या झोपड्यांची संख्या</th>
                <th colSpan="3">बाधित गोठ्यांची संख्या</th>
                <th rowSpan={2}>इतर</th>
              </tr>
              <tr>
                <th colSpan="3"></th>
                <th>एकूण</th>
                <th>पात्र</th>
                <th>दिलेली मदत</th>
                <th>एकूण</th>
                <th>पात्र</th>
                <th>दिलेली मदत</th>
                <th>एकूण</th>
                <th>पात्र</th>
                <th>दिलेली मदत</th>
                <th>एकूण</th>
                <th>पात्र</th>
                <th>दिलेली मदत</th>
                <th>एकूण</th>
                <th>पात्र</th>
                <th>दिलेली मदत</th>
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

        <div className="form1-wrapper2">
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
                    प्रपत्र 4 [आपत्ती निहाय मृत व्यक्तींची संख्या] कालावधी {date}
                  </th>
                </tr>
                <tr>
                  <th>अ.क्र.</th>
                  <th>जिल्हा</th>
                  <th>दिनांक</th>
                  <th>पुरात वाहून</th>
                  <th>दरड कोसळुन</th>
                  <th>वीज पडून</th>
                  <th>इतर संख्या</th>
                  <th>इतर आपत्ती नमूद करावी</th>
                  <th>एकूण</th>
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
                  प्रपत्र 5[सार्वजनिक/खाजगी मालमत्तेच्या नुकसानीबाबतचा तपशिल] कालावधी {date}
                  </th>
                </tr>
                <tr>
                  <th>अ.क्र.</th>
                  <th>जिल्हा</th>
                  <th>दिनांक</th>
                  <th>सार्वजनिक मालमत्तेची संख्या</th>
                  <th>नुकसानीची रक्कम</th>
                  <th>खाजगी मालमत्तेची संख्या</th>
                  <th>नुकसानीची रक्कम</th>
                  <th>एकूण नुकसान</th>
                  <th>इतर</th>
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
                  प्रपत्र 6[ अतिवृष्टीमुळे तात्पुरत्या स्वरुपात निराधार झालेल्या व्यक्तीबाबत माहिती] कालावधी {date}
                  </th>
                </tr>
                <tr>
                  <th>अ.क्र.</th>
                  <th>जिल्हा</th>
                  <th>दिनांक</th>
                  <th>एकूण कूटंब</th>
                  <th>बाधीत व्यक्ती</th>
                  <th>देण्यात आलेली मदत (रु.)</th>
                  <th>शेरा</th>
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

export default Form2;
