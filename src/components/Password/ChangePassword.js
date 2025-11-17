import React, { useState } from 'react';

function ChangePassword() {
  const [password, setPassword] = useState('');
  const [retypePassword, setRetypePassword] = useState('');
  const [isSubmitHovered, setIsSubmitHovered] = useState(false);
  const [isResetHovered, setIsResetHovered] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== retypePassword) {
      alert('Passwords do not match');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/change-password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: 'user1', // Replace with actual logged-in username if using context or localStorage
          newPassword: password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(data.message || 'Password changed successfully!');
        handleReset(); // Clear form
      } else {
        alert(data.message || 'Failed to change password');
      }
    } catch (err) {
      alert('Server error');
      console.error(err);
    }
  };

  const handleReset = () => {
    setPassword('');
    setRetypePassword('');
  };

  const styles = {
    container: {
      width: 'auto',
      maxWidth: '600px',
      margin: '0',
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
    },
    buttonGroup: {
      display: 'flex',
      gap: '9px',
      marginTop: '10px',
    },
    button: {
      padding: '10px 20px',
      fontSize: '14px',
      cursor: 'pointer',
      border: 'none',
      borderRadius: '4px',
      color: 'white',
    },
    submitBtn: {
      backgroundColor: isSubmitHovered ? '#1d8f4c' : '#00a65a',
    },
    resetBtn: {
      backgroundColor: isResetHovered ? '#d88d16' : '#f39c12',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.cardHeader}>Change Password</div>
        <hr />
        <div style={styles.cardBody}>
          <form onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                required
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Re-type Password</label>
              <input
                type="password"
                value={retypePassword}
                onChange={(e) => setRetypePassword(e.target.value)}
                placeholder="Enter Re-type Password"
                required
                style={styles.input}
              />
            </div>

            <div style={styles.buttonGroup}>
              <button
                type="submit"
                onMouseEnter={() => setIsSubmitHovered(true)}
                onMouseLeave={() => setIsSubmitHovered(false)}
                style={{ ...styles.button, ...styles.submitBtn }}
              >
                Submit
              </button>
              <button
                type="button"
                onClick={handleReset}
                onMouseEnter={() => setIsResetHovered(true)}
                onMouseLeave={() => setIsResetHovered(false)}
                style={{ ...styles.button, ...styles.resetBtn }}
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

export default ChangePassword;
