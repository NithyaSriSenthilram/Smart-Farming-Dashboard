import React, { useState, useEffect } from 'react';
import axios from 'axios';

function CropsSection({ farms }) {
    const [crops, setCrops] = useState([]);

    // Helper function to convert Decimal128 to number
    const getNumericValue = (value) => {
        if (!value) return null;
        if (typeof value === 'number') return value;
        if (typeof value === 'string') return parseFloat(value);
        if (value.$numberDecimal) return parseFloat(value.$numberDecimal);
        if (typeof value === 'object' && value.toString) {
            const str = value.toString();
            return str === '[object Object]' ? null : parseFloat(str);
        }
        return null;
    };
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingCrop, setEditingCrop] = useState(null);
    const [formData, setFormData] = useState({
        cropName: '',
        plantingDate: '',
        harvestDate: '',
        expectedYield: '',
        farm: ''
    });

    useEffect(() => {
        fetchCrops();
    }, []);

    const fetchCrops = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: { 'x-auth-token': token }
            };
            const response = await axios.get('http://localhost:5000/api/crops', config);
            setCrops(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching crops:', error);
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: { 'x-auth-token': token }
            };

            const submitData = {
                cropName: formData.cropName,
                farm: formData.farm,
                plantingDate: formData.plantingDate || undefined,
                harvestDate: formData.harvestDate || undefined,
                expectedYield: formData.expectedYield ? parseFloat(formData.expectedYield) : undefined
            };

            if (editingCrop) {
                await axios.put(`http://localhost:5000/api/crops/${editingCrop._id}`, submitData, config);
            } else {
                await axios.post('http://localhost:5000/api/crops', submitData, config);
            }

            fetchCrops();
            resetForm();
        } catch (error) {
            console.error('Error saving crop:', error);
            alert('Error saving crop: ' + (error.response?.data?.msg || error.message));
        }
    };

    const handleEdit = (crop) => {
        setEditingCrop(crop);
        const yieldValue = getNumericValue(crop.expectedYield);
        setFormData({
            cropName: crop.cropName,
            plantingDate: crop.plantingDate ? new Date(crop.plantingDate).toISOString().split('T')[0] : '',
            harvestDate: crop.harvestDate ? new Date(crop.harvestDate).toISOString().split('T')[0] : '',
            expectedYield: yieldValue !== null ? yieldValue.toString() : '',
            farm: crop.farm._id
        });
        setShowAddForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this crop?')) return;
        
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: { 'x-auth-token': token }
            };
            await axios.delete(`http://localhost:5000/api/crops/${id}`, config);
            fetchCrops();
        } catch (error) {
            console.error('Error deleting crop:', error);
            alert('Error deleting crop');
        }
    };

    const resetForm = () => {
        setFormData({
            cropName: '',
            plantingDate: '',
            harvestDate: '',
            expectedYield: '',
            farm: ''
        });
        setEditingCrop(null);
        setShowAddForm(false);
    };

    if (loading) {
        return <div style={{ color: 'white', textAlign: 'center', padding: '40px' }}>Loading crops...</div>;
    }

    return (
        <div>
            {/* Header */}
            <div style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                padding: '30px',
                marginBottom: '30px',
                border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{
                            color: 'white',
                            fontSize: '2.5rem',
                            fontWeight: '700',
                            margin: '0 0 10px 0',
                            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                        }}>
                            🌾 Crops Management
                        </h1>
                        <p style={{
                            color: 'rgba(255, 255, 255, 0.8)',
                            fontSize: '1.1rem',
                            margin: 0
                        }}>
                            Manage your crop cultivation and harvest planning
                        </p>
                    </div>
                    <button
                        onClick={() => setShowAddForm(!showAddForm)}
                        style={{
                            padding: '12px 24px',
                            background: showAddForm ? '#ef4444' : '#10b981',
                            color: 'white',
                            border: 'none',
                            borderRadius: '10px',
                            fontSize: '1rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}
                    >
                        {showAddForm ? '✖ Cancel' : '➕ Add Crop'}
                    </button>
                </div>
            </div>

            {/* Add/Edit Form */}
            {showAddForm && (
                <div style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '20px',
                    padding: '30px',
                    marginBottom: '30px',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                    <h2 style={{ marginTop: 0, color: '#1f2937' }}>
                        {editingCrop ? 'Edit Crop' : 'Add New Crop'}
                    </h2>
                    <form onSubmit={handleSubmit}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                                    Crop Name *
                                </label>
                                <input
                                    type="text"
                                    name="cropName"
                                    value={formData.cropName}
                                    onChange={handleInputChange}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        borderRadius: '8px',
                                        border: '1px solid #d1d5db',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                                    Farm *
                                </label>
                                <select
                                    name="farm"
                                    value={formData.farm}
                                    onChange={handleInputChange}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        borderRadius: '8px',
                                        border: '1px solid #d1d5db',
                                        fontSize: '1rem'
                                    }}
                                >
                                    <option value="">Select a farm</option>
                                    {farms.map(farm => (
                                        <option key={farm._id} value={farm._id}>
                                            {farm.farmName}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                                    Planting Date
                                </label>
                                <input
                                    type="date"
                                    name="plantingDate"
                                    value={formData.plantingDate}
                                    onChange={handleInputChange}
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        borderRadius: '8px',
                                        border: '1px solid #d1d5db',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                                    Expected Harvest Date
                                </label>
                                <input
                                    type="date"
                                    name="harvestDate"
                                    value={formData.harvestDate}
                                    onChange={handleInputChange}
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        borderRadius: '8px',
                                        border: '1px solid #d1d5db',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#374151' }}>
                                    Expected Yield (kg)
                                </label>
                                <input
                                    type="number"
                                    name="expectedYield"
                                    value={formData.expectedYield}
                                    onChange={handleInputChange}
                                    min="0"
                                    step="0.01"
                                    style={{
                                        width: '100%',
                                        padding: '10px',
                                        borderRadius: '8px',
                                        border: '1px solid #d1d5db',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>
                        </div>
                        <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                            <button
                                type="submit"
                                style={{
                                    padding: '12px 24px',
                                    background: '#3b82f6',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    fontSize: '1rem',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                }}
                            >
                                {editingCrop ? 'Update Crop' : 'Add Crop'}
                            </button>
                            <button
                                type="button"
                                onClick={resetForm}
                                style={{
                                    padding: '12px 24px',
                                    background: '#6b7280',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    fontSize: '1rem',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                }}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Crops List */}
            <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                padding: '30px',
                border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
                <h2 style={{ marginTop: 0, color: '#1f2937' }}>Current Crops ({crops.length})</h2>
                {crops.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#6b7280', padding: '40px' }}>
                        No crops found. Add your first crop to get started!
                    </p>
                ) : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: '20px'
                    }}>
                        {crops.map(crop => (
                            <div
                                key={crop._id}
                                style={{
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    borderRadius: '16px',
                                    padding: '20px',
                                    color: 'white',
                                    position: 'relative'
                                }}
                            >
                                <h3 style={{ margin: '0 0 10px 0', fontSize: '1.5rem' }}>
                                    🌱 {crop.cropName}
                                </h3>
                                <p style={{ margin: '5px 0', opacity: 0.9 }}>
                                    <strong>Farm:</strong> {crop.farm?.farmName || 'N/A'}
                                </p>
                                {crop.plantingDate && (
                                    <p style={{ margin: '5px 0', opacity: 0.9 }}>
                                        <strong>Planted:</strong> {new Date(crop.plantingDate).toLocaleDateString()}
                                    </p>
                                )}
                                {crop.harvestDate && (
                                    <p style={{ margin: '5px 0', opacity: 0.9 }}>
                                        <strong>Harvest:</strong> {new Date(crop.harvestDate).toLocaleDateString()}
                                    </p>
                                )}
                                {crop.expectedYield && (
                                    <p style={{ margin: '5px 0', opacity: 0.9 }}>
                                        <strong>Expected Yield:</strong> {getNumericValue(crop.expectedYield) || 'N/A'} kg
                                    </p>
                                )}
                                <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                                    <button
                                        onClick={() => handleEdit(crop)}
                                        style={{
                                            padding: '8px 16px',
                                            background: 'rgba(255, 255, 255, 0.2)',
                                            color: 'white',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            borderRadius: '8px',
                                            fontSize: '0.9rem',
                                            cursor: 'pointer',
                                            fontWeight: '600'
                                        }}
                                    >
                                        ✏️ Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(crop._id)}
                                        style={{
                                            padding: '8px 16px',
                                            background: 'rgba(239, 68, 68, 0.8)',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '8px',
                                            fontSize: '0.9rem',
                                            cursor: 'pointer',
                                            fontWeight: '600'
                                        }}
                                    >
                                        🗑️ Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default CropsSection;