type Props={
  page:string;
  setPage:(page:string)=>void;
};

const menus=[
["dashboard","🏠 Dashboard"],
["glucose","🩸 Đường huyết"],
["hba1c","💉 HbA1c"],
["bloodpressure","🩺 Huyết áp"],
["weight","⚖️ Cân nặng"],
["liver","🧪 Gan"],
["kidney","🫘 Thận"],
["urine","🚻 Nước tiểu"],
];

export default function Sidebar({page,setPage}:Props){
  return(
    <aside style={{width:240,padding:12,borderRight:"1px solid #ddd"}}>
      <h3>📋 Chức năng</h3>
      {menus.map(([key,label])=>(
        <button
          key={key}
          onClick={()=>setPage(key)}
          style={{
            width:"100%",
            textAlign:"left",
            margin:"6px 0",
            padding:"10px 12px",
            borderRadius:8,
            border:"1px solid #ccc",
            cursor:"pointer",
            background:page===key?"#1976d2":"white",
            color:page===key?"white":"black",
            fontWeight:page===key?"bold":"normal"
          }}
        >
          {label}
        </button>
      ))}
    </aside>
  );
}
