import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Profile() {
  const [formData, setFormData] = useState({
    username: '',
    tehsil: '',
    fname: '',
    mname: '',
    lname: '',
    mobile1: '',
    mobile2: '',
    mobile3: '',
    email: '',
  });

  const [hoveredBtn, setHoveredBtn] = useState(null);
  const username = 'kagal'; // default user to fetch profile

  // Fetch profile on mount
  useEffect(() => {
    axios.get(`http://localhost:5000/api/profile/${username}`)
      .then((res) => setFormData(res.data))
      .catch((err) => console.error('Error fetching profile:', err));
  }, []);

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submit to update profile
  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/api/profile/${username}`, formData)
      .then(() => alert('Profile updated successfully!'))
      .catch((err) => {
        console.error('Error updating profile:', err);
        alert('Error updating profile');
      });
  };

  // Reset form to blank values (except read-only)
  const handleReset = () => {
    setFormData((prev) => ({
      ...prev,
      fname: '',
      mname: '',
      lname: '',
      mobile1: '',
      mobile2: '',
      mobile3: '',
      email: '',
    }));
  };

  const styles = {
    container: {
      width: 'auto',
      maxWidth: '600px',
      margin: '0',
      fontFamily: 'Segoe UI, sans-serif',
      paddingBottom: '30px',
    },
    card: {
      backgroundColor: '#fff',
      padding: '16px',
      borderRadius: '4px',
      border: '1px solid #ddd',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      borderTop: '3px solid #3c8dbc',
    },
    cardHeader: {
      color: '#646464',
      fontSize: '18px',
      textAlign: 'start',
      fontWeight: '400',
    },
    cardBody: {
      padding: '5px',
    },
    formGroup: {
      marginBottom: '15px',
    },
    label: {
      display: 'block',
      marginBottom: '6px',
      fontWeight: '500',
      textAlign: 'start',
    },
    input: {
      width: '95%',
      padding: '10px',
      border: '1px solid #ccc',
      borderRadius: '2px',
      fontSize: '14px',
      color: '#5f5f5f',
    },
    readOnlyInput: {
      backgroundColor: '#eee',
    },
    buttonGroup: {
      display: 'flex',
      gap: '9px',
    },
    button: {
      padding: '10px 20px',
      fontSize: '14px',
      cursor: 'pointer',
      border: 'none',
      borderRadius: '4px',
      color: 'white',
      marginTop: '10px',
      transition: 'background-color 0.3s ease, transform 0.2s ease',
    },
    successBtn: {
      backgroundColor: hoveredBtn === 'submit' ? '#1d8f4c' : '#00a65a',
    },
    warningBtn: {
      backgroundColor: hoveredBtn === 'reset' ? '#d88d16' : '#f39c12',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.cardHeader}>Admin Profile Update</div>
        <hr />
        <div style={styles.cardBody}>
          <form onSubmit={handleSubmit}>
            {['username', 'tehsil'].map((field) => (
              <div style={styles.formGroup} key={field}>
                <label style={styles.label}>{field === 'username' ? 'Username' : 'Tehsil'}</label>
                <input
                  type="text"
                  name={field}
                  value={formData[field]}
                  readOnly
                  style={{ ...styles.input, ...styles.readOnlyInput }}
                />
              </div>
            ))}

            {[
              { name: 'fname', label: 'Enter First Name' },
              { name: 'mname', label: 'Enter Middle Name' },
              { name: 'lname', label: 'Enter Last Name' },
              { name: 'mobile1', label: 'Mobile Number 1', type: 'tel' },
              { name: 'mobile2', label: 'Mobile Number 2', type: 'tel' },
              { name: 'mobile3', label: 'Mobile Number 3', type: 'tel' },
              { name: 'email', label: 'Email', type: 'email' },
            ].map(({ name, label, type = 'text' }) => (
              <div style={styles.formGroup} key={name}>
                <label style={styles.label}>{label}</label>
                <input
                  type={type}
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  style={styles.input}
                  required
                />
              </div>
            ))}

            <div style={styles.buttonGroup}>
              <button
                type="submit"
                onMouseEnter={() => setHoveredBtn('submit')}
                onMouseLeave={() => setHoveredBtn(null)}
                style={{ ...styles.button, ...styles.successBtn }}
              >
                Update
              </button>
              <button
                type="button"
                onClick={handleReset}
                onMouseEnter={() => setHoveredBtn('reset')}
                onMouseLeave={() => setHoveredBtn(null)}
                style={{ ...styles.button, ...styles.warningBtn }}
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
