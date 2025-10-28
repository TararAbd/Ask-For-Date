# Investment Portfolio Dashboard

A purely client-side interactive investment portfolio dashboard built with HTML5, CSS3, JavaScript (ES6+), and Bootstrap 5.

## Features

### Core Functionality
- **Real-time Portfolio Summary**: Displays total portfolio value, total cost, and overall profit/loss percentage
- **Asset Management**: Track 10+ different assets across various sectors (Technology, Finance, Healthcare, etc.)
- **Dynamic Calculations**: Automatically calculates current value, P/L amount, and P/L percentage for each asset

### Filtering & Sorting
- **Sector Filter**: Filter assets by sector (Technology, Finance, Healthcare, Automotive, Energy, Retail, Entertainment)
- **P/L Threshold Filter**: Show only assets that meet a minimum profit/loss percentage threshold
- **Multiple Sort Options**:
  - Symbol (A-Z)
  - P/L Percentage (Highest Gain First)
  - Current Value (Highest First)

### Visualization
- **HTML/CSS Charts**: Each asset displays a price history chart rendered using pure HTML/CSS (no external charting libraries)
- **Color-coded P/L**: Green for profits, red for losses
- **Responsive Card Layout**: Bootstrap-powered responsive design that works on mobile and desktop

### Asset Editor
- **Edit Modal**: Modify shares and purchase price for any asset
- **Live Updates**: Changes immediately recalculate and re-render the entire dashboard
- **Data Persistence**: Updates persist in the current session (stored in memory)

## Files Structure

```
├── portfolio.html        # Main HTML file with Bootstrap 5 layout
├── portfolio.css         # Custom styles and CSS chart styling
├── portfolio.js          # Main application logic
├── portfolioData.js      # Asset data model
└── README.md            # This file
```

## How to Use

1. Open `portfolio.html` in a modern web browser
2. View the summary panel at the top showing your total portfolio metrics
3. Use the controls to filter by sector, set P/L thresholds, or sort assets
4. Click "Edit Assets" to modify shares or purchase prices
5. Make changes in the modal and click "Save Changes" to update the dashboard

## Data Model

Each asset contains:
- `symbol`: Stock ticker symbol (e.g., "AAPL")
- `name`: Full company name (e.g., "Apple Inc.")
- `shares`: Number of shares owned
- `purchasePrice`: Original purchase price per share
- `currentPrice`: Current market price per share
- `sector`: Industry sector classification
- `history`: Array of 5 historical price points for chart visualization

## Technologies Used

- HTML5
- CSS3 (Flexbox for charts)
- JavaScript ES6+ (Vanilla JS, no frameworks)
- Bootstrap 5.3.0 (via CDN)
- No external charting libraries - charts are pure HTML/CSS

## Browser Compatibility

Works in all modern browsers that support ES6+ JavaScript features:
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+
