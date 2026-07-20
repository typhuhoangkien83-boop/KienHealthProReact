export default function Dashboard(){
const read=(k:string)=>{try{return JSON.parse(localStorage.getItem(k)||"[]")[0]}catch{return null}}
const bp=read("bloodPressure");
const h=read("hba1c");
return (
<div className="card">
<h2>📊 Dashboard</h2>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:16}}>
<div className="card"><h3>💉 HbA1c</h3><p>{h?`${h.hba1c}%`:"Chưa có dữ liệu"}</p><small>{h?.status||""}</small></div>
<div className="card"><h3>🩺 Huyết áp</h3><p>{bp?`${bp.sys}/${bp.dia} mmHg`:"Chưa có dữ liệu"}</p><small>{bp?.status||""}</small></div>
<div className="card"><h3>📈 Tổng quan</h3><p>KIEN HEALTH PRO V10</p><small>Dữ liệu lấy từ LocalStorage</small></div>
</div>
</div>
)}
