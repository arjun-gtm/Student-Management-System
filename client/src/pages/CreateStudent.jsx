import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { StudentContext } from '../context/StudentContext';
import { AuthContext } from '../context/AuthContext';
import { ArrowLeft, Upload, Save } from 'lucide-react';
import axios from 'axios';

const CreateStudent = () => {
    const { addStudent } = useContext(StudentContext);
    const { token } = useContext(AuthContext);
    const navigate = useNavigate();
    const [uploading, setUploading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: '',
        course: '',
        profilePic: ''
    });

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        const uploadFormData = new FormData();
        uploadFormData.append('image', file);

        setUploading(true);
        try {
            const res = await axios.post('http://localhost:4000/api/students/upload', uploadFormData, {
                headers: { 
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`
                }
            });
            setFormData({ ...formData, profilePic: res.data.imageUrl });
        } catch (err) {
            console.error("Upload failed", err);
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await addStudent(formData);
        if (res.success) {
            navigate('/students');
        } else {
            alert(res.msg);
        }
    };

    return (
        <div className="py-8 max-w-2xl mx-auto">
            <button 
                onClick={() => navigate('/students')}
                className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-6"
            >
                <ArrowLeft size={20} />
                <span>Back to Students</span>
            </button>

            <div className="card shadow-xl p-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 font-sans">Register New Student</h1>
                    <p className="text-slate-500 mt-2">Enter the student's information to enroll them in the system.</p>
                </header>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
                            <input 
                                type="text" 
                                className="input"
                                placeholder="John Doe"
                                value={formData.name} 
                                onChange={(e) => setFormData({...formData, name: e.target.value})} 
                                required 
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
                            <input 
                                type="email" 
                                className="input"
                                placeholder="john@example.com"
                                value={formData.email} 
                                onChange={(e) => setFormData({...formData, email: e.target.value})} 
                                required 
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-left">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Age</label>
                                <input 
                                    type="number" 
                                    className="input"
                                    placeholder="20"
                                    value={formData.age} 
                                    onChange={(e) => setFormData({...formData, age: e.target.value})} 
                                    required 
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Course</label>
                                <select 
                                    className="input"
                                    value={formData.course} 
                                    onChange={(e) => setFormData({...formData, course: e.target.value})} 
                                    required
                                >
                                    <option value="">Select Course...</option>
                                    <option value="Computer Science">Computer Science</option>
                                    <option value="Business Administration">Business Administration</option>
                                    <option value="Graphic Design">Graphic Design</option>
                                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                                    <option value="Medicine">Medicine</option>
                                </select>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100">
                            <label className="block text-sm font-semibold text-slate-700 mb-4">Profile Image</label>
                            <div className="flex items-center gap-6">
                                <div className="w-24 h-24 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
                                    {formData.profilePic ? (
                                        <img src={formData.profilePic} className="w-full h-full object-cover" alt="Preview" />
                                    ) : (
                                        <Upload className="text-slate-300" size={32} />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <label className="inline-flex cursor-pointer px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-bold text-slate-700 transition-colors">
                                        {uploading ? 'Processing...' : 'Choose File'}
                                        <input type="file" onChange={handleFileUpload} className="hidden" disabled={uploading} />
                                    </label>
                                    <p className="text-xs text-slate-400 mt-2">Recommended: Square image, max 2MB</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button type="submit" className="w-full btn-primary py-3 py-4 mt-4" disabled={uploading}>
                        <Save size={20} />
                        <span>Save Student Profile</span>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateStudent;
