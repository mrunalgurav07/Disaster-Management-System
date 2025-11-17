import React, { useEffect, useState, useMemo } from 'react';
import { FaArrowDownWideShort, FaArrowUpWideShort } from "react-icons/fa6";
import { LuArrowDownUp } from "react-icons/lu";
import axios from 'axios';
import { EditOutlined, DeleteOutlined, SaveOutlined, CloseOutlined } from '@ant-design/icons';
import * as XLSX from 'xlsx'; // Import xlsx library
import { saveAs } from 'file-saver'; // Import file-saver library

const API_URL = 'http://localhost:5000/api/dailyrain'; // Your API endpoint for Daily Rainfall
const initialNewEntryState = {
    id: '', // This will likely be _id from DB, but keeping for consistency if you use it otherwise
    year: new Date().getFullYear(),
    date: new Date().toISOString().split('T')[0],
    taluka: '',
    mandal: '',
    rainfall: 0,
};

function Daily({ onClose }) {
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
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await axios.get(API_URL);
            setData(response.data);
        } catch (error) {
            console.error('Error fetching daily rainfall data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteEntry = async (id) => {
        if (window.confirm('Are you sure you want to delete this entry?')) {
            try {
                await axios.delete(`${API_URL}/${id}`);
                fetchData(); // Re-fetch data after successful deletion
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
            fetchData(); // Re-fetch data after successful update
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
        setCurrentPage(1); // Reset to first page on new search
    };

    const handleEntriesChange = (e) => {
        setEntriesPerPage(Number(e.target.value));
        setCurrentPage(1); // Reset to first page when entries per page changes
    };

    const handleNewEntryChange = (e, field) => {
        setNewEntry(prev => ({ ...prev, [field]: e.target.value }));
    };

    const saveNewEntry = async () => {
        try {
            await axios.post(API_URL, newEntry);
            fetchData(); // Re-fetch data after successful addition
            setShowAddModal(false);
            setNewEntry(initialNewEntryState); // Reset form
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

            // Handle numerical and string sorting
            if (typeof aVal === 'string' && typeof bVal === 'string') {
                return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
            } else {
                return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
            }
        });
    }, [filteredData, sortColumn, sortDirection]);

    const totalEntries = sortedData.length;
    const totalPages = Math.ceil(totalEntries / entriesPerPage);
    const startIdx = (currentPage - 1) * entriesPerPage;
    const paginatedData = sortedData.slice(startIdx, startIdx + entriesPerPage);

    const columns = [
        { key: 'id', label: 'अ.क्र.' }, // Using id as serial number, _id from DB is for internal use
        { key: 'year', label: 'वर्ष' },
        { key: 'date', label: 'दिनांक' },
        { key: 'taluka', label: 'तालुका' },
        { key: 'mandal', label: 'महानगरपालिका/नगरपालिका' }, // Assuming 'Mandal' corresponds to this
        { key: 'rainfall', label: 'पाऊस (मि.मी.)' },
    ];

    const talukaOptions = [
        'करवीर', 'कागल', 'गडहिंग्लज', 'गगनबावडा', 'आजरा', 'चंदगड', 'पन्हाळा',
        'भुदरगड', 'शिरोळ', 'राधानगरी', 'हातकणंगले', 'शाहूवाडी'
    ];
    // Example mandals (you might fetch these dynamically or have a more comprehensive list)
    const mandalOptions = {
        'करवीर': ['कोल्हापूर शहर', 'करवीर ग्रामीण'],
        'कागल': ['कागल', 'मुरगूड'],
        'गडहिंग्लज': ['गडहिंग्लज', 'आजरा'],
        'गगनबावडा': ['गगनबावडा'],
        'आजरा': ['आजरा', 'आंबोली'],
        'चंदगड': ['चंदगड', 'शिनोळी'],
        'पन्हाळा': ['पन्हाळा', 'वारणानगर'],
        'भुदरगड': ['गारगोटी', 'राधानगरी'],
        'शिरोळ': ['शिरोळ', 'जयसिंगपूर'],
        'राधानगरी': ['राधानगरी', 'कळे'],
        'हातकणंगले': ['हातकणंगले', 'इचलकरंजी'],
        'शाहूवाडी': ['शाहूवाडी', 'बांबवडे']
    };

    // --- New Export Function ---
    const exportToExcel = () => {
        const dataToExport = sortedData.map((row, index) => ({
            'अ.क्र.': index + 1,
            'वर्ष': row.year,
            'दिनांक': new Date(row.date).toLocaleDateString('en-GB'), // Format date for Excel
            'तालुका': row.taluka,
            'महानगरपालिका/नगरपालिका': row.mandal,
            'पाऊस (मि.मी.)': row.rainfall,
        }));

        const worksheet = XLSX.utils.json_to_sheet(dataToExport);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Daily Rainfall");

        // Generate a filename with a timestamp
        const date = new Date();
        const filename = `Daily_Rainfall_${date.getFullYear()}_${(date.getMonth() + 1).toString().padStart(2, '0')}_${date.getDate().toString().padStart(2, '0')}.xlsx`;

        XLSX.writeFile(workbook, filename);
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
            padding: '10px', fontSize: '18px', color: '#646464', fontWeight: '400',
        },
        closeButton: { background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#646464' },
        controlsRow: { display: 'flex', justifyContent: 'space-between', margin: '10px', flexWrap: 'wrap' },
        leftControls: { display: 'flex', alignItems: 'center', gap: '8px' },
        rightControls: { display: 'flex', alignItems: 'center', gap: '8px' },
        select: { padding: '5px', borderRadius: '4px', border: '1px solid #ccc' },
        searchInput: { padding: '4px 10px', borderRadius: '4px', border: '1px solid #ccc' },
        button: { padding: '6px 12px', margin: '5px', borderRadius: '4px', cursor: 'pointer', border: 'none' },
        addButton: { backgroundColor: '#27ae60', color: 'white' },
        exportButton: { backgroundColor: '#3c8dbc', color: 'white' },
        tableWrapper: {
            padding: '10px',
            overflowX: 'auto', // Enable horizontal scrolling for the table
        },
        table: {
            width: '100%',
            borderCollapse: 'collapse',
            border: '1px solid #ddd',
            tableLayout: 'fixed' // Ensures column widths are respected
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
        pageButton: { padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', border: '1px solid #ccc', backgroundColor: '#f1f1f1' },
        icon: {
            fontSize: '14px',
            marginLeft: '6px',
            verticalAlign: 'middle',
            color: '#3c8dbc'
        },
        // Styles for modal (mostly copied from P6)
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
            marginBottom: '15px', borderBottom: '1px solid #eee', backgroundColor: '#00a65a',
            color: 'white', padding: '0'
        },
        formGroup: { margin: '10px 0' },
        formLabel: { display: 'block', marginBottom: '5px', fontWeight: 'bold', textAlign: 'left' },
        input: {
            padding: '0 12px', border: '1px solid #ccc', backgroundImage: 'none', backgroundColor: '#fff',
            color: '#555', lineHeight: '1.42857143', height: '34px', fontSize: '14px', width: '95%', display: 'block',
        },
        input2: { // Used for select elements
            padding: '0 12px', border: '1px solid #ccc', backgroundImage: 'none', backgroundColor: '#fff',
            color: '#555', lineHeight: '1.42857143', height: '34px', fontSize: '14px', width: '100%', display: 'block',
        },
        closeBtn: { backgroundColor: '#e74c3c', color: 'white' },
        loadingOverlay: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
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
            '@keyframes spin': {
                '0%': { transform: 'rotate(0deg)' },
                '100%': { transform: 'rotate(360deg)' },
            },
        },
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.cardHeader}>
                    <div>दैनंदिन पावसाचा तपशील</div>
                    {onClose && (
                        <button style={styles.closeButton} onClick={onClose} aria-label="Close">
                            ×
                        </button>
                    )}
                </div>
                <hr />

                {/* Controls */}
                <div style={styles.controlsRow}>
                    <div style={styles.leftControls}>
                        <label>Show </label>
                        <select style={styles.select} onChange={handleEntriesChange} value={entriesPerPage}>
                            {[10, 25, 50, 100].map(n => <option key={n}>{n}</option>)}
                        </select>
                        <span> entries</span>
                    </div>

                    <div style={styles.rightControls}>
                        <input
                            type="text"
                            placeholder="Search"
                            style={styles.searchInput}
                            value={searchText}
                            onChange={handleSearchChange}
                        />
                        <button style={{ ...styles.button, ...styles.addButton }} onClick={() => setShowAddModal(true)} >+ Add</button>
                        <button style={{ ...styles.button, ...styles.exportButton }} onClick={exportToExcel} >Export</button> {/* Changed onClick here */}
                    </div>
                </div>

                {/* Table */}
                <div style={styles.tableWrapper}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                {columns.map(({ key, label }) => (
                                    <th
                                        key={key}
                                        style={
                                            (key === 'mandal' || key === 'rainfall')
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
                            {loading ? (
                                <tr>
                                    <td colSpan={columns.length + 1} style={{ textAlign: 'center', padding: '20px' }}>
                                        <div style={styles.loadingOverlay}>
                                            <div style={styles.loadingSpinner} />
                                        </div>
                                    </td>
                                </tr>
                            ) : paginatedData.length > 0 ? (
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
                                                    ) : key === 'taluka' ? (
                                                        <select
                                                            value={editedData[key] || ''}
                                                            onChange={(e) => handleInputChange(e, key)}
                                                            style={styles.input}
                                                        >
                                                            <option value="">तालुका निवडा</option>
                                                            {talukaOptions.map(taluka => (
                                                                <option key={taluka} value={taluka}>{taluka}</option>
                                                            ))}
                                                        </select>
                                                    ) : key === 'mandal' ? (
                                                        <select
                                                            value={editedData[key] || ''}
                                                            onChange={(e) => handleInputChange(e, key)}
                                                            style={styles.input}
                                                            disabled={!editedData.taluka} // Disable if no taluka is selected
                                                        >
                                                            <option value="">महानगरपालिका/नगरपालिका निवडा</option>
                                                            {editedData.taluka && mandalOptions[editedData.taluka]?.map(mandal => (
                                                                <option key={mandal} value={mandal}>{mandal}</option>
                                                            ))}
                                                        </select>
                                                    ) : (
                                                        <input
                                                            type={['year', 'rainfall'].includes(key) ? 'number' : 'text'}
                                                            value={editedData[key] || ''}
                                                            onChange={(e) => handleInputChange(e, key)}
                                                            style={styles.input}
                                                        />
                                                    )
                                                ) : key === 'date' ? (
                                                    new Date(row[key]).toLocaleDateString()
                                                ) : key === 'id' ? (
                                                    startIdx + index + 1 // Dynamic serial number based on pagination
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

            {/* Add Modal */}
            {showAddModal && (
                <div style={styles.modal}>
                    <div style={styles.modalContent}>
                        <div style={styles.modalHeader}>
                            <h3 style={{ padding: '10px' }}>दैनंदिन पावसाचा तपशील जोडा</h3>
                            <button
                                style={{ ...styles.closeButton, fontSize: '24px', padding: '10px', color: 'white' }}
                                onClick={() => setShowAddModal(false)}
                            >
                                ×
                            </button>
                        </div>

                        <div style={styles.formGroup}>
                            <label style={styles.formLabel}>वर्ष</label>
                            <input
                                type="number"
                                style={styles.input}
                                value={newEntry.year}
                                onChange={(e) => handleNewEntryChange(e, 'year')}
                            />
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
                                onChange={(e) => {
                                    handleNewEntryChange(e, 'taluka');
                                    setNewEntry(prev => ({ ...prev, mandal: '' })); // Reset mandal when taluka changes
                                }}
                            >
                                <option value="">तालुका निवडा</option>
                                {talukaOptions.map(taluka => (
                                    <option key={taluka} value={taluka}>{taluka}</option>
                                ))}
                            </select>
                        </div>

                        <div style={styles.formGroup}>
                            <label style={styles.formLabel}>महानगरपालिका/नगरपालिका</label>
                            <select
                                style={styles.input2}
                                value={newEntry.mandal}
                                onChange={(e) => handleNewEntryChange(e, 'mandal')}
                                disabled={!newEntry.taluka} // Disable if no taluka is selected
                            >
                                <option value="">महानगरपालिका/नगरपालिका निवडा</option>
                                {newEntry.taluka && mandalOptions[newEntry.taluka]?.map(mandal => (
                                    <option key={mandal} value={mandal}>{mandal}</option>
                                ))}
                            </select>
                        </div>

                        <div style={styles.formGroup}>
                            <label style={styles.formLabel}>पाऊस (मि.मी.)</label>
                            <input
                                type="number"
                                style={styles.input}
                                value={newEntry.rainfall}
                                onChange={(e) => handleNewEntryChange(e, 'rainfall')}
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

export default Daily;