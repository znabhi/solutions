function solution(D) {
    const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const daysOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    // Initialize result with all days
    const result = {};
    daysOrder.forEach(day => result[day] = 0);
    
    // Step 1: Sum values by day of week
    const dateKeys = Object.keys(D).sort();
    
    // First, collect all values by day
    const daySums = {};
    daysOrder.forEach(day => daySums[day] = 0);
    
    // Track which days have data
    const hasData = {};
    daysOrder.forEach(day => hasData[day] = false);
    
    // Sum values for existing dates
    for (const dateStr of dateKeys) {
        const date = new Date(dateStr);
        const dayIndex = date.getDay(); // 0 = Sunday, 1 = Monday, etc.
        const dayName = DAYS_OF_WEEK[dayIndex];
        daySums[dayName] += D[dateStr];
        hasData[dayName] = true;
    }
    
    // Step 2: Interpolate missing days
    // Copy existing values first
    for (const day of daysOrder) {
        result[day] = daySums[day];
    }
    
    // Interpolate missing values
    for (let i = 0; i < daysOrder.length; i++) {
        const currentDay = daysOrder[i];
        
        if (!hasData[currentDay]) {
            // Find previous day with data
            let prevIndex = i - 1;
            let prevDay = null;
            while (prevIndex >= 0) {
                if (hasData[daysOrder[prevIndex]]) {
                    prevDay = daysOrder[prevIndex];
                    break;
                }
                prevIndex--;
            }
            
            // If no previous day found, wrap around to end
            if (prevDay === null) {
                prevIndex = daysOrder.length - 1;
                while (prevIndex > i) {
                    if (hasData[daysOrder[prevIndex]]) {
                        prevDay = daysOrder[prevIndex];
                        break;
                    }
                    prevIndex--;
                }
            }
            
            // Find next day with data
            let nextIndex = i + 1;
            let nextDay = null;
            while (nextIndex < daysOrder.length) {
                if (hasData[daysOrder[nextIndex]]) {
                    nextDay = daysOrder[nextIndex];
                    break;
                }
                nextIndex++;
            }
            
            // If no next day found, wrap around to beginning
            if (nextDay === null) {
                nextIndex = 0;
                while (nextIndex < i) {
                    if (hasData[daysOrder[nextIndex]]) {
                        nextDay = daysOrder[nextIndex];
                        break;
                    }
                    nextIndex++;
                }
            }
            
            // Calculate mean (average)
            if (prevDay !== null && nextDay !== null) {
                const mean = Math.floor((result[prevDay] + result[nextDay]) / 2);
                result[currentDay] = mean;
                // After interpolation, this day is now "filled"
                hasData[currentDay] = true;
            }
        }
    }
    
    return result;
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { solution };
}