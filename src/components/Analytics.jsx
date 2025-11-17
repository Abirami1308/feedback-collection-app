import React from 'react';
import { useSelector } from 'react-redux';
import { selectAnalytics } from '../redux/feedbackSlice';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
}
 from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);
export default function Analytics(){
  const a = useSelector(selectAnalytics);
  const barData = {
    labels: ['1★','2★','3★','4★','5★'],
    datasets: [{
      label: 'Count',
      data: [a.counts[1] || 0, a.counts[2] || 0, a.counts[3] || 0, a.counts[4] || 0, a.counts[5] || 0],
      backgroundColor: ['#ff6b6b','#f59e0b','#fbbf24','#34d399','#60a5fa'],
      borderRadius: 8,
      barThickness: 28,
    }]
  };
  const pieData = {
    labels: ['5★','4★','3★','2★','1★'],
    datasets: [{
      data: [a.counts[5]||0, a.counts[4]||0, a.counts[3]||0, a.counts[2]||0, a.counts[1]||0],
      backgroundColor: ['#60a5fa','#7c3aed','#fbbf24','#f59e0b','#ff6b6b'],
      hoverOffset: 6
    }]
  };
  return (
    <div>
      <h2 className="page-title">Analytics</h2>
      <div className="card" style={{display:'grid', gridTemplateColumns:'1fr 360px', gap:20, alignItems:'start'}}>
        <div>
          <h3 style={{marginTop:0}}>Summary</h3>
          <p className="small">Total feedback: <strong>{a.total}</strong></p>
          <p className="small">Average rating: <strong>{a.avg}</strong></p>
          <div style={{marginTop:16}}>
            <Bar data={barData} options={{
              plugins:{ legend:{ display:false } },
              scales:{ x:{ grid:{ display:false } }, y:{ beginAtZero:true, ticks:{ stepSize:1 } } }
            }} />
          </div>
        </div>
        <div>
          <h4 style={{marginTop:0}}>Distribution</h4>
          <div className="card" style={{padding:12, margin:0}}>
            <Pie data={pieData} />
          </div>
          <div style={{marginTop:12}}>
            <h4 style={{marginBottom:6}}>Counts</h4>
            <ul style={{paddingLeft:18}}>
              {[5,4,3,2,1].map(r => (
                <li key={r} style={{marginBottom:6}}>{r}★ : <strong>{a.counts[r] || 0}</strong></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="card">
        <h4 style={{marginTop:0}}>Insights</h4>
        <p className="small">Tip: High proportion of 4★/5★ indicates positive responses — consider surveying low-rated users for improvements.</p>
        <p className="small">You can export these numbers as CSV or add trends over time as an enhancement.</p>
      </div>
    </div>
  );
}
