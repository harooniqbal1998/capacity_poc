# Capacity and Trend Analyser

A real-time device monitoring dashboard built with Next.js, TypeScript, and Tailwind CSS. Inspired by Vercel's minimal design system.

## Features

- **Real-time KPI Monitoring**: Device metrics (CPU, disk, throughput, latency, memory, bandwidth, packet loss, response time) update every 2 seconds
- **Forecast Alerts**: Visual indicators for devices that may need attention in the future
- **Status Filtering**: Filter devices by severity (Critical, Warning, Healthy)
- **Event History**: View past incidents with hover tooltips
- **Responsive Design**: Clean, minimal UI that works on all screen sizes

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── page.tsx          # Main dashboard page with real-time updates
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── SummaryCards.tsx  # Summary cards container
│   ├── ForecastCard.tsx  # Forecast metrics card
│   ├── CurrentStatusCard.tsx  # Current status with severity filters
│   ├── DeviceGrid.tsx    # Grid of device cards
│   ├── DeviceCard.tsx    # Individual device card with KPIs
│   ├── IncidentTooltip.tsx  # Hover tooltip for past incidents
│   └── FilterCheckbox.tsx  # Filter checkbox component
└── lib/
    ├── types.ts          # TypeScript interfaces
    ├── dataGenerator.ts  # Mock data generation and updates
    └── utils.ts          # Utility functions (severity calculation, filtering)
```

## How It Works

### Real-Time Updates
The dashboard uses `setInterval` to update all device KPIs every 2 seconds, simulating real-time data streams.

### Filtering
- **Severity Filter**: Click on Critical/Warning/Healthy cards to filter devices by status
- **Event Filter**: Check "View devices with recent events" to show only devices with past incidents

### KPI Color Coding
- **Red (Critical)**: Values > 80%
- **Yellow (Warning)**: Values 60-80%
- **Blue (Healthy)**: Values < 60%

### Forecasted Metrics
Devices with forecasted issues display purple badges showing which KPIs are predicted to have problems.

### Past Incidents
Hover over the event button to see a detailed list of past incidents with timestamps.

## Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React Hooks**: State management and side effects

## Build for Production

```bash
npm run build
npm start
```

## License

MIT
