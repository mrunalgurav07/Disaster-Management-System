// Sidebar.js
import React, { useState, useEffect } from 'react';
import './Sidebar.css';
import {
  FaCloudSunRain, FaClipboardList, FaTwitter, FaHome,
  FaUserTimes, FaChild, FaTachometerAlt, FaFileAlt,
  FaFlask, FaAngleDown, FaAngleRight
} from 'react-icons/fa';
import { MdOutlineDocumentScanner } from 'react-icons/md';
import { GiHamburgerMenu } from 'react-icons/gi';
import sealImage from '../../assets/images/icon.png';
import { BsPersonStanding } from "react-icons/bs";
import { FaBoltLightning } from "react-icons/fa6";
import { IoDocumentsSharp } from "react-icons/io5";

function Sidebar({ onDailyClick, onP1Click, onP2Click, onP3Click, onP4Click, onP5Click, onP6Click, onA1Click, isOpen, toggleSidebar }) {
  const [localSidebarIsOpen, setLocalSidebarIsOpen] = useState(true);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const sidebarIsOpen = isOpen !== undefined ? isOpen : localSidebarIsOpen;

  const handleToggleSidebar = () => {
    if (typeof toggleSidebar === 'function') {
      toggleSidebar();
    } else {
      setLocalSidebarIsOpen(!localSidebarIsOpen);
    }
  };

  const toggleSubmenu = (menu) => {
    setOpenSubmenu(openSubmenu === menu ? null : menu);
  };

  const handleDaily = (e) => {
    e.preventDefault();
    if (typeof onDailyClick === 'function') {
      onDailyClick();
    } else {
      console.log("onDailyClick is not defined or not a function");
    }
  };

  const handleP1 = (e) => {
    e.preventDefault();
    if (typeof onP1Click === 'function') {
      onP1Click();
    } else {
      console.log("onP1Click is not defined or not a function");
    }
  };

  const handleP2 = (e) => {
    e.preventDefault();
    if (typeof onP2Click === 'function') {
      onP2Click();
    } else {
      console.log("onP2Click is not defined or not a function");
    }
  };
  const handleP3 = (e) => {
    e.preventDefault();
    if (typeof onP3Click === 'function') {
      onP3Click();
    } else {
      console.log("onP3Click is not defined or not a function");
    }
  };
  const handleP4 = (e) => {
    e.preventDefault();
    if (typeof onP4Click === 'function') {
      onP4Click();
    } else {
      console.log("onP4Click is not defined or not a function");
    }
  };
  const handleP5 = (e) => {
    e.preventDefault();
    if (typeof onP5Click === 'function') {
      onP5Click();
    } else {
      console.log("onP5Click is not defined or not a function");
    }
  };
  const handleP6 = (e) => {
    e.preventDefault();
    if (typeof onP6Click === 'function') {
      onP6Click();
    } else {
      console.log("onP6Click is not defined or not a function");
    }
  };
  const handleA1 = (e) => {
    e.preventDefault();
    if (typeof onA1Click === 'function') {
      onA1Click();
    } else {
      console.log("onA1Click is not defined or not a function");
    }
  };

  useEffect(() => {
    if (!sidebarIsOpen) {
      setOpenSubmenu(null);
    }
  }, [sidebarIsOpen]);

  return (
    <>
      <GiHamburgerMenu
        className={`sidebar-toggle-btn ${sidebarIsOpen ? 'open' : 'closed'}`}
        onClick={handleToggleSidebar}
      />

      <div className="top-name">
        <span className={`office-title ${!sidebarIsOpen ? 'hide' : ''}`}>
          जिल्हाधिकारी कार्यालय,
        </span>
        &nbsp;<span className='district-name'>कोल्हापूर</span>
      </div>

      <div className={`sidebar ${sidebarIsOpen ? 'open' : 'closed'}`}>
        <div className="top-section">
          <div className="user-info">
            <img
              src={sealImage}
              alt="Seal"
              className={`seal ${sidebarIsOpen ? 'seal-large' : 'seal-small'}`}
            />
            {sidebarIsOpen && (
              <div className="name">
                <div className="name-line">
                  <h4>Bharati Chaougale</h4>
                  <h4 className='name2'>Chaougale</h4>
                </div>
                <div className="status-line">
                  <span className="online-status">●</span>
                  <span className="online">Online</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <ul className="sidebar-links">
          {/* Dashboard */}
          <li className={`nav-item ${openSubmenu === 'dashboard' ? 'active' : ''}`}>
            <div
              className="menu-header"
              role="button"
              aria-expanded={openSubmenu === 'dashboard'}
              onClick={() => sidebarIsOpen && toggleSubmenu('dashboard')}
            >
              <FaTachometerAlt />
             {sidebarIsOpen && (
                <span className="menu-item">
                  <span><a href="/dashboard">Dashboard</a></span>
                </span>
              )}
            </div>
          </li>

          {/* Tapashil */}
          <li className={`nav-item ${openSubmenu === 'tapashil' ? 'active' : ''}`}>
            <div
              className="menu-header"
              role="button"
              aria-expanded={openSubmenu === 'tapashil'}
              onClick={() => sidebarIsOpen && toggleSubmenu('tapashil')}
            >
              <MdOutlineDocumentScanner />
              {sidebarIsOpen && (
                <span className="menu-item">
                  <span>पावसाचा तपशील</span>
                  <span>{openSubmenu === 'tapashil' ? <FaAngleDown /> : <FaAngleRight />}</span>
                </span>
              )}
            </div>
            {sidebarIsOpen && openSubmenu === 'tapashil' && (
              <ul className="submenu">
                <li className='icc1'>
                  <a href="/daily" onClick={handleDaily}>
                    <MdOutlineDocumentScanner className='ic' />आजचा पावसाचा तपशिल
                  </a>
                </li>
              </ul>
            )}
          </li>

          {/* Prapatra */}
          <li className={`nav-item ${openSubmenu === 'prapatra' ? 'active' : ''}`}>
            <div
              className="menu-header"
              role="button"
              aria-expanded={openSubmenu === 'prapatra'}
              onClick={() => sidebarIsOpen && toggleSubmenu('prapatra')}
            >
              <FaFileAlt />
              {sidebarIsOpen && (
                <span className="menu-item">
                  <span>प्रपत्र</span>
                  <span>{openSubmenu === 'prapatra' ? <FaAngleDown /> : <FaAngleRight />}</span>
                </span>
              )}
            </div>
            {sidebarIsOpen && openSubmenu === 'prapatra' && (
              <ul className="submenu">
                <li><a href="/prapatra/P1" onClick={handleP1}><BsPersonStanding className='ic' />प्रपत्र 1</a></li>
                <li><a href="/prapatra/P2" onClick={handleP2}><FaTwitter className='ic' />प्रपत्र 2</a></li>
                <li><a href="/prapatra/P3" onClick={handleP3}><FaHome className='ic' />प्रपत्र 3</a></li>
                <li><a href="/prapatra/P4" onClick={handleP4}><FaUserTimes className='ic' />प्रपत्र 4</a></li>
                <li><a href="/prapatra/P5" onClick={handleP5}><FaBoltLightning className='ic' />प्रपत्र 5</a></li>
                <li><a href="/prapatra/P6" onClick={handleP6}><FaChild className='ic' />प्रपत्र 6</a></li>
              </ul>
            )}
          </li>

          {/* Atirikta */}
          <li className={`nav-item ${openSubmenu === 'atirikta' ? 'active' : ''}`}>
            <div
              className="menu-header"
              role="button"
              aria-expanded={openSubmenu === 'atirikta'}
              onClick={() => sidebarIsOpen && toggleSubmenu('atirikta')}
            >
              <IoDocumentsSharp className='doc' />
              {sidebarIsOpen && (
                <span className="menu-item">
                  <span>प्रपत्र अतिरिक्त माहिती</span>
                  <span>{openSubmenu === 'atirikta' ? <FaAngleDown /> : <FaAngleRight />}</span>
                </span>
              )}
            </div>
            {sidebarIsOpen && openSubmenu === 'atirikta' && (
              <ul className="submenu">
                <li><a href="/atirikta/A1" onClick={handleA1}><BsPersonStanding className='ic' />प्रपत्र 1</a></li>
                <li><a href="/atirikta/A2" onClick={handleA1}><FaTwitter className='ic' />प्रपत्र 2</a></li>
                <li><a href="/atirikta/A3" onClick={handleA1}><FaHome className='ic' />प्रपत्र 3</a></li>
                <li><a href="/atirikta/A4" onClick={handleA1}><FaUserTimes className='ic' />प्रपत्र 4</a></li>
                <li><a href="/atirikta/A5" onClick={handleA1}><FaBoltLightning className='ic' />प्रपत्र 5</a></li>
                <li><a href="/atirikta/A6" onClick={handleA1}><FaChild className='ic' />प्रपत्र 6</a></li>
              </ul>
            )}
          </li>

          {/* Avkali */}
          <li className={`nav-item ${openSubmenu === 'avkali' ? 'active' : ''}`}>
            <div
              className="menu-header"
              role="button"
              aria-expanded={openSubmenu === 'avkali'}
              onClick={() => sidebarIsOpen && toggleSubmenu('avkali')}
            >
              <FaFlask />
              {sidebarIsOpen && (
                <span className="menu-item">
                  <span>अवकाळी पावसाचा तपशील</span>
                  <span>{openSubmenu === 'avkali' ? <FaAngleDown /> : <FaAngleRight />}</span>
                </span>
              )}
            </div>
            {sidebarIsOpen && openSubmenu === 'avkali' && (
              <ul className="submenu">
                <li className='icc1'><a href="/daily" onClick={handleDaily}><FaClipboardList className='icc' />आजचा पावसाचा तपशिल</a></li>
                <li><a href="/atirikta/A1" onClick={handleA1}><FaCloudSunRain className='icc' />अवकाळी अतिरिक्त माहिती</a></li>
              </ul>
            )}
          </li>
        </ul>
      </div>
    </>
  );
}

export default Sidebar;
