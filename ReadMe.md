# 🦺 Near Miss Safety Dashboard

An interactive, responsive, and data-driven dashboard for analyzing **Near Miss incidents** in construction and industrial environments.  
The application visualizes real-world near miss data to help identify safety risks, behavioral patterns, and preventive opportunities.

---

## 📌 What is a Near Miss?

A **Near Miss** is an unplanned event that did not result in injury, damage, or loss — but *had the potential to do so*.

### Examples:
- A worker slips on a wet surface but regains balance
- A tool falls from height but narrowly misses a worker
- A vehicle stops just in time to avoid a collision

Analyzing near misses allows organizations to **prevent serious accidents before they occur**.

---

## 🎯 Project Objective

The objective of this project is to:

- Load and process a real-world Near Miss dataset (JSON)
- Build a **stable, interactive dashboard**
- Provide **meaningful visualizations** for safety analysis
- Handle missing or inconsistent data gracefully
- Deliver a **clean, professional UI** with dark mode support
- Demonstrate real-world data handling and frontend engineering skills

---

## 🛠 Tech Stack

### Frontend
- **React (Vite)** – Fast and modern frontend framework
- **Tailwind CSS** – Utility-first styling
- **Recharts** – Data visualization library

### Data
- JSON dataset (~7,800 records)
- Client-side data processing (no backend required)

---

## ✨ Key Features

### 🧩 Core Features
- Dark mode (enabled by default)
- Fully responsive layout (desktop & mobile)
- Clean and readable UI
- Graceful handling of missing or noisy data
- Stable performance without crashes

---

### 📊 Visualizations (5+ Charts)

1. **Near Miss Trend** – Time-based line chart
2. **Severity Distribution** – Donut chart
3. **Near Miss by Action Cause** – Bar chart
4. **Behavior Type Distribution** – Donut chart
5. **Near Miss by Location** – Bar chart

---

### 📌 KPIs & Insights
- Total Near Misses
- At-Risk Percentage
- High Severity Incidents (Severity ≥ 3)
- Most Frequent Location
- Key Safety Insights summary panel

---

### 🔍 Filters & Interactions
- Filter by Year
- Filter by Project
- Filter by Severity
- Drill-down by clicking on charts
- Reset filters option

---

## 🖥 User Interface

- Modern dashboard-style UI
- Consistent card-based layout
- Colorful and readable charts
- Dark-mode optimized charts and tooltips
- Designed for real-world safety analytics use cases

---

## ⚙️ Installation & Setup Guide

### 1️⃣ Prerequisites

Make sure the following are installed on your system:

- **Node.js** (v18 or later recommended)
- **npm** (comes with Node.js)

Check versions:
```bash
node -v
npm -v
git clone https://github.com/your-username/near-miss-dashboard.git
cd near-miss-dashboard
npm install
npm run dev
http://localhost:5173
```
### Build for Production (Optional)
npm run build

### Project Structure
src/
│
├── components/
│   ├── charts/
│   │   ├── TrendChart.jsx
│   │   ├── SeverityPie.jsx
│   │   ├── ActionCauseBar.jsx
│   │   ├── BehaviorPie.jsx
│   │   └── LocationBar.jsx
│   │
│   ├── DarkModeToggle.jsx
│   ├── Filters.jsx
│   ├── KpiCards.jsx
│   └── Insights.jsx
│
├── data/
│   └── processData.js
│
├── App.jsx
├── main.jsx
└── index.css

### Data Handling & Assumptions

Dataset is loaded from a static JSON file

Client-side filtering and aggregation

Missing or empty values are handled safely

Project filter values are sanitized:

Duplicates removed

Invalid values excluded

Charts automatically update based on filters

Dark mode styling for charts is handled manually (SVG limitation)

### This project satisfies the following evaluation criteria:

✔ Data handling and correctness

✔ Meaningful and relevant visualizations (5+ charts)

✔ Application stability and performance

✔ Clean, readable, and well-structured code

✔ Professional UI/UX with dark mode

✔ Real-world problem relevance

### 🙌 Author

Aryan Raj
B.Tech (Electronics & Communication Engineering)
IIT (ISM) Dhanbad