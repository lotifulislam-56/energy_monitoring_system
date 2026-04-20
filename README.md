# ⚡ Energy Monitoring System

A high-performance, real-time energy monitoring dashboard built with **Next.js 15**, **Socket.io**, and **MongoDB**. This system allows users to track their energy consumption, monitor individual appliances, and manage monthly budgets with premium visualizations and real-time data syncing.

![Dashboard Preview](https://via.placeholder.com/1200x600/020617/FFFFFF?text=Energy+Monitoring+Dashboard+Preview)

## ✨ Features

-   **Live Energy Tracking**: Real-time monitoring of energy consumption in kW.
-   **Intelligent Cost Calculation**: Automated tracking of daily and monthly energy costs.
-   **Appliance Insights**: Monitor which appliances are currently active and drawing power.
-   **Consumption Trends**: Interactive data visualizations using Recharts (Daily, Weekly, and Monthly views).
-   **Smart Budgeting**: Set monthly energy budgets and receive visual progress alerts (Safe/Warning/Critical).
-   **Secure Authentication**: Full user management system powered by Auth.js (v5).
-   **Premium UI**: Sleek, dark-themed interface built with Tailwind CSS 4 and glassmorphism effects.
-   **Real-time Synchronization**: Seamless data updates without page refreshes.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
-   **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
-   **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
-   **Authentication**: [Auth.js (v5)](https://authjs.dev/)
-   **Real-time**: [Socket.io](https://socket.io/)
-   **Charts**: [Recharts](https://recharts.org/)
-   **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

-   Node.js 18.17 or later
-   MongoDB instance (local or Atlas)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd energy_monitoring_system
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    Create a `.env` file in the root directory and add the following:
    ```env
    MONGODB_URI=your_mongodb_connection_string
    AUTH_SECRET=your_nextauth_secret
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

5.  **Open the application**:
    Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

-   `app/`: Next.js App Router pages and API routes.
-   `components/`: Reusable React components (Charts, Sidebar, Cards).
-   `lib/`: Core utilities, database connection, and helper functions.
-   `models/`: Mongoose schemas for Users, Appliances, and Usage data.
-   `public/`: Static assets and icons.

## 📈 Planned Features

-   [ ] Predictive AI for energy usage forecasting.
-   [ ] Email/SMS alerts for budget overruns.
-   [ ] Multi-home support for monitoring different properties.
-   [ ] Exportable energy usage reports (PDF/CSV).

## 📄 License

This project is licensed under the MIT License.

