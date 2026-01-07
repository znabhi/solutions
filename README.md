# Day-wise Data Aggregation Solution

A JavaScript solution that aggregates daily values by day of week with interpolation for missing days.

## Problem Statement

Given a dictionary with dates (YYYY-MM-DD) as keys and integers as values:
1. Aggregate values by day of week (Monday to Sunday)
2. For missing days in the output, interpolate using the mean of previous and next available days
3. Return a dictionary with day names as keys and aggregated/interpolated values

## Features

- Aggregates values by day of week
- Interpolates missing days using mean of adjacent days
- Handles edge cases and boundary conditions
- Comprehensive unit tests included
- Efficient algorithm with O(n log n) time complexity

## Requirements

- Node.js (v14 or higher)
- npm or yarn

## Installation

```bash
npm install