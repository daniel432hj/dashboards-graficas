// Gráfica de barras
new Chart(document.getElementById('barChart'), {
  type: 'bar',
  data: {
    labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'],
    datasets: [{
      label: 'Producción',
      data: [500, 700, 800, 650, 900],
      backgroundColor: 'rgba(45, 106, 79, 0.7)',
      borderColor: '#2d6a4f',
      borderWidth: 2
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } }
  }
});

// Gráfica de pastel
new Chart(document.getElementById('pieChart'), {
  type: 'pie',
  data: {
    labels: ['Jabón', 'Aceite corporal', 'Shampoo'],
    datasets: [{
      data: [40, 35, 25],
      backgroundColor: ['#95d5b2', '#2d6a4f', '#74c69d']
    }]
  }
});

// Gráfica de líneas
new Chart(document.getElementById('lineChart'), {
  type: 'line',
  data: {
    labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'],
    datasets: [{
      label: 'Ventas',
      data: [200, 400, 600, 550, 750],
      fill: true,
      borderColor: '#2d6a4f',
      backgroundColor: 'rgba(45,106,79,0.3)',
      tension: 0.3
    }]
  }
});

// Gráfica de radar
new Chart(document.getElementById('radarChart'), {
  type: 'radar',
  data: {
    labels: ['Sucursal A', 'Sucursal B', 'Sucursal C', 'Sucursal D'],
    datasets: [{
      label: 'Ventas comparativas',
      data: [65, 59, 80, 81],
      backgroundColor: 'rgba(45,106,79,0.2)',
      borderColor: '#2d6a4f',
      pointBackgroundColor: '#2d6a4f'
    }]
  }
});

// Gráfica de doughnut
new Chart(document.getElementById('doughnutChart'), {
  type: 'doughnut',
  data: {
    labels: ['Jabón', 'Aceite', 'Shampoo', 'Crema'],
    datasets: [{
      data: [120, 90, 60, 30],
      backgroundColor: ['#2d6a4f', '#74c69d', '#95d5b2', '#d8f3dc']
    }]
  }
});
