import './App.css'
import { Chart } from 'react-google-charts'

export default function App() {
  const chartHeight = 'clamp(320px, 58vh, 720px)';
  return (
    <div className="page">
      <section className="chart-block">
        <h2 className="chart-title">Gráfico de Pizza</h2>
        <Chart
          chartType="PieChart"
          width="100%"
          height={chartHeight}
          data={[
            ['Categoria', 'Quantidade'],
            ['Eletrônicos', 8],
            ['Roupas', 10],
            ['Casa', 6],
            ['Livros', 4],
            ['Esportes', 5],
          ]}
          options={{ legend: { position: 'right' }, chartArea: { width: '90%', height: '80%' } }}
        />
      </section>

      <section className="chart-block">
        <h2 className="chart-title">Gráfico de Barras</h2>
        <Chart
          chartType="BarChart"
          width="100%"
          height={chartHeight}
          data={[
            ['Mês', 'Vendas'],
            ['Jan', 1000],
            ['Fev', 1170],
            ['Mar', 660],
            ['Abr', 1030],
            ['Mai', 850],
            ['Jun', 1250],
          ]}
          options={{ legend: { position: 'none' }, chartArea: { width: '90%', height: '80%' } }}
        />
      </section>

      <section>
        <h2 className="chart-title">Gráfico de Linhas</h2>
        <Chart
          chartType="LineChart"
          width="100%"
          height={chartHeight}
          data={[
            ['Dia', 'Visitantes'],
            ['Seg', 200],
            ['Ter', 250],
            ['Qua', 220],
            ['Qui', 300],
            ['Sex', 280],
            ['Sáb', 350],
            ['Dom', 310],
          ]}
          options={{ legend: { position: 'none' }, curveType: 'function', chartArea: { width: '90%', height: '80%' } }}
        />
      </section>
    </div>
  );
}
