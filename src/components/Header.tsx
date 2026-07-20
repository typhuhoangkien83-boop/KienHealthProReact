import { useEffect, useState } from "react";

export default function Header(){
 const [now,setNow]=useState(new Date());
 useEffect(()=>{
   const t=setInterval(()=>setNow(new Date()),1000);
   return ()=>clearInterval(t);
 },[]);
 return (
 <header style={{
   display:"flex",
   justifyContent:"space-between",
   alignItems:"center",
   padding:"16px 20px",
   background:"#1976d2",
   color:"#fff",
   borderRadius:10,
   marginBottom:20
 }}>
   <div>
     <h1 style={{margin:0}}>🏥 KIEN HEALTH PRO V10</h1>
     <div style={{fontSize:14}}>Quản lý sức khỏe cá nhân</div>
   </div>

   <div style={{textAlign:"right"}}>
     <div><b>{now.toLocaleDateString("vi-VN")}</b></div>
     <div>{now.toLocaleTimeString("vi-VN")}</div>
     <div style={{fontSize:12}}>Version 10 Professional</div>
   </div>
 </header>
 );
}
