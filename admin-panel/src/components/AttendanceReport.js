import React, { useState, useEffect } from 'react';
import { attendanceAPI } from '../services/api';
import './AttendanceReport.css';

const AttendanceReport = () => {
    const [attendanceRecords, setAttendanceRecords] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({
        startDate: '',
        endDate: '',
        userId: ''
    });

    useEffect(() => {
        fetchAttendance();
    }, []);

    const fetchAttendance = async () => {
        setLoading(true);
        setError('');

        try {
            const params = {};
            if (filters.startDate) params.startDate = filters.startDate;
            if (filters.endDate) params.endDate = filters.endDate;
            if (filters.userId) params.userId = filters.userId;

            const response = await attendanceAPI.getReport(params);

            if (response.data.success) {
                setAttendanceRecords(response.data.attendance);
            }
        } catch (err) {
            setError('Failed to load attendance records');
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const applyFilters = () => {
        fetchAttendance();
    };

    const clearFilters = () => {
        setFilters({
            startDate: '',
            endDate: '',
            userId: ''
        });
        setTimeout(() => {
            fetchAttendance();
        }, 100);
    };

    const exportToCSV = () => {
        if (attendanceRecords.length === 0) return;

        const headers = ['Name', 'Roll Number', 'Email', 'Date', 'Time', 'Confidence Score'];
        const rows = attendanceRecords.map(record => [
            record.name,
            record.rollNumber,
            record.email,
            record.date,
            record.time,
            (record.confidenceScore * 100).toFixed(1) + '%'
        ]);

        let csv = headers.join(',') + '\n';
        rows.forEach(row => {
            csv += row.join(',') + '\n';
        });

        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `attendance_report_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
    };

    return (
        <div className="attendance-report-container">
            <div className="report-header">
                <h2>📊 Attendance Report</h2>
                <button onClick={exportToCSV} className="export-button" disabled={attendanceRecords.length === 0}>
                    📥 Export CSV
                </button>
            </div>

            <div className="filters-section">
                <div className="filter-group">
                    <label>Start Date</label>
                    <input
                        type="date"
                        name="startDate"
                        value={filters.startDate}
                        onChange={handleFilterChange}
                    />
                </div>

                <div className="filter-group">
                    <label>End Date</label>
                    <input
                        type="date"
                        name="endDate"
                        value={filters.endDate}
                        onChange={handleFilterChange}
                    />
                </div>

                <div className="filter-actions">
                    <button onClick={applyFilters} className="apply-button">
                        Apply
                    </button>
                    <button onClick={clearFilters} className="clear-button">
                        Clear
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="report-loading">
                    <div className="spinner"></div>
                    <p>Loading attendance records...</p>
                </div>
            ) : error ? (
                <div className="report-error">
                    <p>❌ {error}</p>
                    <button onClick={fetchAttendance} className="retry-button">
                        Retry
                    </button>
                </div>
            ) : attendanceRecords.length === 0 ? (
                <div className="no-records">
                    <p>No attendance records found</p>
                </div>
            ) : (
                <>
                    <div className="stats-cards">
                        <div className="stat-card">
                            <h3>{attendanceRecords.length}</h3>
                            <p>Total Records</p>
                        </div>
                        <div className="stat-card">
                            <h3>{new Set(attendanceRecords.map(r => r.rollNumber)).size}</h3>
                            <p>Unique Students</p>
                        </div>
                        <div className="stat-card">
                            <h3>{new Set(attendanceRecords.map(r => r.date)).size}</h3>
                            <p>Days Tracked</p>
                        </div>
                    </div>

                    <div className="table-wrapper">
                        <table className="report-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Roll Number</th>
                                    <th>Email</th>
                                    <th>Date</th>
                                    <th>Time</th>
                                    <th>Confidence</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {attendanceRecords.map((record, index) => (
                                    <tr key={index}>
                                        <td className="name">{record.name}</td>
                                        <td className="roll">{record.rollNumber}</td>
                                        <td className="email">{record.email}</td>
                                        <td className="date">{record.date}</td>
                                        <td className="time">{record.time}</td>
                                        <td className="confidence">
                                            <span className="confidence-badge">
                                                {(record.confidenceScore * 100).toFixed(1)}%
                                            </span>
                                        </td>
                                        <td>
                                            <span className="status-badge present">
                                                {record.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
};

export default AttendanceReport;
