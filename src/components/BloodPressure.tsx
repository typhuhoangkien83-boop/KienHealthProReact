import { useEffect, useState } from "react";

type BPItem={
 id:number;
 date:string;
 sys:number;
 dia:number;
 pulse:number;
 map:number;
 pp:number;
 status:string;
};

export default function BloodPressure(){
 const [sys,setSys]=useState("");
 const [dia,setDia]=useState("");
 const [pulse,setPulse]=useState("");
 const [history,setHistory]=useState<BPItem[]>([]);
 useEffect(()=>{
   const s=localStorage.getItem("bloodPressure");
   if(s) setHistory(JSON.parse(s));
 },[]);
 const s=Number(sys), d=Number(dia), p=Number(pulse);
 const map=!isNaN(s)&&!isNaN(d)?((s+2*d)/3).toFixed(1):"";
 const pp=!isNaN(s)&&!isNaN(d)?String(s-d):"";
 let status="Chưa có dữ liệu";
 if(sys&&dia){
   if(s<120&&d<80) status="Tối ưu";
   else if(s<130&&d<85) status="Bình thường";
   else if(s<140||d<90) status="Tiền tăng huyết áp";
   else if(s<160||d<100) status="THA độ 1";
   else if(s<180||d<110) status="THA độ 2";
   else status="THA độ 3";
 }
 function save(){
   if(!sys||!dia)return;
   const item={id:Date.now(),date:new Date().toLocaleString(),sys:s,dia:d,pulse:p,map:Number(map),pp:Number(pp),status};
   const arr=[item,...history];
   setHistory(arr);
   localStorage.setItem("bloodPressure",JSON.stringify(arr));
 }
 function del(id:number){
   const arr=history.filter(x=>x.id!==id);
   setHistory(arr);
   localStorage.setItem("bloodPressure",JSON.stringify(arr));
 }
 return <div className="card">
 <h2>🩺 Quản lý huyết áp</h2>
 <p>SYS <input value={sys} onChange={e=>setSys(e.target.value)} /></p>
 <p>DIA <input value={dia} onChange={e=>setDia(e.target.value)} /></p>
 <p>Pulse <input value={pulse} onChange={e=>setPulse(e.target.value)} /></p>
 <p>MAP: <b>{map}</b></p>
 <p>Pulse Pressure: <b>{pp}</b></p>
 <p>Đánh giá: <b>{status}</b></p>
 <button onClick={save}>💾 Lưu</button>
 <table border={1} width="100%">
 <thead><tr><th>Ngày</th><th>SYS</th><th>DIA</th><th>Pulse</th><th>MAP</th><th>PP</th><th>Đánh giá</th><th></th></tr></thead>
 <tbody>{history.map(x=><tr key={x.id}><td>{x.date}</td><td>{x.sys}</td><td>{x.dia}</td><td>{x.pulse}</td><td>{x.map}</td><td>{x.pp}</td><td>{x.status}</td><td><button onClick={()=>del(x.id)}>Xóa</button></td></tr>)}</tbody>
 </table>
 </div>
}
