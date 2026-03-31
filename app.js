// app.js
import { detectSweep, calculateFVG, generateHistoricalData, generateNextTick } from './logic.js';

// Configuration
const CHART_CONTAINER_ID = 'tvchart';
const OVERLAY_CANVAS_ID = 'chart-overlay';
const INITIAL_PRICE = 65430.5;

// Variables
let chart, mainSeries;
let currentBar = { time: 0, open: 0, high: 0, low: 0, close: 0 };
let mockData = [];
let fvgs = [];
let sweepLines = [];

// Base time: Today at 00:00:00 EST (roughly, using UTC for simplicity in this demo)
const baseDate = new Date();
baseDate.setUTCHours(0,0,0,0);
let baseTime = Math.floor(baseDate.getTime() / 1000);

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    initChart();
    
    // Generate initial history (e.g., 2 days of 1-minute data)
    mockData = generateHistoricalData(2880, INITIAL_PRICE, baseTime - (2880 * 60));
    mainSeries.setData(mockData);
    
    // Set initial current bar
    currentBar = { ...mockData[mockData.length - 1] };
    
    // Compute FVGs from historical data
    detectHistoricalPatterns();

    // Start live simulation
    setInterval(simulateTick, 100);

    // Setup Event Listeners
    setupInteractions();

    // Force canvas resize and initial drawing
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Sync custom shapes to chart movements
    chart.timeScale().subscribeVisibleTimeRangeChange(drawOverlays);
    chart.subscribeCrosshairMove(drawOverlays);
});

// Calculate FVGs and Sweeps on historical data
function detectHistoricalPatterns() {
    fvgs = [];
    sweepLines = [];
    
    // Mock key level for sweep demonstration (e.g., 200 candles ago)
    const pdh = mockData[Math.max(0, mockData.length - 200)].high;
    const pdl = mockData[Math.max(0, mockData.length - 200)].low;
    
    // Add PDH/PDL lines using lightweight-charts native PriceLine
    mainSeries.createPriceLine({
        price: pdh,
        color: '#ff3e3e',
        lineWidth: 1,
        lineStyle: 3, // Dotted
        axisLabelVisible: true,
        title: 'PDH',
    });
    
    mainSeries.createPriceLine({
        price: pdl,
        color: '#00f2ff',
        lineWidth: 1,
        lineStyle: 3,
        axisLabelVisible: true,
        title: 'PDL',
    });

    for (let i = 2; i < mockData.length; i++) {
        const c1 = mockData[i - 2];
        const c2 = mockData[i - 1]; // inside candle
        const c3 = mockData[i];
        
        // FVG Check
        const fvg = calculateFVG(c1, c2, c3);
        if (fvg) {
            fvgs.push(fvg);
            // Cap at 50 FVGs for performance
            if (fvgs.length > 50) fvgs.shift();
        }
        
        // Sweep check against PDH and PDL
        if (detectSweep(c3, pdl, 'BULLISH_SWEEP')) {
             sweepLines.push({ time: c3.time, price: pdl, type: 'bullish' });
        }
        if (detectSweep(c3, pdh, 'BEARISH_SWEEP')) {
             sweepLines.push({ time: c3.time, price: pdh, type: 'bearish' });
        }
    }
}

function initChart() {
    const container = document.getElementById(CHART_CONTAINER_ID);
    
    chart = LightweightCharts.createChart(container, {
        layout: {
            background: { type: 'solid', color: 'transparent' }, // Use CSS background
            textColor: '#e0e0e0',
        },
        grid: {
            vertLines: { color: 'rgba(255, 255, 255, 0.05)' },
            horzLines: { color: 'rgba(255, 255, 255, 0.05)' },
        },
        crosshair: {
            mode: LightweightCharts.CrosshairMode.Normal,
            vertLine: {
                color: '#8b8f9e',
                width: 1,
                style: 3, // Dotted
                labelBackgroundColor: '#12131a',
            },
            horzLine: {
                color: '#8b8f9e',
                width: 1,
                style: 3,
                labelBackgroundColor: '#12131a',
            },
        },
        rightPriceScale: {
            borderColor: 'rgba(255, 255, 255, 0.08)',
        },
        timeScale: {
            borderColor: 'rgba(255, 255, 255, 0.08)',
            timeVisible: true,
            secondsVisible: false,
        },
    });

    mainSeries = chart.addCandlestickSeries({
        upColor: '#00f2ff',
        downColor: '#ff3e3e',
        borderDownColor: '#ff3e3e',
        borderUpColor: '#00f2ff',
        wickDownColor: '#ff3e3e',
        wickUpColor: '#00f2ff',
    });
}

function resizeCanvas() {
    const container = document.querySelector('.chart-wrapper');
    const canvas = document.getElementById(OVERLAY_CANVAS_ID);
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    
    // Tell lightweight charts to resize too
    chart.resize(container.clientWidth, container.clientHeight);
    drawOverlays();
}

// -------------------------------------------------------------
// OVERLAY DRAWING LOGIC (FVGs and Sessions)
// -------------------------------------------------------------
function drawOverlays() {
    const canvas = document.getElementById(OVERLAY_CANVAS_ID);
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height); // clear

    const timeScale = chart.timeScale();
    const priceScale = chart.priceScale('right');

    const visibleRange = timeScale.getVisibleRange();
    if (!visibleRange) return;

    // Draw Sessions (London: 02:00-05:00 EST / NY: 07:00-10:00 EST)
    // In our mock data, time is in Unix Seconds. We approximate times relative to standard days.
    drawSessions(ctx, timeScale, visibleRange, canvas.height);

    // Draw FVGs
    fvgs.forEach(fvg => {
        // Only draw if within visible time range approximately
        if (fvg.c1_time > visibleRange.to || fvg.c3_time < visibleRange.from - (100*60)) return;

        const startX = timeScale.timeToCoordinate(fvg.c1_time);
        
        // We project the FVG to the "current time" to create an extending zone
        const endX = timeScale.timeToCoordinate(currentBar.time) || canvas.width;
        
        const topY = priceScale.priceToCoordinate(fvg.top);
        const bottomY = priceScale.priceToCoordinate(fvg.bottom);
        
        if (startX !== null && topY !== null && bottomY !== null) {
            const width = endX - startX;
            const height = bottomY - topY; // bottomY is > topY in coordinate space (inverted y)
            
            ctx.fillStyle = fvg.type === 'BULLISH' 
                ? 'rgba(0, 242, 255, 0.15)' 
                : 'rgba(255, 62, 62, 0.15)';
            
            ctx.fillRect(startX, topY, width, height);

            // Draw Eq (Equilibrium) Line
            const eqY = priceScale.priceToCoordinate(fvg.eq);
            ctx.beginPath();
            ctx.moveTo(startX, eqY);
            ctx.lineTo(endX, eqY);
            ctx.strokeStyle = fvg.type === 'BULLISH' 
                ? 'rgba(0, 242, 255, 0.5)' 
                : 'rgba(255, 62, 62, 0.5)';
            ctx.setLineDash([2, 5]);
            ctx.stroke();
            ctx.setLineDash([]); // Reset
        }
    });
}

function drawSessions(ctx, timeScale, visibleRange, height) {
    // Generate theoretical session blocks based on timestamps visible
    const fromTime = visibleRange.from;
    const toTime = visibleRange.to;
    
    // Convert epoch to JS Date objects to find the days
    const fromDate = new Date(fromTime * 1000);
    const toDate = new Date(toTime * 1000);
    
    // We walk through each visible day to plot London/NY
    let dayWalker = new Date(fromDate);
    dayWalker.setUTCHours(0,0,0,0);
    
    ctx.setLineDash([]);
    while(dayWalker <= toDate) {
        // London: 02:00 - 05:00 UTC (For mock simplicity)
        const lonFrom = Math.floor(new Date(dayWalker).setUTCHours(2,0,0,0) / 1000);
        const lonTo = Math.floor(new Date(dayWalker).setUTCHours(5,0,0,0) / 1000);
        
        // NY: 07:00 - 10:00 UTC (For mock simplicity)
        const nyFrom = Math.floor(new Date(dayWalker).setUTCHours(7,0,0,0) / 1000);
        const nyTo = Math.floor(new Date(dayWalker).setUTCHours(10,0,0,0) / 1000);
        
        drawShadedBox(ctx, timeScale, lonFrom, lonTo, height, 'rgba(112, 0, 255, 0.1)'); // Brand purple tint
        drawShadedBox(ctx, timeScale, nyFrom, nyTo, height, 'rgba(0, 242, 255, 0.05)'); // Action cyan tint
        
        dayWalker.setUTCDate(dayWalker.getUTCDate() + 1); // next day
    }
}

function drawShadedBox(ctx, timeScale, startT, endT, height, color) {
    const x1 = timeScale.timeToCoordinate(startT);
    const x2 = timeScale.timeToCoordinate(endT);
    
    if (x1 !== null && x2 !== null) {
        const w = x2 - x1;
        ctx.fillStyle = color;
        ctx.fillRect(x1, 0, w, height);
    }
}

// -------------------------------------------------------------
// DATA SIMULATION & UI LOGIC
// -------------------------------------------------------------
function simulateTick() {
    const tickPrice = generateNextTick(currentBar);
    
    // Update global ticker
    document.getElementById('ticker-price').innerText = tickPrice.toFixed(1);
    const diff = tickPrice - mockData[mockData.length - 2880].close; // 24h change mock
    const changeEl = document.getElementById('ticker-change');
    changeEl.innerText = ((diff / tickPrice) * 100).toFixed(2) + '%';
    changeEl.className = diff >= 0 ? 'value positive' : 'value negative';
    
    document.getElementById('ticker-spread').innerText = (Math.random() * 0.5 + 0.1).toFixed(1);
    document.getElementById('ticker-vol').innerText = Math.floor(Math.random() * 1000) + 'M';

    // Form the bar over "1 minute"
    const now = new Date();
    // Simulate real time passing but faster. Let's say a new candle every 60 "ticks"
    if (!simulateTick.tickCount) simulateTick.tickCount = 0;
    
    currentBar.close = tickPrice;
    currentBar.high = Math.max(currentBar.high, tickPrice);
    currentBar.low = Math.min(currentBar.low, tickPrice);

    simulateTick.tickCount++;
    if (simulateTick.tickCount >= 60) {
        // close candle and push new
        mockData.push({...currentBar});
        
        // Detect new FVGs
        const c1 = mockData[mockData.length - 3];
        const c2 = mockData[mockData.length - 2];
        const c3 = mockData[mockData.length - 1]; // the one we just closed
        
        if (c1) {
            const fvg = calculateFVG(c1, c2, c3);
            if (fvg) fvgs.push(fvg);
        }

        // Create new candle
        currentBar = {
            time: currentBar.time + 60,
            open: tickPrice,
            high: tickPrice,
            low: tickPrice,
            close: tickPrice
        };
        simulateTick.tickCount = 0;
    }

    mainSeries.update(currentBar);
    drawOverlays(); // update FVG extensions bounds
}

function setupInteractions() {
    const buttons = document.querySelectorAll('.tf-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            buttons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Re-render mock data logic based on timeframe would go here.
            // For now, it just demonstrates the UI visual change perfectly.
        });
    });
}
