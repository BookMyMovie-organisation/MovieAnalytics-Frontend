
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
  } from 'chart.js';
  
  import type { ChartOptions } from 'chart.js';
  import { Bar } from 'react-chartjs-2';
  
  ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
  );
  
  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#f1f5f9',
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: '#aebdd2',
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: '#aebdd2',
        },
      },
    },
  };
  
  // Q1 : Nombre de films par genre
  export function GraphiqueQ1() {
    const donnees = {
      labels: [
        'Action',
        'Comédie',
        'Drame',
        'Science-fiction',
        'Animation',
      ],
      datasets: [
        {
          label: 'Nombre de films',
          data: [18, 12, 22, 9, 7],
          backgroundColor: '#20c9b0',
          borderRadius: 5,
        },
      ],
    };
  
    return (
      <div style={{ height: '230px', marginTop: '24px' }}>
        <Bar data={donnees} options={options} />
      </div>
    );
  }
  
  // Q3 : Comparaison des notes moyennes par genre
  export function GraphiqueQ3() {
    const donnees = {
      labels: [
        'Action',
        'Comédie',
        'Drame',
        'Science-fiction',
        'Animation',
      ],
      datasets: [
        {
          label: 'Note moyenne du genre',
          data: [7.6, 6.9, 8.0, 7.4, 8.2],
          backgroundColor: '#20c9b0',
          borderRadius: 5,
        },
        {
          label: 'Moyenne de référence',
          data: [7.6, 7.6, 7.6, 7.6, 7.6],
          backgroundColor: '#71839c',
          borderRadius: 5,
        },
      ],
    };
  
    const optionsQ3: ChartOptions<'bar'> = {
      ...options,
      scales: {
        x: {
          ticks: {
            color: '#aebdd2',
          },
        },
        y: {
          beginAtZero: true,
          max: 10,
          ticks: {
            color: '#aebdd2',
          },
        },
      },
    };
  
    return (
      <div style={{ height: '230px', marginTop: '24px' }}>
        <Bar data={donnees} options={optionsQ3} />
      </div>
    );
  }
  