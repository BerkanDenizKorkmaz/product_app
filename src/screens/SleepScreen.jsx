import React, { useState } from 'react';
import '../App.css'; 

export default function SleepScreen() {
  // 1. State to track the currently selected timeframe
  const [timeframe, setTimeframe] = useState('week');

  // 2. Data dictionary for Day, Week, and Month
  const sleepData = {
    day: {
      score: 82,
      scoreText: 'Good',
      timeInBed: '22.05 PM - 04.10 AM',
      timeAsleep: '5hr 54m',
      wakeupTime: '04.15',
      footerText: 'You slept well',
      detail1: '22.15', detail1Label: 'Bed Time',
      detail2: '04.25', detail2Label: 'Wake Up Time',
      detail3: '5hr 34m', detail3Label: 'Total Duration',
      chartYAxis: ['8 h', '6 h', '4 h', '2 h', '0 h'],
      // For a single day, we can show sleep stages (Deep, Light, REM, Awake)
      chartData: [
        { label: 'Deep', value: 2.5, max: 8 },
        { label: 'Light', value: 4.1, max: 8 },
        { label: 'REM', value: 1.2, max: 8 },
        { label: 'Awk', value: 0.2, max: 8 },
      ],
      improvementScore: 76,
      improvementText: 'Your sleep improved by 6 % from yesterday',
      ringColor: '#3B5998'
    },
    week: {
      score: 75,
      scoreText: 'Fair',
      timeInBed: 'Weekly Average',
      timeAsleep: '6hr 10m',
      wakeupTime: '06.30',
      footerText: 'Consistent sleep schedule',
      detail1: '23.00', detail1Label: 'Avg Bed Time',
      detail2: '06.45', detail2Label: 'Avg Wake Up',
      detail3: '6hr 15m', detail3Label: 'Avg Duration',
      chartYAxis: ['12 h', '8 h', '6 h', '4 h', '2 h', '0 h'],
      // The original 7-day data you provided
      chartData: [
        { label: 'Sun', value: 7.0, max: 12 },
        { label: 'Mon', value: 5.8, max: 12 },
        { label: 'Tue', value: 5.1, max: 12 },
        { label: 'Wed', value: 6.2, max: 12 },
        { label: 'Thu', value: 4.5, max: 12 },
        { label: 'Fri', value: 6.1, max: 12 },
        { label: 'Sat', value: 7.2, max: 12 },
      ],
      improvementScore: 54,
      improvementText: 'Your sleep improved by 4 % from last week',
      ringColor: '#8C72FF'
    },
    month: {
      score: 88,
      scoreText: 'Excellent',
      timeInBed: 'Monthly Average',
      timeAsleep: '7hr 05m',
      wakeupTime: '07.00',
      footerText: 'Great recovery this month',
      detail1: '22.30', detail1Label: 'Avg Bed Time',
      detail2: '07.15', detail2Label: 'Avg Wake Up',
      detail3: '7hr 20m', detail3Label: 'Avg Duration',
      chartYAxis: ['12 h', '8 h', '6 h', '4 h', '2 h', '0 h'],
      // 4 weeks of data
      chartData: [
        { label: 'Wk 1', value: 6.5, max: 12 },
        { label: 'Wk 2', value: 7.2, max: 12 },
        { label: 'Wk 3', value: 5.9, max: 12 },
        { label: 'Wk 4', value: 8.1, max: 12 },
      ],
      improvementScore: 92,
      improvementText: 'Your sleep improved by 12 % from last month',
      ringColor: '#4CAF50' // A green hue for excellent sleep
    }
  };

  // 3. Get the data for the currently active timeframe
  const currentData = sleepData[timeframe];

  return (
    <div className="sleep-screen-container">
      
      {/* Top Toggle Switch */}
      <div className="time-toggle-container">
        {/* We add onClick handlers to change the state, and dynamically apply the 'active' class */}
        <button 
          className={`toggle-btn ${timeframe === 'day' ? 'active' : ''}`}
          onClick={() => setTimeframe('day')}
        >
          Day
        </button>
        <button 
          className={`toggle-btn ${timeframe === 'week' ? 'active' : ''}`}
          onClick={() => setTimeframe('week')}
        >
          Week
        </button>
        <button 
          className={`toggle-btn ${timeframe === 'month' ? 'active' : ''}`}
          onClick={() => setTimeframe('month')}
        >
          Month
        </button>
      </div>

      {/* Main Sleep Quality Card */}
      <div className="sleep-card main-quality-card">
        <div className="quality-left">
          <div 
            className="circular-progress large" 
            style={{ background: `conic-gradient(${currentData.ringColor} ${currentData.score}%, #1C2942 0deg)` }}
          >
            <div className="inner-circle large-inner">
              <span className="score-number">{currentData.score}</span>
              <span className="score-text">{currentData.scoreText}</span>
            </div>
          </div>
          <span className="quality-label">Sleep Quality</span>
        </div>

        <div className="quality-right">
          <div className="stat-group">
            <span className="stat-value highlight">{currentData.timeInBed}</span>
            <span className="stat-title">Time in bed</span>
          </div>
          <div className="stat-row-split">
            <div className="stat-group">
              <span className="stat-value">{currentData.timeAsleep}</span>
              <span className="stat-title">Time asleep</span>
            </div>
            <div className="stat-group">
              <span className="stat-value">{currentData.wakeupTime}</span>
              <span className="stat-title">Wakeup time</span>
            </div>
          </div>
          <p className="sleep-footer-text">{currentData.footerText}</p>
        </div>
      </div>

      {/* Sleep Detail Card */}
      <div className="sleep-card detail-card">
        <h3 className="card-heading">Sleep Detail</h3>
        <div className="detail-grid">
          <div className="detail-item">
            <span className="detail-val">{currentData.detail1}</span>
            <span className="detail-label"><strong className="white-text">{currentData.detail1Label}</strong></span>
          </div>
          <div className="detail-item">
            <span className="detail-val">{currentData.detail2}</span>
            <span className="detail-label"><strong className="white-text">{currentData.detail2Label}</strong></span>
          </div>
          <div className="detail-item">
            <span className="detail-val">{currentData.detail3}</span>
            <span className="detail-label"><strong className="white-text">{currentData.detail3Label}</strong></span>
          </div>
        </div>
      </div>

      {/* Bar Chart Card */}
      <div className="sleep-card chart-card">
        <div className="chart-container">
          <div className="y-axis">
            {currentData.chartYAxis.map((label, index) => (
              <span key={index}>{label}</span>
            ))}
          </div>
          <div className="chart-bars">
            {currentData.chartData.map((item, index) => (
              <div key={index} className="bar-wrapper">
                <div className="bar-track">
                  <div 
                    className="bar-fill" 
                    // Dynamic color matching the main ring, just for visual flair
                    style={{ 
                      height: `${(item.value / item.max) * 100}%`,
                      backgroundColor: currentData.ringColor 
                    }}
                  ></div>
                </div>
                <span className="x-axis-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Improvement Card */}
      <div className="sleep-card improvement-card">
        <div 
          className="circular-progress small" 
          style={{ background: `conic-gradient(${currentData.ringColor} ${currentData.improvementScore}%, #2A2438 0deg)` }}
        >
          <div className="inner-circle small-inner">
            <span className="small-score">{currentData.improvementScore} %</span>
          </div>
        </div>
        <p className="improvement-text">{currentData.improvementText}</p>
      </div>

    </div>
  );
}