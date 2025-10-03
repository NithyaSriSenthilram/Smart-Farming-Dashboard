# 🌱 Smart Farming Dashboard

A modern, real-time IoT sensor monitoring dashboard for smart farming applications built with React, Node.js, and MongoDB.

## ✨ Features

- **Real-time Sensor Monitoring** - Track temperature, humidity, soil moisture, light intensity, pH levels, and atmospheric pressure
- **Beautiful UI** - Modern glassmorphism design with blue gradient theme
- **Interactive Charts** - Categorized charts for environmental, soil, and light sensors
- **Manual Data Entry** - Add sensor readings manually through an intuitive form
- **Authentication** - Secure user registration and login system
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Analytics Dashboard** - Smart farming insights with calculated averages and soil health status

## 🚀 Tech Stack

### Frontend
- **React 19** - Modern React with hooks
- **Chart.js** - Interactive data visualization
- **Socket.io Client** - Real-time data updates
- **React Router** - Navigation and routing
- **Axios** - HTTP client for API calls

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
   git clone https://github.com/Vishal-2006/Smart-farming-Dashboard.git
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

4. **Start MongoDB**
   - Make sure MongoDB is running on `mongodb://localhost:27017`
   - Or update the connection string in `server/index.js`

5. **Start the development servers**

   **Terminal 1 - Backend Server:**
   ```bash
   cd server
   npm start
   ```
   Server will run on `http://localhost:5000`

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
   - **Sensors** - Add new sensor readings and view device status
   - **Analytics** - Analyze data trends with interactive charts
3. **Add sensor data** using the form in the Sensors section
4. **View real-time updates** as new data is added

## 📊 Supported Sensor Types

- 🌡️ **Temperature** (°C)
- 💧 **Humidity** (%)
- 🌱 **Soil Moisture** (%)
- ☀️ **Light Intensity** (lux)
- 🧪 **pH Level** (pH)
- 🌬️ **Atmospheric Pressure** (hPa)

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Sensor Data
- `GET /api/sensordata` - Get all sensor data (requires authentication)
- `POST /api/sensordata` - Add new sensor reading (requires authentication)

## 🎨 UI Features

- **Glassmorphism Design** - Modern translucent cards with backdrop blur
- **Blue Gradient Theme** - Professional blue color scheme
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

---

⭐ **Star this repository if you found it helpful!**
