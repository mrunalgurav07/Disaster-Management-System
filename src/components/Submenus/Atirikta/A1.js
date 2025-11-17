import React, { useState } from 'react';
import { FaArrowDownWideShort, FaArrowUpWideShort } from "react-icons/fa6";
import { LuArrowDownUp } from "react-icons/lu";

// Sample data
const sampleData = [
  { id: 1, taluka: 'Karveer', date: '2024-06-01', public: 5, damage: 10, private: 12, other:25 },
  { id: 2, taluka: 'Shirol', date: '2024-06-02', public: 2, damage: 3, private: 4, other:2  },
  { id: 3, taluka: 'Hatkanangale', date: '2024-06-03', public: 10, damage: 7, private: 20, other:28  },
  { id: 4, taluka: 'Ajara', date: '2024-06-04', public: 1, damage: 15, private: 2, other:22  },
];

function A1({ onClose }) {
  const [sortColumn, setSortColumn] = useState('');
  const [sortDirection, setSortDirection] = useState('');
  const [searchText, setSearchText] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const sortedData = [...sampleData].sort((a, b) => {
    if (!sortColumn) return 0;
    const aValue = a[sortColumn];
    const bValue = b[sortColumn];
    if (typeof aValue === 'string') {
      return sortDirection === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
  });

  const filteredData = sortedData.filter((item) =>
    Object.values(item).some(val =>
      String(val).toLowerCase().includes(searchText.toLowerCase())
    )
  );

  const totalEntries = filteredData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const startIdx = (currentPage - 1) * entriesPerPage;
  const paginatedData = filteredData.slice(startIdx, startIdx + entriesPerPage);

  const handleSort = (columnKey) => {
    if (sortColumn === columnKey) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(columnKey);
      setSortDirection('asc');
    }
  };

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
    setCurrentPage(1);
  };

  const handleEntriesChange = (e) => {
    setEntriesPerPage(parseInt(e.target.value));
    setCurrentPage(1);
  };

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
    searchInput: { padding: '5px 10px', borderRadius: '3px' },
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
    color: '#3c8dbc',
    display: 'inline-block',
    verticalAlign: 'middle'
  },

  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <div>प्रपत्र अतिरिक्त माहिती</div>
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
          <div>
            <input
              type="text"
              placeholder="Search"
              style={styles.searchInput}
              value={searchText}
              onChange={handleSearchChange}
            />
          </div>
        </div>

        {/* Table */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                {[
                  { key: 'id', label: 'अ.क्र.' },
                  { key: 'taluka', label: 'तालुका' },
                  { key: 'date', label: 'दिनांक' },
                  { key: 'public', label: 'गावांचे नाव' },
                  { key: 'damage', label: 'माहिती' },
                  { key: 'private', label: 'नुकसानीची रक्कम' } 		

                ].map(({ key, label }) => (
                  <th
                    key={key}
                    style={
                      (key === 'public' || key === 'private')
                        ? styles.th   // wrap
                        : {...styles.th, ...styles.nowrapTh}  // nowrap for others
                    }
                    onClick={() => handleSort(key)}
                  >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        {label}
                        {sortColumn === key ? (
                          sortDirection === 'asc' ? <FaArrowUpWideShort style={styles.icon} /> : <FaArrowDownWideShort style={styles.icon} />
                        ) : (
                          <LuArrowDownUp style={styles.icon} />
                        )}
                  </span>

                  </th>
                ))}
                <th style={{...styles.th, ...styles.nowrapTh}}>Update</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map(row => (
                  <tr key={row.id}>
                    <td style={styles.td}>{row.id}</td>
                    <td style={styles.td}>{row.taluka}</td>
                    <td style={styles.td}>{row.date}</td>
                    <td style={styles.td}>{row.public}</td>
                    <td style={styles.td}>{row.damage}</td>
                    <td style={styles.td}>{row.private}</td>
                    <td style={styles.td}><button>✏️</button></td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>No data available</td>
                </tr>
              )}
            </tbody>
          </table>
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
    </div>
  );
}

export default A1;
