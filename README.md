# CryptoDash - Web3 Dashboard

A premium, full-stack cryptocurrency dashboard with real-time data, portfolio tracking, and a modern industrial scifi aesthetic.

## 🚀 Features

- **Real-time Market Data**: Track live prices and market caps using WebSockets and TanStack Query.
- **Interactive Charts**: Responsive performance charts using Recharts for visual analysis.
- **Portfolio Management**: Securely manage your holdings, track balance, and execute trades.
- **Watchlist**: Save your favorite assets for quick access.
- **Multiple Views**:
  - **Dashboard**: Overview of your wallet and the global market.
  - **Market View**: Deep dive into all available crypto assets.
  - **Portfolio**: Detailed breakdown of your current holdings.
  - **Activity**: History of your transactions and trades.
  - **Trending**: Discover top movers and trending coins.
  - **Settings**: Manage your account and security preferences.
- **Modern UI**: Sleek industrial scifi dark-mode interface built with Vanilla CSS and Framer Motion.
- **Secure Backend**: JWT-based authentication, rate limiting, and MongoDB integration.
- **API Documentation**: Integrated Swagger UI for API exploration.

## 🛠 Tech Stack

- **Frontend**: React 19, Vite, Lucide React, Recharts, Framer Motion, TanStack Query, Axios.
- **Backend**: Node.js (TSX), Express, Socket.io, Mongoose, JWT, Swagger.
- **Database**: MongoDB.

## 🏁 Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (Running locally or a cluster URI)

### Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   NODE_ENV=development
   ```

### Running the Application

- **Development**:

  ```bash
  npm run dev
  ```

  The application will be available at `http://localhost:3000`.

- **Production**:
  ```bash
  npm run build
  npm start
  ```

### API Documentation

Access the Swagger documentation at `http://localhost:3000/api/v1/docs` (available in development mode).
