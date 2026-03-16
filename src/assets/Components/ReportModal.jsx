import React, { useState, useRef } from 'react';

const ReportModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        category: '',
        location: '',
        problem: '',
        image: null
    });
    
    const [preview, setPreview] = useState(null);
    const fileInputRef = useRef(null);

    if (!isOpen) return null;

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, image: file });
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleDropZoneClick = () => {
        fileInputRef.current.click();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submission Data:", formData);
        alert("Report Submitted Successfully!");
        setPreview(null);
        onClose();
    };

    return (
        <div className="report-overlay">
            <div className="report-modal-box">
                <div className="report-header">
                    <h2>Submit your Report</h2>
                    <button className="close-x" onClick={onClose}>&times;</button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form-content">
                    <div className="field-group">
                        <label>Enter your name:</label>
                        <input
                            type="text"
                            required
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="field-group">
                        <label>Enter your email address:</label>
                        <input
                            type="email"
                            required
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div className="field-group">
                        <label>Complaint Category:</label>
                        <select
                            className="modal-select"
                            required
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                            <option value="" disabled>Select a category</option>
                            <option value="Water Issues">Water Issues</option>
                            <option value="Bad Road Conditions">Bad Road Conditions</option>
                            <option value="Public Transport">Public Transport</option>
                            <option value="Open Dumping">Open Dumping</option>
                        </select>
                    </div>

                    <div className="field-group">
                        <label>Enter Location (Area/Street):</label>
                        <input
                            type="text"
                            placeholder="e.g. MG Road, Near Central Park"
                            required
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        />
                    </div>

                    <div className="field-group">
                        <label>Describe the problem:</label>
                        <textarea
                            rows="3"
                            required
                            onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                        />
                    </div>

                    <div className="field-group">
                        <label>Upload a photo (Evidence):</label>
                        
                        <input 
                            type="file" 
                            accept="image/*" 
                            ref={fileInputRef} 
                            style={{ display: 'none' }} 
                            onChange={handleImageChange}
                        />

                        {/* Interactive Zone with only an Arrow */}
                        <div 
                            className={`drop-zone ${preview ? 'has-preview' : ''}`} 
                            onClick={handleDropZoneClick}
                            style={{ 
                                cursor: 'pointer', 
                                overflow: 'hidden',
                                border: '2px dashed #00592E',
                                borderRadius: '12px',
                                height: '100px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            {preview ? (
                                <img 
                                    src={preview} 
                                    alt="Preview" 
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                />
                            ) : (
                                <span style={{ fontSize: '32px', color: '#00592E' }}>↓</span>
                            )}
                        </div>
                    </div>

                    <button type="submit" className="submit-form-btn">Submit Report</button>
                </form>
            </div>
        </div>
    );
};

export default ReportModal;