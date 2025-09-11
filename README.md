```markdown
# 🛡️ Threat Intelligence Dashboard

A visually rich, SOC-style dashboard for monitoring and analyzing Indicators of Compromise (IOCs) — built with **Next.js**, **TypeScript**, **TailwindCSS**, **Zustand**, and **Recharts**.  
This project simulates a real-world Security Operations Center (SOC) tool, featuring **manual IOC data ingestion**, **interactive filtering**, and **dynamic analytics visualizations**.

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
10. [Future Enhancements](#future-enhancements)

---

## Overview

The **Threat Intelligence Dashboard** is designed for security analysts to visualize IOC activity in real-time or from curated datasets.  
It supports multiple IOC types:
- IP addresses
- URLs
- Domains
- Subnets
- File hashes

The dashboard is **fully client-side** for demo purposes, using **manual IOC data** instead of live API calls.  
This makes it ideal for:
- UI/UX prototyping
- Security training demos
- Offline SOC simulations

---

## Features

- **IOC Table View**: Filterable, exportable list of IOCs.
- **Manual Data Mode**: No external API calls — all data comes from `src/data/iocs.ts`.
- **IOC Analytics Sidebar**:
  - Slide-in panel with charts
  - Bar chart: IOC counts by type
  - Two pie charts: distribution by type & source
  - Graph chart: IOC trends over time
  - Optional full-width stacked area chart for volume breakdown
- **Dark/Light Theme Toggle**
- **Auto-refresh Simulation**: Periodically reloads manual data to mimic live updates.
- **Responsive Design**: Works on desktop and mobile.

---

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Styling**: [TailwindCSS](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [lucide-react](https://lucide.dev/)
- **Notifications**: [react-hot-toast](https://react-hot-toast.com/)

---

## Project Structure

```
src/
  app/
    page.tsx                  # Main dashboard page
    api/                      # (Optional) API routes
  components/
    ioc/
      IOCTable.tsx
      FilterBar.tsx
      ExportButtons.tsx
      SummaryCards.tsx
      TrendChart.tsx
      IocAnalyticsSidebar.tsx
      IocBarChart.tsx
      IocPieChart.tsx
      IocGraphChart.tsx
      IocStackedAreaChart.tsx
    ui/
      ThemeToggle.tsx
      RefreshButton.tsx
      Loader.tsx
      SettingsPanel.tsx
  data/
    iocs.ts                    # Manual IOC dataset
  hooks/
    useIOCPoller.ts            # Loads manual data into store
  store/
    iocStore.ts                # Zustand store for IOC state
```

---

## Setup & Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/threat-intel-dashboard.git
   cd threat-intel-dashboard
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or npm install / yarn install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

---

## Manual IOC Data

All IOCs are defined in `src/data/iocs.ts`:

```ts
export const MANUAL_IOCS = [
  { value: '203.0.113.199', type: 'ip', source: 'Manual', timestamp: '2025-09-07T20:43:00Z' },
  { value: 'https://phish-login.example/login', type: 'url', source: 'Manual', timestamp: '2025-09-07T20:41:00Z' },
  { value: 'fraud-checker.org', type: 'domain', source: 'Manual', timestamp: '2025-09-07T20:43:00Z' },
  { value: '10.0.5.0/24', type: 'subnet', source: 'Manual', timestamp: '2025-09-07T20:36:00Z' },
]
```

You can add, remove, or modify entries to simulate different scenarios.

---

## IOC Analytics Sidebar

The sidebar is a **slide-in panel** triggered by the "Open Analytics" button in the dashboard header.

**Layout:**
- **Left (3 columns)**: Bar chart (IOC counts by type)
- **Right (2 columns)**: Two stacked pie charts
- **Below (optional)**: Graph chart & stacked area chart

---

## Charts & Visualizations

### 1. **Bar Chart** (`IocBarChart.tsx`)
- Shows IOC counts by type
- Color-coded bars
- Auto-updates with store data

### 2. **Pie Charts** (`IocPieChart.tsx`)
- **Mode: "type"** → Distribution by IOC type
- **Mode: "source"** → Distribution by IOC source
- Color-coded slices with tooltips

### 3. **Graph Chart** (`IocGraphChart.tsx`)
- Line chart showing IOC counts over time
- Separate lines for IP, URL, Subnet
- Smooth animations and active dots

### 4. **Stacked Area Chart** (`IocStackedAreaChart.tsx`)
- Full-width, gradient-filled chart
- Shows volume breakdown by type over time
- Visually striking for presentations

---

## Customization

- **Colors**: Update `COLORS` objects in chart components
- **Chart Types**: Swap `LineChart` for `AreaChart` or `BarChart` in components
- **Data Source**: Replace `MANUAL_IOCS` with API calls in `useIOCPoller.ts`
- **Layout**: Adjust Tailwind grid classes in `IocAnalyticsSidebar.tsx`

---

## Future Enhancements

- Live API integration (AbuseIPDB, urlscan.io, VirusTotal)
- Authentication & role-based access
- IOC detail drawer with full metadata
- Export charts as PNG/PDF
- Severity-based visualizations

---

## 📜 License

MIT License — feel free to use and adapt for your own projects.

---