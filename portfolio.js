let currentAssets = [...portfolioAssets];
let editModal;

document.addEventListener('DOMContentLoaded', function() {
    editModal = new bootstrap.Modal(document.getElementById('editModal'));
    
    initializeSectorFilter();
    setupEventListeners();
    renderDashboard();
});

function setupEventListeners() {
    document.getElementById('sectorFilter').addEventListener('change', renderDashboard);
    document.getElementById('plThreshold').addEventListener('input', renderDashboard);
    document.getElementById('sortBy').addEventListener('change', renderDashboard);
    document.getElementById('editAssetsBtn').addEventListener('click', openEditModal);
    document.getElementById('saveChangesBtn').addEventListener('click', saveAssetChanges);
}

function initializeSectorFilter() {
    const sectors = [...new Set(currentAssets.map(asset => asset.sector))].sort();
    const sectorFilter = document.getElementById('sectorFilter');
    
    sectors.forEach(sector => {
        const option = document.createElement('option');
        option.value = sector;
        option.textContent = sector;
        sectorFilter.appendChild(option);
    });
}

function calculateAssetMetrics(asset) {
    const cost = asset.shares * asset.purchasePrice;
    const currentValue = asset.shares * asset.currentPrice;
    const plAmount = currentValue - cost;
    const plPercent = (plAmount / cost) * 100;
    
    return {
        cost,
        currentValue,
        plAmount,
        plPercent
    };
}

function calculatePortfolioSummary(assets) {
    let totalCost = 0;
    let totalValue = 0;
    
    assets.forEach(asset => {
        const metrics = calculateAssetMetrics(asset);
        totalCost += metrics.cost;
        totalValue += metrics.currentValue;
    });
    
    const totalPL = totalCost > 0 ? ((totalValue - totalCost) / totalCost) * 100 : 0;
    
    return {
        totalCost,
        totalValue,
        totalPL
    };
}

function filterAssets() {
    const sectorFilter = document.getElementById('sectorFilter').value;
    const plThreshold = parseFloat(document.getElementById('plThreshold').value) || -Infinity;
    
    return currentAssets.filter(asset => {
        const metrics = calculateAssetMetrics(asset);
        const sectorMatch = sectorFilter === 'all' || asset.sector === sectorFilter;
        const plMatch = metrics.plPercent >= plThreshold;
        
        return sectorMatch && plMatch;
    });
}

function sortAssets(assets) {
    const sortBy = document.getElementById('sortBy').value;
    const sorted = [...assets];
    
    switch(sortBy) {
        case 'symbol':
            sorted.sort((a, b) => a.symbol.localeCompare(b.symbol));
            break;
        case 'plPercent':
            sorted.sort((a, b) => {
                const plA = calculateAssetMetrics(a).plPercent;
                const plB = calculateAssetMetrics(b).plPercent;
                return plB - plA;
            });
            break;
        case 'currentValue':
            sorted.sort((a, b) => {
                const valueA = calculateAssetMetrics(a).currentValue;
                const valueB = calculateAssetMetrics(b).currentValue;
                return valueB - valueA;
            });
            break;
    }
    
    return sorted;
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatPercent(value) {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
}

function getColorClass(value) {
    return value >= 0 ? 'text-success' : 'text-danger';
}

function createChart(history) {
    const minValue = Math.min(...history);
    const maxValue = Math.max(...history);
    const range = maxValue - minValue || 1;
    
    const chart = document.createElement('div');
    chart.className = 'chart';
    
    history.forEach(value => {
        const bar = document.createElement('div');
        bar.className = 'chart-bar';
        const height = ((value - minValue) / range) * 100;
        bar.style.height = `${Math.max(height, 5)}%`;
        bar.title = formatCurrency(value);
        chart.appendChild(bar);
    });
    
    return chart;
}

function renderAssetCard(asset) {
    const metrics = calculateAssetMetrics(asset);
    const plColorClass = getColorClass(metrics.plPercent);
    
    const col = document.createElement('div');
    col.className = 'col-lg-6 col-xl-4';
    
    const card = document.createElement('div');
    card.className = 'card asset-card';
    
    const header = document.createElement('div');
    header.className = 'asset-header';
    header.innerHTML = `
        <h3 class="asset-symbol">${asset.symbol}</h3>
        <p class="asset-name">${asset.name}</p>
    `;
    
    const body = document.createElement('div');
    body.className = 'asset-body';
    
    body.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="badge badge-sector bg-secondary">${asset.sector}</span>
            <span class="badge bg-info">${asset.shares} shares</span>
        </div>
        
        <div class="metric">
            <div class="metric-label">Current Value</div>
            <div class="metric-value">${formatCurrency(metrics.currentValue)}</div>
        </div>
        
        <div class="metric">
            <div class="metric-label">Cost Basis</div>
            <div class="metric-value">${formatCurrency(metrics.cost)}</div>
        </div>
        
        <div class="metric">
            <div class="metric-label">P/L Amount</div>
            <div class="metric-value ${plColorClass}">${formatCurrency(metrics.plAmount)}</div>
        </div>
        
        <div class="metric">
            <div class="metric-label">P/L Percentage</div>
            <div class="metric-value ${plColorClass}">${formatPercent(metrics.plPercent)}</div>
        </div>
        
        <div class="chart-container">
            <div class="chart-title">Price History</div>
        </div>
    `;
    
    const chartContainer = body.querySelector('.chart-container');
    const chart = createChart(asset.history);
    chartContainer.appendChild(chart);
    
    card.appendChild(header);
    card.appendChild(body);
    col.appendChild(card);
    
    return col;
}

function updateSummaryPanel(summary) {
    document.getElementById('totalValue').textContent = formatCurrency(summary.totalValue);
    document.getElementById('totalCost').textContent = formatCurrency(summary.totalCost);
    
    const plElement = document.getElementById('totalPL');
    plElement.textContent = formatPercent(summary.totalPL);
    plElement.className = 'card-title ' + getColorClass(summary.totalPL);
}

function renderDashboard() {
    const filteredAssets = filterAssets();
    const sortedAssets = sortAssets(filteredAssets);
    
    const summary = calculatePortfolioSummary(currentAssets);
    updateSummaryPanel(summary);
    
    const container = document.getElementById('assetsContainer');
    container.innerHTML = '';
    
    if (sortedAssets.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-info text-center">
                    No assets match the current filters.
                </div>
            </div>
        `;
        return;
    }
    
    sortedAssets.forEach(asset => {
        container.appendChild(renderAssetCard(asset));
    });
}

function openEditModal() {
    const editForm = document.getElementById('editForm');
    editForm.innerHTML = '';
    
    currentAssets.forEach((asset, index) => {
        const assetItem = document.createElement('div');
        assetItem.className = 'edit-asset-item';
        assetItem.innerHTML = `
            <div class="edit-asset-header">${asset.symbol} - ${asset.name}</div>
            <div class="row g-3">
                <div class="col-md-6">
                    <label class="form-label">Shares</label>
                    <input type="number" class="form-control" 
                           data-index="${index}" 
                           data-field="shares" 
                           value="${asset.shares}" 
                           min="0" 
                           step="1">
                </div>
                <div class="col-md-6">
                    <label class="form-label">Purchase Price ($)</label>
                    <input type="number" class="form-control" 
                           data-index="${index}" 
                           data-field="purchasePrice" 
                           value="${asset.purchasePrice}" 
                           min="0" 
                           step="0.01">
                </div>
            </div>
        `;
        editForm.appendChild(assetItem);
    });
    
    editModal.show();
}

function saveAssetChanges() {
    const inputs = document.querySelectorAll('#editForm input');
    
    inputs.forEach(input => {
        const index = parseInt(input.dataset.index);
        const field = input.dataset.field;
        const value = parseFloat(input.value);
        
        if (!isNaN(value) && value >= 0) {
            currentAssets[index][field] = value;
        }
    });
    
    editModal.hide();
    renderDashboard();
}
