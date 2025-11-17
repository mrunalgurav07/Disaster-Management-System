import './Dashboard.css';
import Navbar from "../Navbar/Navbar";
import Sidebar from "../Sidebar/Sidebar";
import useModal from '../hooks/useModal';
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from 'react';
import ChangePassword from '../Password/ChangePassword';
import Profile from '../Profile/Profile';
import Daily from '../Submenus/Item1/Daily';
import P1 from '../Submenus/Prapatra/P1';
import P2 from '../Submenus/Prapatra/P2';
import P4 from '../Submenus/Prapatra/P4';
import P6 from '../Submenus/Prapatra/P6';
import P3 from '../Submenus/Prapatra/P3';
import P5 from '../Submenus/Prapatra/P5';
import A1 from '../Submenus/Atirikta/A1';

function Dashboard() {
  const {
    showModal,
    modalTitle,
    modalClass,
    selectedDate,
    dateError,
    formRoutes,
    handleButtonClick,
    handleClose,
    handleSubmit,
    setSelectedDate,
    setDateError
  } = useModal();

  const [activePage, setActivePage] = useState('Dashboard');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showDailyModal, setShowDailyModal] = useState(false);
  const [showP1Modal, setShowP1Modal] = useState(false);
  const [showP2Modal, setShowP2Modal] = useState(false);
  const [showP3Modal, setShowP3Modal] = useState(false);
  const [showP4Modal, setShowP4Modal] = useState(false);
  const [showP5Modal, setShowP5Modal] = useState(false);
  const [showP6Modal, setShowP6Modal] = useState(false);
  const [showA1Modal, setShowA1Modal] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 768);

  const navigate = useNavigate();

  const handleBreadcrumbClick = (pageName) => {
    setActivePage(pageName);
  };

  const handlePasswordClick = () => {
    setActivePage('Change Password');
    setShowProfileModal(false);
    setShowPasswordModal(true);
    setShowP1Modal(false);
    setShowP2Modal(false);
    setShowP3Modal(false);
    setShowP4Modal(false);
    setShowP5Modal(false);
    setShowP6Modal(false);
    setShowDailyModal(false);
    setShowA1Modal(false);
  };

  const handleProfileClick = () => {
    setActivePage('Profile');
    setShowPasswordModal(false);
    setShowProfileModal(true);
    setShowP1Modal(false);
    setShowP2Modal(false);
    setShowP3Modal(false);
    setShowP4Modal(false);
    setShowP5Modal(false);
    setShowP6Modal(false);
    setShowDailyModal(false);
    setShowA1Modal(false);
  };

  const handleDaily = () => {
    setActivePage('Daily');
    setShowPasswordModal(false);
    setShowProfileModal(false);
    setShowP1Modal(false);
    setShowP2Modal(false);
    setShowP3Modal(false);
    setShowP4Modal(false);
    setShowP5Modal(false);
    setShowP6Modal(false);
    setShowDailyModal(true);
    setShowA1Modal(false);
  };

  const handleP1 = () => {
    setActivePage('P1');
    setShowPasswordModal(false);
    setShowProfileModal(false);
    setShowDailyModal(false);
    setShowP2Modal(false);
    setShowP3Modal(false);
    setShowP4Modal(false);
    setShowP5Modal(false);
    setShowP6Modal(false);
    setShowP1Modal(true);
    setShowA1Modal(false);
  };

  const handleP2 = () => {
    setActivePage('P2');
    setShowPasswordModal(false);
    setShowProfileModal(false);
    setShowDailyModal(false);
    setShowP1Modal(false);
    setShowP2Modal(true);
    setShowP3Modal(false);
    setShowP4Modal(false);
    setShowP5Modal(false);
    setShowP6Modal(false);
    setShowA1Modal(false);
  };
  
  const handleP3 = () => {
    setActivePage('P3');
    setShowPasswordModal(false);
    setShowProfileModal(false);
    setShowDailyModal(false);
    setShowP1Modal(false);
    setShowP2Modal(false);
    setShowP3Modal(true);
    setShowP4Modal(false);
    setShowP5Modal(false);
    setShowP6Modal(false);
    setShowA1Modal(false);
  };
  
  const handleP4 = () => {
    setActivePage('P4');
    setShowPasswordModal(false);
    setShowProfileModal(false);
    setShowDailyModal(false);
    setShowP1Modal(false);
    setShowP2Modal(false);
    setShowP3Modal(false);
    setShowP4Modal(true);
    setShowP5Modal(false);
    setShowP6Modal(false);
    setShowA1Modal(false);
  };
  
  const handleP5 = () => {
    setActivePage('P5');
    setShowPasswordModal(false);
    setShowProfileModal(false);
    setShowDailyModal(false);
    setShowP1Modal(false);
    setShowP2Modal(false);
    setShowP3Modal(false);
    setShowP4Modal(false);
    setShowP5Modal(true);
    setShowP6Modal(false);
    setShowA1Modal(false);
  };

  const handleP6 = () => {
    setActivePage('P6');
    setShowPasswordModal(false);
    setShowProfileModal(false);
    setShowDailyModal(false);
    setShowP1Modal(false);
    setShowP2Modal(false);
    setShowP3Modal(false);
    setShowP4Modal(false);
    setShowP5Modal(false);
    setShowP6Modal(true);
    setShowA1Modal(false);
  };

  const handleA1 = () => {
    setActivePage('A1');
    setShowPasswordModal(false);
    setShowProfileModal(false);
    setShowDailyModal(false);
    setShowP1Modal(false);
    setShowP2Modal(false);
    setShowP3Modal(false);
    setShowP4Modal(false);
    setShowP5Modal(false);
    setShowP6Modal(false);
    setShowA1Modal(true);
  };

  const closePasswordModal = () => setShowPasswordModal(false);
  const closeProfileModal = () => setShowProfileModal(false);
  const closeDailyModal = () => setShowDailyModal(false);
  const closeP1Modal = () => setShowP1Modal(false);
  const closeP2Modal = () => setShowP2Modal(false);
  const closeP3Modal = () => setShowP3Modal(false);
  const closeP4Modal = () => setShowP4Modal(false);
  const closeP5Modal = () => setShowP5Modal(false);
  const closeP6Modal = () => setShowP6Modal(false);
  const closeA1Modal = () => setShowA1Modal(false);

  const handleSubmitOverride = () => {
    const isValid = handleSubmit();
    if (isValid && formRoutes[modalTitle]) {
      handleClose();
      navigate(formRoutes[modalTitle], { state: { date: selectedDate } });
    }
  };

  // Toggle sidebar state
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 480);
      // Auto-adjust sidebar state based on screen size
      if (window.innerWidth <= 768) {
        setSidebarOpen(false);
      } else if (window.innerWidth > 1024) {
        setSidebarOpen(true);
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const buttons = [
    { label: 'दैनिक पावसाचा अहवाल', class: 'btn1' },
    { label: 'प्रपत्र अहवाल', class: 'btn2' },
    { label: 'प्रपत्र अतिरिक्त माहिती', class: 'btn3' },
    { label: 'अवकाळी अहवाल', class: 'btn4' },
    { label: 'अतिवृष्टी', class: 'btn5' },
    { label: 'उपायुक्त पावसाचा अहवाल', class: 'btn6' },
    { label: 'मासिक पावसाचा अहवाल', class: 'btn7' },
  ];

  return (
    <div className={`dashboard-layout ${sidebarOpen ? '' : 'sidebar-closed'}`}> 
      <Navbar 
        onPasswordClick={handlePasswordClick} 
        onProfileClick={handleProfileClick} 
      />
      
      {/* Pass sidebar state and toggle function to Sidebar */}
      <Sidebar 
        onDailyClick={handleDaily} 
        onP1Click={handleP1}
        onP2Click={handleP2}
        onP3Click={handleP3}
        onP4Click={handleP4}
        onP5Click={handleP5}
        onP6Click={handleP6}
        onA1Click={handleA1}
        isOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
      />

      <div className={`main-section ${isMobile ? 'mobile-view' : ''}`}>
        <div className="main-content">
          <div className="dashboard-container">
            <div className="dashboard-content">
              <div className="dashboard-heading">
                <div className="heading-text">
                  <h4>
                    जिल्हाधिकारी कार्यालय, कोल्हापूर  
                    <small> जिल्हा आपत्ती व्यवस्थापन प्राधिकरण</small>
                  </h4>
                </div>
                <div className="breadcrumb-container">
                  <ol className="breadcrumb">
                    <li><a href="#"><i className="fa fa-dashboard"></i> Home</a></li>
                    <li><a href="#">User</a></li>
                    <li className={`active ${activePage === 'Dashboard' ? 'active' : ''}`} onClick={() => handleBreadcrumbClick('Dashboard')}>Dashboard</li>
                    {activePage === 'Profile' && <li className="active">Profile</li>}
                    {activePage === 'Change Password' && <li className="active">Change Password</li>}
                    {activePage === 'Daily' && <li className="active">आजचा पावसाचा तपशिल</li>}
                  </ol>
                </div>
              </div>
            </div><br/>

            {/* अहवाल Buttons (hidden when modals are open) */}
            {!showPasswordModal && !showProfileModal && !showDailyModal && !showP1Modal && !showP2Modal && !showP3Modal && !showP4Modal && !showP5Modal && !showP6Modal && !showA1Modal &&  (
              <div className="button-container">
                <div className="box-header">
                  <h3 className="box-title">अहवाल</h3>
                </div>
                <hr />
                <form className="button-box">
                  {buttons.map((btn, index) => (
                    <button
                      key={index}
                      className={`small-button ${btn.class}`}
                      type="button"
                      onClick={() => handleButtonClick(btn.label, btn.class)}
                    >
                      {btn.label}
                    </button>
                  ))}
                </form>
              </div>
            )}
          </div>

          {/* Conditional Modals */}
          {showPasswordModal && <ChangePassword onClose={closePasswordModal} />}
          {showProfileModal && <Profile onClose={closeProfileModal} />}
          {showDailyModal && <Daily onClose={closeDailyModal} />}
          {showP1Modal && <P1 onClose={closeP1Modal}/>}
          {showP2Modal && <P2 onClose={closeP2Modal}/>}
          {showP3Modal && <P3 onClose={closeP3Modal}/>}
          {showP4Modal && <P4 onClose={closeP4Modal}/>}
          {showP5Modal && <P5 onClose={closeP5Modal}/>}
          {showP6Modal && <P6 onClose={closeP6Modal}/>}
          {showA1Modal && <A1 onClose={closeA1Modal}/>}
        </div>
      </div>

      {/* Date Modal */}
      {showModal && (
        <div className="custom-modal">
          <div className="modal-content">
            <div className={`modal-header ${modalClass}`}>
              <h2 className="modal-title">{modalTitle}</h2>
            </div>
            <div className="modal-body">
              <label htmlFor="date-input">तारीख निवडा:</label>
              <input
                type="date"
                id="date-input"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setDateError('');
                }}
                required
              />
              {dateError && <p className="error-text">{dateError}</p>}
            </div>
            <div className="modal-buttons">
              <button type="button" className="submit-btn" onClick={handleSubmitOverride}>Submit</button>
              <button type="button" className="close-btn" onClick={handleClose}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;