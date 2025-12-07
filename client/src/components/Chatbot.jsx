import React, { useState, useRef, useEffect } from 'react';

function Chatbot({ sensorData, farms }) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            type: 'bot',
            text: '👋 Hi! I\'m your Smart Farming Assistant. I can help you with:\n\n• Sensor data analysis\n• Crop recommendations\n• Farming tips\n• System information\n\nWhat would you like to know?',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const generateResponse = (userMessage) => {
        const msg = userMessage.toLowerCase();

        if (msg.includes('sensor') || msg.includes('temperature') || msg.includes('humidity') || msg.includes('data')) {
            if (sensorData && sensorData.length > 0) {
                const latestData = {};
                sensorData.slice(0, 10).forEach(d => {
                    const type = d.sensor?.sensorType || d.sensorType || 'unknown';
                    if (!latestData[type]) {
                        latestData[type] = { value: d.value, unit: d.unit };
                    }
                });

                let response = '📊 **Latest Sensor Readings:**\n\n';
                Object.entries(latestData).forEach(([type, data]) => {
                    response += `• ${type}: ${data.value} ${data.unit}\n`;
                });
                return response;
            }
            return '📊 No sensor data available yet. Start adding sensor readings to see data!';
        }

        if (msg.includes('farm') || msg.includes('how many')) {
            if (farms && farms.length > 0) {
                let response = `🏡 **Your Farms:**\n\n`;
                farms.forEach((farm, idx) => {
                    response += `${idx + 1}. ${farm.farmName}${farm.location ? ` (${farm.location})` : ''}\n`;
                });
                return response;
            }
            return '🏡 No farms registered yet. Add a farm to get started!';
        }

        if (msg.includes('soil') || msg.includes('moisture')) {
            return '🌱 **Soil Moisture Tips:**\n\n• Optimal range: 60-80% for most crops\n• Below 40%: Irrigation needed\n• Above 90%: Risk of root rot\n• Monitor daily during growing season\n• Consider soil type when interpreting readings';
        }

        if (msg.includes('ph') || msg.includes('acid')) {
            return '🧪 **pH Level Guide:**\n\n• Optimal range: 6.0-7.0 for most crops\n• Below 6.0: Soil is acidic (add lime)\n• Above 7.5: Soil is alkaline (add sulfur)\n• Test pH regularly\n• Different crops prefer different pH levels';
        }

        if (msg.includes('temp')) {
            return '🌡️ **Temperature Guidelines:**\n\n• Most crops: 15-30°C optimal\n• Below 10°C: Growth slows\n• Above 35°C: Heat stress risk\n• Monitor day/night temperature difference\n• Use shade nets in extreme heat';
        }

        if (msg.includes('light') || msg.includes('sun')) {
            return '☀️ **Light Requirements:**\n\n• Full sun: 6+ hours direct sunlight\n• Partial shade: 3-6 hours\n• Optimal lux: 10,000-50,000 for most crops\n• LED grow lights: 200-400 µmol/m²/s\n• Monitor photoperiod for flowering';
        }

        if (msg.includes('crop') || msg.includes('plant') || msg.includes('grow')) {
            return '🌾 **Popular Crops for Smart Farming:**\n\n• Tomatoes - High value, IoT friendly\n• Lettuce - Fast growing, hydroponic\n• Strawberries - Premium pricing\n• Herbs - Low maintenance, high demand\n• Peppers - Long harvest season\n\nConsider your climate and market demand!';
        }

        if (msg.includes('water') || msg.includes('irrigat')) {
            return '💧 **Irrigation Best Practices:**\n\n• Water early morning or evening\n• Deep, infrequent watering is better\n• Use drip irrigation for efficiency\n• Monitor soil moisture sensors\n• Adjust based on weather and growth stage';
        }

        if (msg.includes('help') || msg.includes('how') || msg.includes('what')) {
            return '❓ **I can help you with:**\n\n• View sensor data and readings\n• Get farming tips and advice\n• Learn about optimal growing conditions\n• Understand pH, moisture, temperature\n• Crop recommendations\n• Irrigation guidance\n\nJust ask me anything about farming!';
        }

        if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) {
            return '👋 Hello! How can I assist you with your smart farming today?';
        }

        if (msg.includes('thank') || msg.includes('thanks')) {
            return '😊 You\'re welcome! Happy farming! Let me know if you need anything else.';
        }

        return '🤔 I\'m not sure about that. Try asking me about:\n\n• Sensor data\n• Farming tips\n• Soil moisture\n• pH levels\n• Temperature\n• Crops\n• Irrigation\n\nOr type "help" for more options!';
    };

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMessage = {
            type: 'user',
            text: inputValue,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');

        setIsTyping(true);
        setTimeout(() => {
            const botResponse = {
                type: 'bot',
                text: generateResponse(inputValue),
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 800);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <>
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    style={{
                        position: 'fixed',
                        bottom: '30px',
                        right: '30px',
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '28px',
                        zIndex: 1000,
                        transition: 'all 0.3s ease',
                        animation: 'pulse 2s infinite'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.1)';
                        e.target.style.boxShadow = '0 6px 25px rgba(102, 126, 234, 0.6)';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)';
                        e.target.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.4)';
                    }}
                >
                    💬
                </button>
            )}

            {isOpen && (
                <div style={{
                    position: 'fixed',
                    bottom: '30px',
                    right: '30px',
                    width: '380px',
                    height: '550px',
                    background: 'white',
                    borderRadius: '20px',
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
                    display: 'flex',
                    flexDirection: 'column',
                    zIndex: 1000,
                    overflow: 'hidden'
                }}>
                    <div style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        padding: '20px',
                        color: 'white',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '700' }}>🌱 Farm Assistant</h3>
                            <p style={{ margin: '5px 0 0 0', fontSize: '12px', opacity: 0.9 }}>Always here to help</p>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            style={{
                                background: 'rgba(255, 255, 255, 0.2)',
                                border: 'none',
                                borderRadius: '50%',
                                width: '32px',
                                height: '32px',
                                cursor: 'pointer',
                                fontSize: '18px',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            ✕
                        </button>
                    </div>

                    <div style={{
                        flex: 1,
                        overflowY: 'auto',
                        padding: '20px',
                        background: '#f8f9fa'
                    }}>
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                style={{
                                    marginBottom: '15px',
                                    display: 'flex',
                                    justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start'
                                }}
                            >
                                <div style={{
                                    maxWidth: '75%',
                                    padding: '12px 16px',
                                    borderRadius: msg.type === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                                    background: msg.type === 'user' 
                                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                        : 'white',
                                    color: msg.type === 'user' ? 'white' : '#333',
                                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                                    whiteSpace: 'pre-line',
                                    fontSize: '14px',
                                    lineHeight: '1.5'
                                }}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{
                                display: 'flex',
                                justifyContent: 'flex-start',
                                marginBottom: '15px'
                            }}>
                                <div style={{
                                    padding: '12px 16px',
                                    borderRadius: '18px 18px 18px 4px',
                                    background: 'white',
                                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                                }}>
                                    <span style={{ fontSize: '14px', color: '#999' }}>Typing...</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div style={{
                        padding: '15px',
                        borderTop: '1px solid #e1e5e9',
                        background: 'white',
                        display: 'flex',
                        gap: '10px'
                    }}>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask me anything..."
                            style={{
                                flex: 1,
                                padding: '12px 16px',
                                border: '2px solid #e1e5e9',
                                borderRadius: '12px',
                                fontSize: '14px',
                                outline: 'none',
                                transition: 'border-color 0.3s ease'
                            }}
                            onFocus={(e) => e.target.style.borderColor = '#667eea'}
                            onBlur={(e) => e.target.style.borderColor = '#e1e5e9'}
                        />
                        <button
                            onClick={handleSend}
                            disabled={!inputValue.trim()}
                            style={{
                                padding: '12px 20px',
                                background: inputValue.trim() 
                                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                    : '#e1e5e9',
                                border: 'none',
                                borderRadius: '12px',
                                color: 'white',
                                fontSize: '16px',
                                cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
                                fontWeight: '600',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            ➤
                        </button>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes pulse {
                    0%, 100% {
                        box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
                    }
                    50% {
                        box-shadow: 0 4px 30px rgba(102, 126, 234, 0.7);
                    }
                }
            `}</style>
        </>
    );
}

export default Chatbot;