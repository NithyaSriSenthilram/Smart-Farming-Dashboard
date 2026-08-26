# 🌱 Smart Farming Dashboard

A modern, real-time IoT sensor monitoring dashboard for smart farming applications with intelligent Fertilizer and Pesticide Advisors built with React, Node.js, and MongoDB.

![Smart Farming Dashboard](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![Node](https://img.shields.io/badge/Node.js-v16+-green)
![React](https://img.shields.io/badge/React-19-blue)

## ✨ Features

### 📊 IoT Sensor Monitoring
- **Real-time Sensor Monitoring** - Track temperature, humidity, soil moisture, light intensity, pH levels, and atmospheric pressure
- **Beautiful UI** - Modern glassmorphism design with blue gradient theme
- **Interactive Charts** - Categorized charts for environmental, soil, and light sensors
- **Manual Data Entry** - Add sensor readings manually through an intuitive form
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices

### 🌾 Fertilizer Advisor
- Recommends fertilizers based on crop type and soil type
- Text input for crop and season (optional)
- 11 soil types supported
- Database-driven recommendations
- Purple gradient theme

### 🐛 Pesticide Advisor
- Recommends pesticides based on crop type and soil type
- Text inputs for crop, problem (optional), and season (optional)
- 59+ pesticide records in database
- Dynamic problem suggestions
- Pink gradient theme

### 🔐 Authentication
- Secure user registration and login system
- JWT-based authentication
- Protected routes

### 🏗️ Farm Management
- Multi-level hierarchy: Farms → Field Blocks → Sensors
- Crop assignment to field blocks
- Sensor deployment tracking

## 🚀 Tech Stack

### Frontend
- **React 19** - Modern React with hooks
- **Chart.js** - Interactive data visualization
- **Socket.io Client** - Real-time data updates
- **React Router** - Navigation and routing
- **Axios** - HTTP client for API calls
- **Vite** - Fast build tool

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **MongoDB** - Database for sensor data
- **Mongoose** - MongoDB object modeling
- **Socket.io** - Real-time communication
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Git

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Smart-farming-Dashboard.git
   cd Smart-farming-Dashboard
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Configure MongoDB**
   - Make sure MongoDB is running on `mongodb://localhost:27017`
   - Or update the connection string in `server/index.js`

5. **Seed the database**
   ```bash
   cd server
   npm run seed-pesticides
   ```

6. **Start the development servers**

   **Terminal 1 - Backend Server:**
   ```bash
   cd server
   npm start
   ```
   Server will run on `http://localhost:5001`

   **Terminal 2 - Frontend Client:**
   ```bash
   cd client
   npm run dev
   ```
   Client will run on `http://localhost:5173`

## 🎯 Usage

1. **Register a new account** or **login** with existing credentials
2. **Navigate between sections:**
   - **Overview** - View all sensor data and quick stats
   - **Farms** - Manage farms and field blocks
   - **Crops** - Manage crop assignments
   - **Analytics** - Analyze data trends with interactive charts
   - **Fertilizer Advisor** - Get fertilizer recommendations
   - **Pesticide Advisor** - Get pesticide recommendations
3. **Add sensor data** using the form in the Sensors section
4. **View real-time updates** as new data is added

## 📊 Supported Features

### Sensor Types
- 🌡️ **Temperature** (°C)
- 💧 **Humidity** (%)
- 🌱 **Soil Moisture** (%)
- ☀️ **Light Intensity** (lux)
- 🧪 **pH Level** (pH)
- 🌬️ **Atmospheric Pressure** (hPa)

### Soil Types (11 types)
- Clay
- Alluvial
- Red Soil
- Red Sandy Loam
- Red Loam
- Loamy
- Loam
- Clay Loam
- Sandy Loam
- Sandy Soil
- Black Soil

### Crops Supported
Rice, Wheat, Maize, Cotton, Sugarcane, Banana, Groundnut, Tomato, Brinjal, Chilli, Turmeric, Black Gram, Green Gram, Mango, Guava, Papaya, Cabbage, Cauliflower, Okra, Potato, Onion, Coconut, and more!

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Sensor Data
- `GET /api/sensordata` - Get all sensor data (requires authentication)
- `POST /api/sensordata` - Add new sensor reading (requires authentication)

### Fertilizer Advisor
- `POST /api/fertilizer-advice/recommend` - Get fertilizer recommendations
- `GET /api/fertilizer-advice` - Get all fertilizer advice

### Pesticide Advisor
- `POST /api/pesticide-advice/recommend` - Get pesticide recommendations
- `GET /api/pesticide-advice` - Get all pesticide advice

## 🎨 UI Features

- **Glassmorphism Design** - Modern translucent cards with backdrop blur
- **Gradient Themes** - Professional color schemes
- **Smooth Animations** - Hover effects and transitions
- **Responsive Layout** - Works on all screen sizes
- **Real-time Updates** - Live data synchronization

## 📱 Screenshots

The dashboard features:
- Clean sidebar navigation
- Real-time sensor cards
- Interactive categorized charts
- Manual data entry forms
- Analytics with farming insights
- Fertilizer and Pesticide advisors

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Vishal-2006**
- GitHub: [@Vishal-2006](https://github.com/Vishal-2006)

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by smart farming and IoT applications
- Uses Chart.js for beautiful data visualization
- Powered by MongoDB for reliable data storage

## 📚 Documentation

Additional documentation available:
- `README_ADVISORS.md` - Complete advisor features documentation
- `QUICK_START_ADVISORS.md` - Quick start guide for advisors
- `MATCH_ONLY_CROP_SOIL.md` - Search algorithm details
- `SOIL_TYPES_UPDATE.md` - Soil types information

## 🐛 Known Issues

None at the moment! If you find any bugs, please open an issue.

## 🔮 Future Enhancements

- [ ] Weather API integration
- [ ] Mobile app version
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Export data to CSV/PDF
- [ ] Email notifications
- [ ] Automated irrigation recommendations

---

⭐ **Star this repository if you found it helpful!**

Made with ❤️ for farmers and agriculture students
