import { useEffect, useState } from "react";

type Item={
 id:number;
 date:string;
 creatinine:number;
 egfr:number;
 ure:number;
 uric:number;
 status:string;
};

export default function Kidney(){
 const [creatinine,setCreatinine]=useState("");
 const [ure,setUre]=useState("");
 const [uric,setUric]=useState("");
 const [history,setHistory]=useState<Item[]>([]);

 useEffect(()=>{
   const s=localStorage.getItem("kidney");
   if(s) setHistory(JSON.parse(s));
 },[]);

 const cr=Number(creatinine);
 const u=Number(ure);
 const ua=Number(uric);

 const egfr=cr>0?(186*Math.pow(cr,-1.154)).toFixed(1):"";

 let status="Chưa có dữ liệu";
 if(cr){
   if(Number(egfr)>=90) status="Chức năng thận bình thường";
   else if(Number(egfr)>=60) status="Giảm nhẹ chức năng thận";
   else if(Number(egfr)>=30) status="CKD giai đoạn 3";
   else if(Number(egfr)>=15) status="CKD giai đoạn 4";
   else status="CKD giai đoạn 5";
 }

 function save(){
   if(!creatinine) return;
   const item:Item={
     id:Date.now(),
     date:new Date().toLocaleString(),
     creatinine:cr,
     egfr:Number(egfr),
     ure:u,
     uric:ua,
     status
   };
   const arr=[item,...history];
   setHistory(arr);
   localStorage.setItem("kidney",JSON.stringify(arr));
 }

 function del(id:number){
   const arr=history.filter(x=>x.id!==id);
   setHistory(arr);
   localStorage.setItem("kidney",JSON.stringify(arr));
 }

 return (
 <div className="card">
   <h2>🩺 Chức năng thận</h2>

   <p>Creatinine (mg/dL)<br/><input value={creatinine} onChange={e=>setCreatinine(e.target.value)} /></p>
   <p>Ure (mmol/L)<br/><input value={ure} onChange={e=>setUre(e.target.value)} /></p>
   <p>Uric Acid (µmol/L)<br/><input value={uric} onChange={e=>setUric(e.target.value)} /></p>

   <p><b>eGFR:</b> {egfr||"--"} mL/ph/1.73m²</p>
   <p><b>Đánh giá:</b> {status}</p>

   <button onClick={save}>💾 Lưu</button>

   <hr/>

   <table border={1} width="100%">
    <thead>
      <tr>
        <th>Ngày</th>
        <th>Creatinine</th>
        <th>eGFR</th>
        <th>Ure</th>
        <th>Uric</th>
        <th>Đánh giá</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      {history.map(x=>(
      <tr key={x.id}>
        <td>{x.date}</td>
        <td>{x.creatinine}</td>
        <td>{x.egfr}</td>
        <td>{x.ure}</td>
        <td>{x.uric}</td>
        <td>{x.status}</td>
        <td><button onClick={()=>del(x.id)}>Xóa</button></td>
      </tr>
      ))}
    </tbody>
   </table>
 </div>
 );
}
