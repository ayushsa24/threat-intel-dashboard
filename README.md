# 🛡️ Threat Intelligence Dashboard

A visually rich, SOC-style dashboard for monitoring and analyzing Indicators of Compromise (IOCs) — built with **Next.js**, **TypeScript**, **TailwindCSS**, **Zustand**, and **Recharts**.  
This project simulates a real-world Security Operations Center (SOC) tool, featuring **manual IOC data ingestion**, **interactive filtering**, and **dynamic analytics visualizations**.

---

## 🚀 Project Preview

Here’s how the dashboard looks in action:  

<img width="1280" height="720" alt="image" src="https://github.com/user-attachments/assets/ab6c83e2-5635-4c78-911a-0e675e40eef3" />

---

## 📖 Table of Contents
1. [Overview](#overview)  
2. [Features](#features)  
3. [Tech Stack](#tech-stack)  
4. [Project Structure](#project-structure)  
5. [Setup & Installation](#setup--installation)  
6. [Manual IOC Data](#manual-ioc-data)  
7. [IOC Analytics Sidebar](#ioc-analytics-sidebar)  
8. [Charts & Visualizations](#charts--visualizations)  
9. [Customization](#customization)  
10. [Data Management](#datamanagement)  

---

## Overview

The Threat Intelligence Dashboard is designed for security analysts to visualize IOC activity in real-time or from curated datasets.  
It supports multiple IOC types like IP addresses, URLs, domains, subnets, and file hashes.  

The dashboard is fully client-side for demo purposes, using **manual IOC data** instead of live API calls.  
This makes it ideal for:
- UI/UX prototyping  
- Security training demos  
- Offline SOC simulations  

---

## Features

- IOC Table View with filtering and export options  
- Manual Data Mode (`src/data/iocs.ts`)  
- IOC Analytics Sidebar with multiple charts  
- Dark/Light Theme toggle  
- Auto-refresh simulation to mimic live data  
- Fully responsive design (desktop + mobile)  

---

## Tech Stack

- **Framework:** Next.js (App Router)  
- **Language:** TypeScript  
- **State Management:** Zustand  
- **Styling:** TailwindCSS  
- **Charts:** Recharts  
- **Icons:** lucide-react  
- **Notifications:** react-hot-toast  

---

## Project Structure

```bash
src/
  app/
    page.tsx                  # Main dashboard page
  components/
    ioc/
      IOCTable.tsx
      FilterBar.tsx
      SummaryCards.tsx
      IocAnalyticsSidebar.tsx
      IocBarChart.tsx
      IocPieChart.tsx
      IocGraphChart.tsx
      IocStackedAreaChart.tsx
    ui/
      ThemeToggle.tsx
      RefreshButton.tsx
      Loader.tsx
  data/
    iocs.ts                    # Manual IOC dataset
  hooks/
    useIOCPoller.ts            # Loads manual data into store
  store/
    iocStore.ts                # Zustand store for IOC state
````

---

## Setup & Installation

```bash
# Clone repo
git clone https://github.com/yourusername/threat-intel-dashboard.git
cd threat-intel-dashboard

# Install deps
pnpm install   # or npm install / yarn install

# Run dev server
pnpm dev
```

Open 👉 `http://localhost:3000`

---

## Manual IOC Data

All IOCs are defined in `src/data/iocs.ts`. You can add, remove, or modify entries to simulate different scenarios.

---

## IOC Analytics Sidebar

The sidebar is a **slide-in panel** triggered by the "Open Analytics" button.
It includes: bar chart, pie charts, line graph, and stacked area chart for IOC trends.

---

## Charts & Visualizations

* **Bar Chart:** IOC counts by type
* **Pie Charts:** Distribution by type & source
* **Graph Chart:** IOC trends over time
* **Stacked Area Chart:** IOC volume breakdown

---

## Customization

* Update chart colors in components
* Replace manual data with live API calls in `useIOCPoller.ts`
* Adjust Tailwind grid for layout changes

---

## ⚙️ Configuration

### Auto Refresh Settings
- **Interval**: 120 sec
- **Toggle**: Enable/disable automatic refresh
- **Manual Refresh**: Always available via button

### Display Options
- **Dark Mode**: System preference or manual toggle
- **Items Per Page**: 10, 25, 50, or 100 items
- **Sorting**: Multiple sort options with ascending/descending
- **Toggle**: APi and Manual to data fetch
  
### Data Management
- **Export**: JSON and CSV formats
- **Clear Data**: Remove all stored IOCs
- **Persistence**: Settings saved in localStorage

---
