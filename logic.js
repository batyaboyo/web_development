// logic.js
// Core Mathematical Logic for Tradouh BSE Model

/**
 * A. Liquidity Sweep Detection (The "S")
 * A sweep is defined as a wick penetration of a key level without a candle body close.
 */
export function detectSweep(currentCandle, keyLevel, type) {
    if (type === 'BULLISH_SWEEP') {
        // Price dips below level but closes back above it
        return currentCandle.low < keyLevel && currentCandle.close > keyLevel;
    } else if (type === 'BEARISH_SWEEP') {
        // Price spikes above level but closes back below it
        return currentCandle.high > keyLevel && currentCandle.close < keyLevel;
    }
    return false;
}

/**
 * B. Fair Value Gap (FVG) Precision (The "E")
 * An FVG occurs when there is a literal gap between the wicks of Candle 1 and Candle 3.
 */
export function calculateFVG(c1, c2, c3) {
    // Bullish FVG: Low of 3rd candle is higher than High of 1st candle
    if (c3.low > c1.high) {
        return { type: 'BULLISH', top: c3.low, bottom: c1.high, eq: (c3.low + c1.high) / 2, c1_time: c1.time, c3_time: c3.time };
    }
    // Bearish FVG: High of 3rd candle is lower than Low of 1st candle
    if (c3.high < c1.low) {
        return { type: 'BEARISH', top: c1.low, bottom: c3.high, eq: (c1.low + c3.high) / 2, c1_time: c1.time, c3_time: c3.time };
    }
    return null;
}

/**
 * C. Mock Data Generator
 * Simulates a realistic real-time trading feed
 */
export function generateHistoricalData(count, startPrice, baseTime) {
    let price = startPrice;
    let time = baseTime;
    const data = [];

    for (let i = 0; i < count; i++) {
        // Random walk
        const volatility = price * 0.0015; // 0.15% volatility
        const open = price;
        const close = open + (Math.random() - 0.5) * volatility;
        const high = Math.max(open, close) + Math.random() * volatility * 0.5;
        const low = Math.min(open, close) - Math.random() * volatility * 0.5;

        data.push({ time, open, high, low, close });

        price = close;
        time += 60; // 1 minute interval (in seconds)
    }
    return data;
}

export function generateNextTick(lastCandle) {
    const volatility = lastCandle.close * 0.0005; // Tight tick volatility
    let close = lastCandle.close + (Math.random() - 0.5) * volatility;
    
    // Add occasional spikes to trigger sweeps/FVGs
    if (Math.random() > 0.95) {
        close += (Math.random() - 0.5) * volatility * 10;
    }
    
    return close;
}
