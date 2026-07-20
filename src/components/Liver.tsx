import { useEffect,useState } from "react";

type Item={id:number;date:string;ast:number;alt:number;ggt:number;status:string};

export default function Liver(){
const [ast,setAst]=useState(""); const [alt,setAlt]=useState(""); const [ggt,setGgt]=useState("");
const [history,setHistory]=useState<Item[]>([]);
useEffect(()=>{const s=localStorage.getItem("liver"); if(s) setHistory(JSON.parse(s));},[]);
const A=Number(ast),B=Number(alt),G=Number(ggt);
let status="Bình thường";
if((ast||alt||ggt) && (A>40||B>40||G>60)) status="Men gan tăng";
if((ast||alt||ggt) && (A>100||B>100)) status="Men gan tăng cao";
function save(){
 const item={id:Date.now(),date:new Date().toLocaleString(),ast:A,alt:B,ggt:G,status};
 const arr=[item,...history]; setHistory(arr); localStorage.setItem("liver",JSON.stringify(arr));
}
function del(id:number){const arr=history.filter(x=>x.id!==id); setHistory(arr); localStorage.setItem("liver",JSON.stringify(arr));}
return <div className="card">
<h2>🧪 Chức năng gan</h2>
<p>AST <input value={ast} onChange={e=>setAst(e.target.value)}/></p>
<p>ALT <input value={alt} onChange={e=>setAlt(e.target.value)}/></p>
<p>GGT <input value={ggt} onChange={e=>setGgt(e.target.value)}/></p>
<p><b>Đánh giá:</b> {status}</p>
<button onClick={save}>💾 Lưu</button>
<hr/>
<table border={1} width="100%">
<thead><tr><th>Ngày</th><th>AST</th><th>ALT</th><th>GGT</th><th>Đánh giá</th><th></th></tr></thead>
<tbody>{history.map(x=><tr key={x.id}><td>{x.date}</td><td>{x.ast}</td><td>{x.alt}</td><td>{x.ggt}</td><td>{x.status}</td><td><button onClick={()=>del(x.id)}>Xóa</button></td></tr>)}</tbody>
</table>
</div>
}
