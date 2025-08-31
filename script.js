// Global data storage
let targets = JSON.parse(localStorage.getItem('targets')) || [];
let sales = JSON.parse(localStorage.getItem('sales')) || [];
let totalCost = parseFloat(localStorage.getItem('totalCost')) || 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupNavigation();
    updateProductDropdowns();
    renderTargets();
    renderSales();
    calculateFinance();
});

// Initialize application
function initializeApp() {
    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('sale-date').value = today;
    
    // Update displays
    updateTotalTargetValue();
    updateFinanceDisplay();
}

// Navigation functionality
function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const modules = document.querySelectorAll('.module');
    
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetModule = button.getAttribute('data-module');
            
            // Update active button
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Show target module
            modules.forEach(module => {
                module.classList.remove('active');
                if (module.id === `${targetModule}-module`) {
                    module.classList.add('active');
                }
            });
        });
    });
}

// Target Module Functions
function addTarget() {
    const productName = document.getElementById('product-name').value.trim();
    const productPrice = parseFloat(document.getElementById('product-price').value);
    const targetQuantity = parseInt(document.getElementById('target-quantity').value);
    
    if (!productName || isNaN(productPrice) || isNaN(targetQuantity)) {
        alert('Please fill in all fields with valid values.');
        return;
    }
    
    if (productPrice <= 0 || targetQuantity <= 0) {
        alert('Price and quantity must be greater than 0.');
        return;
    }
    
    const target = {
        id: Date.now(),
        productName: productName,
        price: productPrice,
        quantity: targetQuantity,
        totalValue: productPrice * targetQuantity,
        createdAt: new Date().toISOString()
    };
    
    targets.push(target);
    saveTargets();
    updateProductDropdowns();
    renderTargets();
    clearTargetForm();
}

function deleteTarget(id) {
    targets = targets.filter(target => target.id !== id);
    saveTargets();
    updateProductDropdowns();
    renderTargets();
}

function renderTargets() {
    const container = document.getElementById('targets-container');
    container.innerHTML = '';
    
    if (targets.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #8686AC;">No targets added yet.</p>';
        return;
    }
    
    targets.forEach(target => {
        const targetElement = document.createElement('div');
        targetElement.className = 'target-item';
        targetElement.innerHTML = `
            <div class="target-info">
                <h4>${target.productName}</h4>
                <p>Price: $${target.price.toFixed(2)} | Quantity: ${target.quantity} | Total: $${target.totalValue.toFixed(2)}</p>
            </div>
            <div class="target-actions">
                <button class="btn-delete" onclick="deleteTarget(${target.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        container.appendChild(targetElement);
    });
    
    updateTotalTargetValue();
}

function updateTotalTargetValue() {
    const totalValue = targets.reduce((sum, target) => sum + target.totalValue, 0);
    document.getElementById('total-target-value').textContent = `$${totalValue.toFixed(2)}`;
}

function clearTargetForm() {
    document.getElementById('product-name').value = '';
    document.getElementById('product-price').value = '';
    document.getElementById('target-quantity').value = '';
}

// Sales Module Functions
function addSale() {
    const saleDate = document.getElementById('sale-date').value;
    const saleProduct = document.getElementById('sale-product').value;
    const saleQuantity = parseInt(document.getElementById('sale-quantity').value);
    const salePrice = parseFloat(document.getElementById('sale-price').value);
    
    if (!saleDate || !saleProduct || isNaN(saleQuantity) || isNaN(salePrice)) {
        alert('Please fill in all fields with valid values.');
        return;
    }
    
    if (saleQuantity <= 0 || salePrice <= 0) {
        alert('Quantity and price must be greater than 0.');
        return;
    }
    
    const sale = {
        id: Date.now(),
        date: saleDate,
        product: saleProduct,
        quantity: saleQuantity,
        price: salePrice,
        totalValue: saleQuantity * salePrice,
        createdAt: new Date().toISOString()
    };
    
    sales.push(sale);
    saveSales();
    renderSales();
    clearSaleForm();
    calculateFinance();
}

function deleteSale(id) {
    sales = sales.filter(sale => sale.id !== id);
    saveSales();
    renderSales();
    calculateFinance();
}

function renderSales() {
    const container = document.getElementById('sales-container');
    container.innerHTML = '';
    
    if (sales.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #8686AC;">No sales recorded yet.</p>';
        return;
    }
    
    // Sort sales by date (newest first)
    const sortedSales = [...sales].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    sortedSales.forEach(sale => {
        const saleElement = document.createElement('div');
        saleElement.className = 'sale-item';
        saleElement.innerHTML = `
            <div class="sale-info">
                <h4>${sale.product}</h4>
                <p>Date: ${formatDate(sale.date)} | Quantity: ${sale.quantity} | Price: $${sale.price.toFixed(2)} | Total: $${sale.totalValue.toFixed(2)}</p>
            </div>
            <div class="target-actions">
                <button class="btn-delete" onclick="deleteSale(${sale.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        container.appendChild(saleElement);
    });
}

function clearSaleForm() {
    document.getElementById('sale-quantity').value = '';
    document.getElementById('sale-price').value = '';
    document.getElementById('sale-product').value = '';
}

// Finance Module Functions
function calculateFinance() {
    const totalSalesValue = sales.reduce((sum, sale) => sum + sale.totalValue, 0);
    const profit = totalSalesValue - totalCost;
    
    document.getElementById('total-sales').textContent = `$${totalSalesValue.toFixed(2)}`;
    document.getElementById('display-total-cost').textContent = `$${totalCost.toFixed(2)}`;
    document.getElementById('total-profit').textContent = `$${profit.toFixed(2)}`;
    
    // Update report module as well
    updateReportDisplay();
}

function updateFinanceDisplay() {
    calculateFinance();
}

function filterFinance() {
    const dateFrom = document.getElementById('finance-date-from').value;
    const dateTo = document.getElementById('finance-date-to').value;
    const productFilter = document.getElementById('finance-product-filter').value;
    
    let filteredSales = [...sales];
    
    if (dateFrom) {
        filteredSales = filteredSales.filter(sale => sale.date >= dateFrom);
    }
    
    if (dateTo) {
        filteredSales = filteredSales.filter(sale => sale.date <= dateTo);
    }
    
    if (productFilter) {
        filteredSales = filteredSales.filter(sale => sale.product === productFilter);
    }
    
    const filteredTotalSales = filteredSales.reduce((sum, sale) => sum + sale.totalValue, 0);
    const filteredProfit = filteredTotalSales - totalCost;
    
    document.getElementById('total-sales').textContent = `$${filteredTotalSales.toFixed(2)}`;
    document.getElementById('total-profit').textContent = `$${filteredProfit.toFixed(2)}`;
}

// Report Module Functions
function generateReport() {
    const dateFrom = document.getElementById('report-date-from').value;
    const dateTo = document.getElementById('report-date-to').value;
    const productFilter = document.getElementById('report-product-filter').value;
    
    let filteredSales = [...sales];
    
    if (dateFrom) {
        filteredSales = filteredSales.filter(sale => sale.date >= dateFrom);
    }
    
    if (dateTo) {
        filteredSales = filteredSales.filter(sale => sale.date <= dateTo);
    }
    
    if (productFilter) {
        filteredSales = filteredSales.filter(sale => sale.product === productFilter);
    }
    
    const totalSalesValue = filteredSales.reduce((sum, sale) => sum + sale.totalValue, 0);
    const totalTargetValue = targets.reduce((sum, target) => sum + target.totalValue, 0);
    const profit = totalSalesValue - totalCost;
    
    document.getElementById('report-total-sales').textContent = `$${totalSalesValue.toFixed(2)}`;
    document.getElementById('report-total-cost').textContent = `$${totalCost.toFixed(2)}`;
    document.getElementById('report-total-profit').textContent = `$${profit.toFixed(2)}`;
    document.getElementById('report-total-target').textContent = `$${totalTargetValue.toFixed(2)}`;
    
    renderReportTable(filteredSales);
}

function renderReportTable(salesData) {
    const container = document.getElementById('report-table-container');
    container.innerHTML = '';
    
    if (salesData.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #8686AC;">No data available for the selected filters.</p>';
        return;
    }
    
    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';
    table.style.marginTop = '20px';
    
    table.innerHTML = `
        <thead>
            <tr style="background: #505081; color: white;">
                <th style="padding: 12px; text-align: left; border-bottom: 2px solid #8686AC;">Date</th>
                <th style="padding: 12px; text-align: left; border-bottom: 2px solid #8686AC;">Product</th>
                <th style="padding: 12px; text-align: right; border-bottom: 2px solid #8686AC;">Quantity</th>
                <th style="padding: 12px; text-align: right; border-bottom: 2px solid #8686AC;">Price</th>
                <th style="padding: 12px; text-align: right; border-bottom: 2px solid #8686AC;">Total</th>
            </tr>
        </thead>
        <tbody>
            ${salesData.map(sale => `
                <tr style="border-bottom: 1px solid #505081;">
                    <td style="padding: 12px; color: #ffffff;">${formatDate(sale.date)}</td>
                    <td style="padding: 12px; color: #ffffff;">${sale.product}</td>
                    <td style="padding: 12px; text-align: right; color: #ffffff;">${sale.quantity}</td>
                    <td style="padding: 12px; text-align: right; color: #ffffff;">$${sale.price.toFixed(2)}</td>
                    <td style="padding: 12px; text-align: right; color: #ffffff;">$${sale.totalValue.toFixed(2)}</td>
                </tr>
            `).join('')}
        </tbody>
    `;
    
    container.appendChild(table);
}

function updateReportDisplay() {
    const totalSalesValue = sales.reduce((sum, sale) => sum + sale.totalValue, 0);
    const totalTargetValue = targets.reduce((sum, target) => sum + target.totalValue, 0);
    const profit = totalSalesValue - totalCost;
    
    document.getElementById('report-total-sales').textContent = `$${totalSalesValue.toFixed(2)}`;
    document.getElementById('report-total-cost').textContent = `$${totalCost.toFixed(2)}`;
    document.getElementById('report-total-profit').textContent = `$${profit.toFixed(2)}`;
    document.getElementById('report-total-target').textContent = `$${totalTargetValue.toFixed(2)}`;
}

// Download Functions
function downloadCSV() {
    const dateFrom = document.getElementById('report-date-from').value;
    const dateTo = document.getElementById('report-date-to').value;
    const productFilter = document.getElementById('report-product-filter').value;
    
    let filteredSales = [...sales];
    
    if (dateFrom) {
        filteredSales = filteredSales.filter(sale => sale.date >= dateFrom);
    }
    
    if (dateTo) {
        filteredSales = filteredSales.filter(sale => sale.date <= dateTo);
    }
    
    if (productFilter) {
        filteredSales = filteredSales.filter(sale => sale.product === productFilter);
    }
    
    const totalSalesValue = filteredSales.reduce((sum, sale) => sum + sale.totalValue, 0);
    const totalTargetValue = targets.reduce((sum, target) => sum + target.totalValue, 0);
    const profit = totalSalesValue - totalCost;
    
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Sales Management Report\n\n";
    csvContent += "Summary\n";
    csvContent += "Total Sales,$" + totalSalesValue.toFixed(2) + "\n";
    csvContent += "Total Cost,$" + totalCost.toFixed(2) + "\n";
    csvContent += "Total Profit,$" + profit.toFixed(2) + "\n";
    csvContent += "Total Target Value,$" + totalTargetValue.toFixed(2) + "\n\n";
    csvContent += "Detailed Sales\n";
    csvContent += "Date,Product,Quantity,Price,Total\n";
    
    filteredSales.forEach(sale => {
        csvContent += `${sale.date},${sale.product},${sale.quantity},$${sale.price.toFixed(2)},$${sale.totalValue.toFixed(2)}\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `sales_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function downloadPDF() {
    // Simple PDF generation using browser print functionality
    const printWindow = window.open('', '_blank');
    const dateFrom = document.getElementById('report-date-from').value;
    const dateTo = document.getElementById('report-date-to').value;
    const productFilter = document.getElementById('report-product-filter').value;
    
    let filteredSales = [...sales];
    
    if (dateFrom) {
        filteredSales = filteredSales.filter(sale => sale.date >= dateFrom);
    }
    
    if (dateTo) {
        filteredSales = filteredSales.filter(sale => sale.date <= dateTo);
    }
    
    if (productFilter) {
        filteredSales = filteredSales.filter(sale => sale.product === productFilter);
    }
    
    const totalSalesValue = filteredSales.reduce((sum, sale) => sum + sale.totalValue, 0);
    const totalTargetValue = targets.reduce((sum, target) => sum + target.totalValue, 0);
    const profit = totalSalesValue - totalCost;
    
    printWindow.document.write(`
        <html>
        <head>
            <title>Sales Management Report</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #272757; }
                .summary { background: #f5f5f5; padding: 20px; margin: 20px 0; border-radius: 8px; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
                th { background: #505081; color: white; }
                .total { font-weight: bold; background: #f0f0f0; }
            </style>
        </head>
        <body>
            <h1>Sales Management Report</h1>
            <div class="summary">
                <h2>Summary</h2>
                <p><strong>Total Sales:</strong> $${totalSalesValue.toFixed(2)}</p>
                <p><strong>Total Cost:</strong> $${totalCost.toFixed(2)}</p>
                <p><strong>Total Profit:</strong> $${profit.toFixed(2)}</p>
                <p><strong>Total Target Value:</strong> $${totalTargetValue.toFixed(2)}</p>
            </div>
            <h2>Detailed Sales</h2>
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${filteredSales.map(sale => `
                        <tr>
                            <td>${formatDate(sale.date)}</td>
                            <td>${sale.product}</td>
                            <td>${sale.quantity}</td>
                            <td>$${sale.price.toFixed(2)}</td>
                            <td>$${sale.totalValue.toFixed(2)}</td>
                        </tr>
                    `).join('')}
                    <tr class="total">
                        <td colspan="4"><strong>Total</strong></td>
                        <td><strong>$${totalSalesValue.toFixed(2)}</strong></td>
                    </tr>
                </tbody>
            </table>
        </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
}

// Utility Functions
function updateProductDropdowns() {
    const productNames = [...new Set(targets.map(target => target.productName))];
    const dropdowns = [
        'sale-product',
        'finance-product-filter',
        'report-product-filter'
    ];
    
    dropdowns.forEach(dropdownId => {
        const dropdown = document.getElementById(dropdownId);
        const currentValue = dropdown.value;
        
        // Clear existing options except the first one
        dropdown.innerHTML = dropdownId === 'sale-product' ? 
            '<option value="">Select product</option>' : 
            '<option value="">All Products</option>';
        
        productNames.forEach(productName => {
            const option = document.createElement('option');
            option.value = productName;
            option.textContent = productName;
            dropdown.appendChild(option);
        });
        
        // Restore previous selection if it still exists
        if (productNames.includes(currentValue)) {
            dropdown.value = currentValue;
        }
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function saveTargets() {
    localStorage.setItem('targets', JSON.stringify(targets));
}

function saveSales() {
    localStorage.setItem('sales', JSON.stringify(sales));
}

// Event Listeners
document.getElementById('total-cost').addEventListener('input', function() {
    totalCost = parseFloat(this.value) || 0;
    localStorage.setItem('totalCost', totalCost.toString());
    calculateFinance();
});

// Auto-calculate when price or quantity changes in sale form
document.getElementById('sale-price').addEventListener('input', function() {
    const quantity = parseInt(document.getElementById('sale-quantity').value) || 0;
    const price = parseFloat(this.value) || 0;
    // You could add a total display here if needed
});

document.getElementById('sale-quantity').addEventListener('input', function() {
    const quantity = parseInt(this.value) || 0;
    const price = parseFloat(document.getElementById('sale-price').value) || 0;
    // You could add a total display here if needed
});
