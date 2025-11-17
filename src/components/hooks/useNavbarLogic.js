import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const useNavbarLogic = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const handleSignOut = () => {
    localStorage.clear();
    navigate("/LoginForm");
  };

  const handlePassword = () => {
    localStorage.clear();
    navigate("/ChangePassword");
  };

  const handleProfile  = () => {
    localStorage.clear();
    navigate("/Profile");
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    // Cleanup
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  return {
    dropdownOpen,
    toggleDropdown,
    handleSignOut,
    sidebarOpen,
    toggleSidebar,
    handlePassword,
    handleProfile,
    dropdownRef,
  };
};

export default useNavbarLogic;
