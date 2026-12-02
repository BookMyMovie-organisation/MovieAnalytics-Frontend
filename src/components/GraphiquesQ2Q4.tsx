
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    Tooltip,
    Legend,
  } from 'chart.js';
  
  import type { ChartOptions } from 'chart.js';
  import { Bar, Scatter } from 'react-chartjs-2';
  
  ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    Tooltip,
    Legend
  );
  
  // Q2 : Notes moyennes selon la langue
  export function GraphiqueQ2() {
    const donnees = {
      labels: [
        'Anglais',
        'Français',
        'Espagnol',
        'Japonais',
        'Coréen',
      ],
      datasets: [
        {
          label: 'Note moyenne / 10',
          data: [7.4, 7.1, 7.3, 8.2, 7.9],
          backgroundColor: '#20c9b0',
          borderRadius: 5,
        },
      ],
    };
  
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
          max: 10,
          ticks: {
            color: '#aebdd2',
          },
        },
      },
    };
  
    return (
      <div style={{ height: '230px', marginTop: '24px' }}>
        <Bar data={donnees} options={options} />
      </div>
    );
  }
  
  // Q4 : Popularité et note des films
  type PointFilm = {
    x: number;
    y: number;
  };
  
  const filmsExemples: PointFilm[] = [
    { x: 12, y: 6.5 },
    { x: 25, y: 7.2 },
    { x: 38, y: 6.8 },
    { x: 45, y: 8.1 },
    { x: 53, y: 7.4 },
    { x: 67, y: 8.3 },
    { x: 76, y: 7.8 },
    { x: 89, y: 8.7 },
  ];
  
  // Calcul du coefficient de corrélation de Pearson
  function calculerCorrelation(points: PointFilm[]) {
    const nombre = points.length;
  
    if (nombre < 2) {
      return 0;
    }
  
    let sommeX = 0;
    let sommeY = 0;
  
    for (const point of points) {
      sommeX = sommeX + point.x;
      sommeY = sommeY + point.y;
    }
  
    const moyenneX = sommeX / nombre;
    const moyenneY = sommeY / nombre;
  
    let sommeProduits = 0;
    let sommeCarresX = 0;
    let sommeCarresY = 0;
  
    for (const point of points) {
      const differenceX = point.x - moyenneX;
      const differenceY = point.y - moyenneY;
  
      sommeProduits =
        sommeProduits + differenceX * differenceY;
  
      sommeCarresX =
        sommeCarresX + differenceX * differenceX;
  
      sommeCarresY =
        sommeCarresY + differenceY * differenceY;
    }
  
    const denominateur = Math.sqrt(
      sommeCarresX * sommeCarresY
    );
  
    if (denominateur === 0) {
      return 0;
    }
  
    return sommeProduits / denominateur;
  }
  
  export function GraphiqueQ4() {
    const coefficient = calculerCorrelation(filmsExemples);
  
    const donnees = {
      datasets: [
        {
          label: 'Films',
          data: filmsExemples,
          backgroundColor: '#20c9b0',
          pointRadius: 6,
        },
      ],
    };
  
    const options: ChartOptions<'scatter'> = {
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
          title: {
            display: true,
            text: 'Popularité',
            color: '#aebdd2',
          },
          ticks: {
            color: '#aebdd2',
          },
        },
        y: {
          beginAtZero: true,
          max: 10,
          title: {
            display: true,
            text: 'Note / 10',
            color: '#aebdd2',
          },
          ticks: {
            color: '#aebdd2',
          },
        },
      },
    };
  
    return (
      <>
        <div style={{ height: '230px', marginTop: '24px' }}>
          <Scatter data={donnees} options={options} />
        </div>
  
        <p>
          Coefficient de corrélation :{' '}
          <strong>r = {coefficient.toFixed(2)}</strong>
        </p>
      </>
    );
  }
  