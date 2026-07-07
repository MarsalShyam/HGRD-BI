// DataChart.jsx
import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DataChart = ({ data, chartData }) => {
    if (!data || !chartData) return null;

    const chartDataObject = {
        labels: data.map(item => item.label),
        datasets: [
            {
                label: chartData.metric,
                data: data.map(item => item.value),
                backgroundColor: 'rgba(99, 102, 241, 0.65)',
                borderColor: 'rgba(99, 102, 241, 1)',
                borderWidth: 1.5,
                borderRadius: 6,
                borderSkipped: false,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { 
                position: 'top',
                labels: {
                    color: '#9ca3af',
                    font: { size: 10, family: 'Inter' }
                }
            },
            title: { 
                display: true, 
                text: chartData.title || 'Inference Aggregation',
                color: '#f3f4f6',
                font: { size: 12, weight: 'bold', family: 'Inter' }
            },
        },
        scales: {
            x: {
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: { color: '#9ca3af', font: { size: 9 } }
            },
            y: { 
                beginAtZero: true,
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: { color: '#9ca3af', font: { size: 9 } }
            }
        }
    };

    return (
        <div className="p-4 bg-slate-900/40 border border-white/5 rounded-xl shadow-inner w-full max-w-full">
            <div className="h-60">
                <Bar data={chartDataObject} options={options} />
            </div>
        </div>
    );
};

export default DataChart;