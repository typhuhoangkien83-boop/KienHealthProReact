import { useEffect, useState } from "react";

type Item={
 id:number;
 date:string;
 protein:string;
 glucose:string;
 ketone:string;
 blood:string;
 nitrite:string;
 leukocyte:string;
 ph:string;
 sg:string;
 note:string;
};

export default function Urine(){
const [protein,setProtein]=useState("Âm tính");
const [glucose,setGlucose]=useState("Âm tính");
const [ketone,setKetone]=useState("Âm tính");
const [blood,setBlood]=useState("Âm tính");
const [nitrite,setNitrite]=useState("Âm tính");
const [leukocyte,setLeukocyte]=useState("Âm tính");
const [ph,setPh]=useState("6.0");
const [sg,setSg]=useState("1.020");
const [history,setHistory]=useState<Item[]>([]);

useEffect(()=>{
 const s=localStorage.getItem("urine");
 if(s) setHistory(JSON.parse(s));
},[]);

const abnormal=[protein,glucose,ketone,blood,nitrite,leukocyte].some(x=>x!=="Âm tính");
const note=abnormal?"Có chỉ số bất thường":"Trong giới hạn bình thường";

function save(){
 const item:Item={id:Date.now(),date:new Date().toLocaleString(),protein,glucose,ketone,blood,nitrite,leukocyte,ph,sg,note};
 const arr=[item,...history];
 setHistory(arr);
 localStorage.setItem("urine",JSON.stringify(arr));
}

function del(id:number){
 const arr=history.filter(x=>x.id!==id);
 setHistory(arr);
 localStorage.setItem("urine",JSON.stringify(arr));
}

const sel=(v:string,f:(x:string)=>void)=><select value={v} onChange={e=>f(e.target.value)}>
<option>Âm tính</option>
<option>Vết</option>
<option>1+</option>
<option>2+</option>
<option>3+</option>
</select>;

return <div className="card">
<h2>🧪 Xét nghiệm nước tiểu</h2>

<p>Protein {sel(protein,setProtein)}</p>
<p>Glucose {sel(glucose,setGlucose)}</p>
<p>Ketone {sel(ketone,setKetone)}</p>
<p>Blood {sel(blood,setBlood)}</p>
<p>Nitrite {sel(nitrite,setNitrite)}</p>
<p>Leukocyte {sel(leukocyte,setLeukocyte)}</p>

<p>pH <input value={ph} onChange={e=>setPh(e.target.value)}/></p>
<p>Tỷ trọng <input value={sg} onChange={e=>setSg(e.target.value)}/></p>

<p><b>Đánh giá:</b> {note}</p>

<button onClick={save}>💾 Lưu</button>

<hr/>

<table border={1} width="100%">
<thead><tr><th>Ngày</th><th>Protein</th><th>Glucose</th><th>Ketone</th><th>Blood</th><th>Nitrite</th><th>Leukocyte</th><th>pH</th><th>SG</th><th>Đánh giá</th><th></th></tr></thead>
<tbody>
{history.map(x=><tr key={x.id}>
<td>{x.date}</td><td>{x.protein}</td><td>{x.glucose}</td><td>{x.ketone}</td><td>{x.blood}</td><td>{x.nitrite}</td><td>{x.leukocyte}</td><td>{x.ph}</td><td>{x.sg}</td><td>{x.note}</td>
<td><button onClick={()=>del(x.id)}>Xóa</button></td>
</tr>)}
</tbody>
</table>

</div>
}
