import { useEffect, useState } from "react";

type Item={
 id:number;
 date:string;
 weight:number;
 height:number;
 bmi:number;
 ideal:string;
 status:string;
};

export default function Weight(){
 const [weight,setWeight]=useState("");
 const [height,setHeight]=useState("");
 const [history,setHistory]=useState<Item[]>([]);

 useEffect(()=>{
   const s=localStorage.getItem("weight");
   if(s) setHistory(JSON.parse(s));
 },[]);

 const w=Number(weight);
 const h=Number(height)/100;
 const bmi=(w>0&&h>0)?(w/(h*h)):0;

 let status="Chưa có dữ liệu";
 if(bmi){
   if(bmi<18.5) status="Thiếu cân";
   else if(bmi<23) status="Bình thường";
   else if(bmi<25) status="Thừa cân";
   else if(bmi<30) status="Béo phì độ I";
   else status="Béo phì";
 }

 const ideal=(h>0)?`${(18.5*h*h).toFixed(1)} - ${(22.9*h*h).toFixed(1)} kg`:"";

 function save(){
   if(!weight||!height) return;
   const item:Item={
     id:Date.now(),
     date:new Date().toLocaleString(),
     weight:w,
     height:Number(height),
     bmi:Number(bmi.toFixed(1)),
     ideal,
     status
   };
   const arr=[item,...history];
   setHistory(arr);
   localStorage.setItem("weight",JSON.stringify(arr));
 }

 function del(id:number){
   const arr=history.filter(x=>x.id!==id);
   setHistory(arr);
   localStorage.setItem("weight",JSON.stringify(arr));
 }

 return (
 <div className="card">
   <h2>⚖️ Cân nặng & BMI</h2>

   <p>Cân nặng (kg)<br/>
   <input value={weight} onChange={e=>setWeight(e.target.value)}/></p>

   <p>Chiều cao (cm)<br/>
   <input value={height} onChange={e=>setHeight(e.target.value)}/></p>

   <p><b>BMI:</b> {bmi?bmi.toFixed(1):"--"}</p>
   <p><b>Đánh giá:</b> {status}</p>
   <p><b>Cân nặng lý tưởng:</b> {ideal||"--"}</p>

   <button onClick={save}>💾 Lưu</button>

   <hr/>

   <table border={1} width="100%">
    <thead>
      <tr>
        <th>Ngày</th>
        <th>Kg</th>
        <th>BMI</th>
        <th>Đánh giá</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
    {history.map(x=>(
      <tr key={x.id}>
        <td>{x.date}</td>
        <td>{x.weight}</td>
        <td>{x.bmi}</td>
        <td>{x.status}</td>
        <td><button onClick={()=>del(x.id)}>Xóa</button></td>
      </tr>
    ))}
    </tbody>
   </table>
 </div>
 );
}
