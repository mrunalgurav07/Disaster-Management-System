import React from "react";
import './Navbar.css';
import sealImage from '../../assets/images/profile.png';
import useNavbarLogic from '../hooks/useNavbarLogic';

const Navbar = ({ onPasswordClick, onProfileClick }) => {
  const {
    dropdownOpen,
    toggleDropdown,
    handleSignOut,
    // sidebarOpen,
    // toggleSidebar,
    dropdownRef
  } = useNavbarLogic();

  const handlePassword = (e) => {
    e.preventDefault();
    onPasswordClick(); // Triggers ChangePassword modal
  };

  const handleProfileClick = (e) => {
    e.preventDefault();
    onProfileClick(); // Triggers Profile modal
  };

  return (
    <nav className="navbar navbar-static-top"> 
      <div className="navbar-custom-menu">
        <ul className="nav navbar-nav">
          <li
            ref={dropdownRef}
            className={`dropdown user user-menu ${dropdownOpen ? "open" : ""}`}
          >
            <a href="#" className="dropdown-toggle" onClick={toggleDropdown}>
              <img src={sealImage} className="user-image" alt="User" />
              <span className="hidden-xs">Bharti Chougale Chougale</span>
            </a>
            {dropdownOpen && (
              <ul className="dropdown-menu">
                <li className="user-header">
                  <img src={sealImage} className="img-circle" alt="User" />
                  <p>
                    Bharti Chougale Chougale <br />
                    <small>Collector Office Kolhapur</small>
                  </p>
                </li>

                <li className="user-body">
                  <div className="row">
                    <div className="col-xs-4 text-center">
                      <a href="#" onClick={handleProfileClick}>Profile</a>
                    </div>
                    <div className="col-xs-4 text-center">
                      <a href="#" onClick={handlePassword}>Change Password</a>
                    </div>
                    <div className="col-xs-4 text-center">
                      <a href="/" onClick={handleSignOut}>Sign out</a>
                    </div>
                  </div>
                </li>

                <li className="user-body">
                  <div className="row">
                    <div className="info">
                      <i className="fa fa-user"></i> Designed by : Shailesh Dinde <br />
                      <i className="fa fa-mobile-phone"></i> : 7588171304 / 8888763563 <br />
                      <i className="fa fa-envelope"></i> : shdinde@gmail.com
                    </div>
                  </div>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
