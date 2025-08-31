# Sales Management System

A comprehensive web-based sales management system built with HTML, CSS, and JavaScript. This application helps businesses track targets, manage daily sales, calculate finances, and generate detailed reports.

## Features

### 🎯 Target Module
- **Product/Service Management**: Add products or services with their prices
- **Target Setting**: Set target sales quantities for each product
- **Automatic Calculation**: System automatically calculates total target value
- **Target Tracking**: View all targets with individual and total values

### 🛒 Sales Module
- **Daily Sales Entry**: Record daily sales with date, product, quantity, and price
- **Automatic Calculations**: System calculates sales value (quantity × price)
- **Sales History**: View all sales records sorted by date
- **Product Integration**: Automatically populates product dropdown from targets

### 💰 Finance Module
- **Cost Management**: Input total costs for profit calculation
- **Real-time Calculations**: 
  - Total Sales from all entries
  - Total Cost (manually input)
  - Profit = Total Sales - Total Cost
- **Advanced Filtering**: Filter finance data by date range and product
- **Visual Summary**: Clean card-based display of financial metrics

### 📊 Report Module
- **Comprehensive Reports**: View combined data from all modules
- **Advanced Filtering**: Filter by date range and product
- **Export Options**: Download reports in CSV or PDF format
- **Detailed Tables**: View filtered sales data in organized tables

## Color Theme

The application uses a consistent color scheme:
- **Primary**: #272757 (Dark Blue)
- **Secondary**: #8686AC (Light Purple)
- **Accent**: #505081 (Medium Purple)
- **Background/Dark**: #0F0E47 (Very Dark Blue)

## Getting Started

1. **Download Files**: Save all three files (`index.html`, `styles.css`, `script.js`) in the same directory
2. **Open Application**: Double-click `index.html` or open it in your web browser
3. **Start Using**: The application will load with the Target Module active

## How to Use

### Setting Up Targets
1. Navigate to the **Target Module**
2. Enter product/service name, price, and target quantity
3. Click "Add Target" to save
4. View your total target value at the bottom

### Recording Sales
1. Go to the **Sales Module**
2. Select a date (defaults to today)
3. Choose a product from the dropdown (populated from targets)
4. Enter quantity and price
5. Click "Add Sale" to record the transaction

### Managing Finances
1. Access the **Finance Module**
2. Enter your total cost in the input field
3. View real-time calculations of sales, cost, and profit
4. Use filters to analyze specific date ranges or products

### Generating Reports
1. Open the **Report Module**
2. Set date range and product filters as needed
3. Click "Generate Report" to update the display
4. Download CSV or PDF reports using the respective buttons

## Data Persistence

- All data is stored locally in your browser's localStorage
- Data persists between browser sessions
- No internet connection required after initial load

## Browser Compatibility

- Modern browsers with ES6 support
- Chrome, Firefox, Safari, Edge (latest versions)
- Responsive design works on desktop, tablet, and mobile devices

## File Structure

```
sales-management-system/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## Key Features

### Responsive Design
- Works seamlessly on desktop, tablet, and mobile devices
- Adaptive layout that adjusts to screen size
- Touch-friendly interface for mobile users

### Data Validation
- Input validation for all forms
- Error messages for invalid data
- Prevents negative values and empty fields

### User Experience
- Smooth animations and transitions
- Intuitive navigation between modules
- Clear visual hierarchy and modern design
- Font Awesome icons for better visual appeal

### Export Capabilities
- **CSV Export**: Download filtered data as CSV files
- **PDF Export**: Generate printable PDF reports
- Automatic file naming with current date

## Technical Details

### Local Storage
- Targets, sales, and cost data stored in browser localStorage
- Automatic data persistence
- No server required

### JavaScript Features
- ES6+ syntax
- Modular function organization
- Event-driven architecture
- Real-time calculations and updates

### CSS Features
- CSS Grid and Flexbox for layouts
- CSS Custom Properties for theming
- Smooth animations and transitions
- Mobile-first responsive design

## Support

This is a standalone application that runs entirely in your web browser. No installation or server setup required. Simply open the `index.html` file to start using the system.

## Future Enhancements

Potential improvements could include:
- Data backup and restore functionality
- Advanced analytics and charts
- Multi-user support
- Cloud storage integration
- Advanced reporting features

---

**Note**: This application is designed for local use and stores all data in your browser's localStorage. For business use, consider implementing proper data backup solutions.
