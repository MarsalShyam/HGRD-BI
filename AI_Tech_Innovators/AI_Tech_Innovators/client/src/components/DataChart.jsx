// DataChart.jsx (Handles Step 4: Visualization) [cite: 44]
import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DataChart = ({ data, chartData }) => {
    const chartDataObject = {
        labels: data.map(item => item.label),
        datasets: [
            {
                label: chartData.metric,
                data: data.map(item => item.value),
                backgroundColor: 'rgba(79, 70, 229, 0.7)',
                borderColor: 'rgba(79, 70, 229, 1)',
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'top' },
            title: { display: true, text: chartData.title || 'Data Visualization' },
        },
        scales: {
            y: { beginAtZero: true }
        }
    };

    return (
        <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-xl mt-3 w-full max-w-full">
            <h4 className="text-sm font-medium mb-3 text-gray-600">Generated Visualization:</h4>
            <div className="h-64">
                <Bar data={chartDataObject} options={options} />
            </div>
        </div>
    );
};

export default DataChart;