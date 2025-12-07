import React, { useState } from 'react';
import axios from 'axios';

function FertilizerAdvisor() {
    const [formData, setFormData] = useState({
        crop: '',
        soilType: '',
        season: ''
    });
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const soilTypes = [
        "Clay",
        "Alluvial",
        "Red Soil",
        "Red Sandy Loam",
        "Red Loam",
        "Loamy",
        "Loam",
        "Clay Loam",
        "Sandy Loam",
        "Sandy Soil",
        "Black Soil",
    ];
    const seasons = ['Monsoon', 'Winter', 'Summer', 'Kharif', 'Rabi', 'All Season'];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.crop || !formData.soilType) {
            setError('Please enter crop name and select soil type');
            return;
        }

        setLoading(true);
        setError('');
        setRecommendations([]);

        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    'x-auth-token': token,
                    'Content-Type': 'application/json'
                }
            };

            // Only send crop and soil type for matching
            const searchData = {
                crop: formData.crop,
                soilType: formData.soilType
            };

            const response = await axios.post(
                'http://localhost:5001/api/fertilizer-advice/recommend',
                searchData,
                config
            );

            setRecommendations(response.data);
        } catch (err) {
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError('Error fetching recommendations. Please try again.');
            }
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                padding: '30px',
                borderRadius: '20px',
                marginBottom: '30px',
                color: 'white',
                textAlign: 'center'
            }}>
                <h1 style={{ margin: '0 0 10px 0', fontSize: '2.5rem' }}>🌾 Fertilizer Advisor</h1>
                <p style={{ margin: 0, fontSize: '1.1rem', opacity: 0.9 }}>
                    Get personalized fertilizer recommendations for your crops
                </p>
            </div>

            <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                padding: '30px',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                marginBottom: '30px'
            }}>
                <h2 style={{ marginTop: 0, color: '#333' }}>Enter Crop Details</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>
                                Crop Type *
                            </label>
                            <input
                                type="text"
                                name="crop"
                                value={formData.crop}
                                onChange={handleInputChange}
                                placeholder="e.g., Rice, Wheat, Corn"
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px 16px',
                                    border: '2px solid #e1e5e9',
                                    borderRadius: '12px',
                                    fontSize: '16px',
                                    background: 'rgba(255, 255, 255, 0.8)',
                                    transition: 'all 0.3s ease'
                                }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>
                                Soil Type *
                            </label>
                            <select
                                name="soilType"
                                value={formData.soilType}
                                onChange={handleInputChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '12px 16px',
                                    border: '2px solid #e1e5e9',
                                    borderRadius: '12px',
                                    fontSize: '16px',
                                    background: 'rgba(255, 255, 255, 0.8)',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <option value="">Select Soil Type</option>
                                {soilTypes.map(type => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>
                                Season (Optional)
                            </label>
                            <input
                                type="text"
                                name="season"
                                value={formData.season}
                                onChange={handleInputChange}
                                placeholder="e.g., Monsoon, Winter, Summer"
                                style={{
                                    width: '100%',
                                    padding: '12px 16px',
                                    border: '2px solid #e1e5e9',
                                    borderRadius: '12px',
                                    fontSize: '16px',
                                    background: 'rgba(255, 255, 255, 0.8)',
                                    transition: 'all 0.3s ease'
                                }}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: '100%',
                            padding: '15px',
                            fontSize: '18px',
                            fontWeight: '600',
                            background: loading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '12px',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        {loading ? '🔍 Searching...' : '🌾 Get Recommendation'}
                    </button>
                </form>
            </div>

            {error && (
                <div style={{
                    background: '#fee',
                    border: '2px solid #fcc',
                    borderRadius: '12px',
                    padding: '20px',
                    marginBottom: '20px',
                    color: '#c33',
                    textAlign: 'center',
                    fontSize: '16px'
                }}>
                    {error}
                </div>
            )}

            {recommendations.length > 0 && (
                <div>
                    <h2 style={{ color: '#333', marginBottom: '20px' }}>
                        ✅ Recommended Fertilizers ({recommendations.length})
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
                        {recommendations.map((rec, index) => (
                            <div
                                key={index}
                                style={{
                                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                                    backdropFilter: 'blur(10px)',
                                    borderRadius: '16px',
                                    padding: '25px',
                                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
                                    border: '2px solid rgba(102, 126, 234, 0.3)',
                                    transition: 'transform 0.3s ease',
                                    cursor: 'default'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                <div style={{ marginBottom: '15px' }}>
                                    <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                                        🌾 Crop: <strong>{rec.crop}</strong>
                                    </div>
                                    <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                                        🪴 Soil Type: <strong>{rec.soilType}</strong>
                                    </div>
                                    {rec.season && (
                                        <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                                            🌤️ Season: <strong>{rec.season}</strong>
                                        </div>
                                    )}
                                </div>

                                <div style={{
                                    background: 'rgba(102, 126, 234, 0.2)',
                                    padding: '15px',
                                    borderRadius: '12px',
                                    marginBottom: '15px'
                                }}>
                                    <div style={{ fontSize: '18px', fontWeight: '700', color: '#667eea', marginBottom: '5px' }}>
                                        ✅ Recommended Fertilizer
                                    </div>
                                    <div style={{ fontSize: '20px', fontWeight: '600', color: '#333' }}>
                                        {rec.fertilizer}
                                    </div>
                                </div>

                                {rec.dosage && (
                                    <div style={{ marginBottom: '10px' }}>
                                        <strong style={{ color: '#667eea' }}>📊 Dosage:</strong>
                                        <div style={{ color: '#555', marginTop: '5px' }}>{rec.dosage}</div>
                                    </div>
                                )}

                                {rec.applicationMethod && (
                                    <div style={{ marginBottom: '10px' }}>
                                        <strong style={{ color: '#667eea' }}>🔧 Application Method:</strong>
                                        <div style={{ color: '#555', marginTop: '5px' }}>{rec.applicationMethod}</div>
                                    </div>
                                )}

                                {rec.tips && (
                                    <div style={{
                                        background: 'rgba(255, 193, 7, 0.1)',
                                        padding: '12px',
                                        borderRadius: '8px',
                                        marginTop: '15px',
                                        borderLeft: '4px solid #ffc107'
                                    }}>
                                        <strong style={{ color: '#f57c00' }}>💡 Tip:</strong>
                                        <div style={{ color: '#555', marginTop: '5px' }}>{rec.tips}</div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default FertilizerAdvisor;
