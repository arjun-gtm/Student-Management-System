import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
    const [students, setStudents] = useState([]);
    const [stats, setStats] = useState({ totalStudents: 0, courseStats: [] });
    const [loading, setLoading] = useState(false);
    const { token } = useContext(AuthContext);

    // Note: API now uses port 4000
    const API_URL = 'http://localhost:4000/api/students';

    const fetchStudents = async (search = '', page = 1) => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_URL}?search=${search}&page=${page}`);
            setStudents(res.data.students);
            return res.data;
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const res = await axios.get(`${API_URL}/dashboard/stats`);
            setStats(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const addStudent = async (studentData) => {
        try {
            await axios.post(API_URL, studentData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchStudents();
            fetchStats();
            return { success: true };
        } catch (err) {
            return { success: false, msg: err.response?.data?.msg || 'Error adding student' };
        }
    };

    const updateStudent = async (id, studentData) => {
        try {
            await axios.put(`${API_URL}/${id}`, studentData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchStudents();
            return { success: true };
        } catch (err) {
            return { success: false, msg: err.response?.data?.msg || 'Error updating student' };
        }
    };

    const deleteStudent = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchStudents();
            fetchStats();
            return { success: true };
        } catch (err) {
            return { success: false, msg: err.response?.data?.msg || 'Error deleting student' };
        }
    };

    return (
        <StudentContext.Provider value={{
            students,
            stats,
            loading,
            fetchStudents,
            fetchStats,
            addStudent,
            updateStudent,
            deleteStudent
        }}>
            {children}
        </StudentContext.Provider>
    );
};
