import React, { useEffect, useState, useMemo } from 'react';
import { FaArrowDownWideShort, FaArrowUpWideShort } from "react-icons/fa6";
import { LuArrowDownUp } from "react-icons/lu";
import axios from 'axios';
import { EditOutlined, DeleteOutlined, SaveOutlined, CloseOutlined } from '@ant-design/icons';

const API_URL = 'http://localhost:5000/api/prapatra5'; //  Endpoint
const initialNewEntryState = {
  id: '', taluka: '', date: new Date().toISOString().split('T')[0],
  public: 0, damage: 0, private: 0
};

function P5({ onClose }) {
  const [data, setData] = useState([]);
  const [sortColumn, setSortColumn] = useState('');
  const [sortDirection, setSortDirection] = useState('');
  const [searchText, setSearchText] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [editingRow, setEditingRow] = useState(null);
  const [editedData, setEditedData] = useState({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEntry, setNewEntry] = useState(initialNewEntryState);
  const [loading, setLoading] = useState(false); // Add loading state

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true); // Set loading to true before fetching
    try {
      const response = await axios.get(API_URL);
      setData(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false); // Set loading to false after fetching (success or error)
    }
  };

  const handleDeleteEntry = async (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchData();
      } catch (error) {
        console.error('Error deleting entry:', error);
      }
    }
  };

  const handleEditClick = (row) => {
    setEditingRow(row._id); // Assuming _id for database records
    setEditedData({ ...row });
  };

  const handleCancelEdit = () => {
    setEditingRow(null);
    setEditedData({});
  };

  const handleInputChange = (e, field) => {
    setEditedData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSaveEdit = async () => {
    try {
      await axios.put(`${API_URL}/${editingRow}`, editedData);
      fetchData();
      setEditingRow(null);
      setEditedData({});
    } catch (error) {
      console.error('Error updating data:', error);
    }
  };

  const handleSort = (columnKey) => {
    setSortDirection(prev => (sortColumn === columnKey ? (prev === 'asc' ? 'desc' : 'asc') : 'asc'));
    setSortColumn(columnKey);
  };

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
    setCurrentPage(1);
  };

  const handleEntriesChange = (e) => {
    setEntriesPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const handleNewEntryChange = (e, field) => {
    setNewEntry(prev => ({ ...prev, [field]: e.target.value }));
  };

  const saveNewEntry = async () => {
    try {
      await axios.post(API_URL, newEntry);
      fetchData();
      setShowAddModal(false);
      setNewEntry(initialNewEntryState);
    } catch (error) {
      console.error('Error adding new entry:', error);
    }
  };

  const filteredData = useMemo(() =>
    data.filter(item =>
      Object.values(item).some(val =>
        String(val).toLowerCase().includes(searchText.toLowerCase())
      )
    ), [data, searchText]
  );

  const sortedData = useMemo(() => {
    if (!sortColumn) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];
      return sortDirection === 'asc'
        ? (typeof aVal === 'string' ? aVal.localeCompare(bVal) : aVal - bVal)
        : (typeof aVal === 'string' ? bVal.localeCompare(aVal) : bVal - aVal);
    });
  }, [filteredData, sortColumn, sortDirection]);

  const totalEntries = sortedData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const startIdx = (currentPage - 1) * entriesPerPage;
  const paginatedData = sortedData.slice(startIdx, startIdx + entriesPerPage);

    const columns = [
    { key: 'id', label: 'अ.क्र.' },
    { key: 'taluka', label: 'तालुका' },
    { key: 'date', label: 'दिनांक' },
    { key: 'public', label: 'सार्वजनिक मालमत्तेची संख्या' },
    { key: 'damage', label: 'नुकसानीची रक्कम' },
    { key: 'private', label: 'खाजगी मालमत्तेची संख्या(घरांची पडझड+गुरे+शेती नुकसान)' }
  ];

  const styles = {
    container: { width: '100%', margin: '0 auto', padding: '0px' },
    card: {
      backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '4px',
      overflow: 'hidden', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      borderTop: '3px solid #3c8dbc'
    },
    cardHeader: {
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '10px', fontSize: '18px', color: '#646464'
    },
    closeButton: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' },
    controlsRow: { display: 'flex', justifyContent: 'space-between', margin: '10px', flexWrap: 'wrap' },
    select: { padding: '5px', borderRadius: '4px' },
    searchInput: { padding: '4px 10px' },
    tableWrapper: {
      padding: '10px',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      border: '1px solid #ddd',
      tableLayout: 'fixed'
    },
    th: {
        padding: '10px',
        cursor: 'pointer',
        position: 'relative',
        fontSize: '14px',
        border: '1px solid #ddd',
        backgroundColor: '#f9f9f9',
        textAlign: 'left',
        whiteSpace: 'normal',    
        wordBreak: 'break-word',  
      },
      nowrapTh: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
    td: {
      padding: '10px',
      border: '1px solid #ddd',
      fontSize: '14px',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    pagination: {
      display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', padding: '10px'
    },
    pageButton: { padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' },
    icon: {
      fontSize: '14px',
      marginLeft: '6px',
      verticalAlign: 'middle',
      color: '#3c8dbc'
    },
    // Styles for modal (similar to P1)
    modal: {
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', zIndex: 1000
    },
    modalContent: {
      backgroundColor: '#fff', padding: '20px', borderRadius: '4px',
      width: '80%', maxWidth: '500px', maxHeight: '90vh', overflow: 'auto',
      position: 'relative'
    },
    modalHeader: {
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      marginBottom: '15px', borderBottom: '1px solid #eee', backgroundColor: 'green',
      color: 'white', padding: '0'
    },
    formGroup: { margin: '10px 0' },
    formLabel: { display: 'block', marginBottom: '5px', fontWeight: '500 bold', textAlign: 'left' },
    input: {
      padding: '0 12px', border: '1px solid #ccc' , backgroundImage: 'none', backgroundColor: '#fff', 
      color: '#555', lineHeight: '1.42857143', height: '34px', fontSize: '14px', width: '95%', display: 'block',
    },
    input2: {
      padding: '0 12px', border: '1px solid #ccc' , backgroundImage: 'none', backgroundColor: '#fff', 
      color: '#555', lineHeight: '1.42857143', height: '34px', fontSize: '14px', width: '100%', display: 'block',
    },
    button: { padding: '6px 12px', margin: '5px', borderRadius: '4px', cursor: 'pointer', border: 'none' },
    addButton: { backgroundColor: '#27ae60', color: 'white' },
    closeBtn: { backgroundColor: '#e74c3c', color: 'white' },
    textarea: {
      width: '97%', padding: '8px', minHeight: '100px', resize: 'vertical',
      borderRadius: '4px', border: '1px solid #ddd'
    },
    loadingOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.5)', // Corrected line
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10,
    },
    loadingSpinner: {
      border: '4px solid rgba(255, 255, 255, 0.3)',
      borderTop: '4px solid #fff',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      animation: 'spin 1s linear infinite',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <div>प्रपत्र 5 तपशिल</div>
          {onClose && (
            <button style={styles.closeButton} onClick={onClose} aria-label="Close">×</button>
          )}
        </div>
        <hr />

        {/* Controls */}
        <div style={styles.controlsRow}>
          <div>
            <label>Show </label>
            <select style={styles.select} onChange={handleEntriesChange} value={entriesPerPage}>
              {[10, 25, 50, 100].map(n => <option key={n}>{n}</option>)}
            </select>
            <span> entries</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input
              type="text"
              placeholder="Search"
              style={styles.searchInput}
              value={searchText}
              onChange={handleSearchChange}
            />
             <button
              style={{
                padding: '6px 12px',
                backgroundColor: '#3c8dbc',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
              onClick={() => setShowAddModal(true)}
            >
              + Add
            </button>
          </div>
        </div>

        {/* Table */}
        <div style={styles.tableWrapper}>
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  {columns.map(({ key, label }) => (
                    <th
                      key={key}
                      style={
                        (key === 'public' || key === 'private')
                          ? styles.th // wrap
                          : { ...styles.th, ...styles.nowrapTh } // nowrap for others
                      }
                      onClick={() => handleSort(key)}
                    >
                      <span>{label}</span>
                      {sortColumn === key ? (
                        <span style={styles.icon}>
                          {sortDirection === 'asc' ? <FaArrowUpWideShort /> : <FaArrowDownWideShort />}
                        </span>
                      ) : (
                        <span style={styles.icon}><LuArrowDownUp /></span>
                      )}
                    </th>
                  ))}
                  <th style={{ ...styles.th, ...styles.nowrapTh }}>Update</th>
                </tr>
              </thead>
              <tbody>
                {loading ? ( // Show loading indicator
                  <tr>
                    <td colSpan={columns.length + 1} style={{ textAlign: 'center', padding: '20px' }}>
                      <div style={styles.loadingOverlay}>
                        <div style={styles.loadingSpinner} />
                      </div>
                    </td>
                  </tr>
                ) :  paginatedData.length > 0 ? (
                  paginatedData.map((row, index) => (
                    <tr key={row._id || row.id}>
                      {columns.map(({ key }) => (
                        <td key={key} style={styles.td}>
                          {editingRow === row._id ? (
                            key === 'date' ? (
                              <input
                                type="date"
                                value={editedData[key]?.split('T')[0] || ''}
                                onChange={(e) => handleInputChange(e, key)}
                                style={styles.input}
                              />
                            ) : (
                              <input
                                type="text"
                                value={editedData[key] || ''}
                                onChange={(e) => handleInputChange(e, key)}
                                style={styles.input}
                              />
                            )
                          ) :  key === 'date' ? (
                            new Date(row[key]).toLocaleDateString()
                          ) :  key === 'id' ? (
                             index+1
                          ) : (
                            row[key]
                          )}
                        </td>
                      ))}
                      <td style={styles.td}>
                        {editingRow === row._id ? (
                          <>
                            <button style={{ marginRight: '5px' }} onClick={handleSaveEdit}>
                              <SaveOutlined />
                            </button>
                            <button onClick={handleCancelEdit}>
                              <CloseOutlined />
                            </button>
                          </>
                        ) : (
                          <>
                            <button style={{ marginRight: '5px' }} onClick={() => handleEditClick(row)}>
                              <EditOutlined />
                            </button>
                            <button onClick={() => handleDeleteEntry(row._id)}>
                              <DeleteOutlined />
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length + 1} style={{ textAlign: 'center', padding: '20px' }}>No data available</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div style={styles.pagination}>
          <span>
            Showing {totalEntries === 0 ? 0 : startIdx + 1} to {startIdx + paginatedData.length} of {totalEntries} entries
          </span>
          <div>
            <button
              style={styles.pageButton}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <button
              style={styles.pageButton}
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              Next
            </button>
          </div>
        </div>
      </div>

       {/* Add Modal (similar to P1) */}
      {showAddModal && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h3 style={{ padding: '10px' }}>प्रपत्र 5 चा तपशिल</h3>
              <button
                style={{ ...styles.closeButton, fontSize: '24px', padding: '10px' }}
                onClick={() => setShowAddModal(false)}
              >
                ×
              </button>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>दिनांक</label>
              <input
                type="date"
                style={styles.input}
                value={newEntry.date}
                onChange={(e) => handleNewEntryChange(e, 'date')}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>तालुका</label>
               <select
                style={styles.input2}
                value={newEntry.taluka}
                onChange={(e) => handleNewEntryChange(e, 'taluka')}
              >
                <option value="">तालुका निवडा</option>
                {['करवीर', 'कागल', 'गडहिंग्लज', 'गगनबावडा', 'आजरा', 'चंदगड', 'पन्हाळा', 'भुदरगड', 'शिरोळ', 'राधानगरी', 'हातकणंगले', 'शाहूवाडी'].map(taluka => (
                  <option key={taluka} value={taluka}>{taluka}</option>
                ))}
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>सार्वजनिक मालमत्तेची संख्या</label>
              <input
                type="number"
                style={styles.input}
                value={newEntry.public}
                onChange={(e) => handleNewEntryChange(e, 'public')}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>नुकसानीची रक्कम</label>
              <input
                type="number"
                style={styles.input}
                value={newEntry.damage}
                onChange={(e) => handleNewEntryChange(e, 'damage')}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>खाजगी मालमत्तेची संख्या(घरांची पडझड+गुरे+शेती नुकसान)</label>
              <input
                type="number"
                style={styles.input}
                value={newEntry.private}
                onChange={(e) => handleNewEntryChange(e, 'private')}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button
                style={{ ...styles.button, ...styles.closeBtn }}
                onClick={() => setShowAddModal(false)}
              >
                Close
              </button>
              <button
                style={{ ...styles.button, ...styles.addButton }}
                onClick={saveNewEntry}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default P5;
