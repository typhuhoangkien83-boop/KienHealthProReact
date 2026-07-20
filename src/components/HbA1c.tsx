import { useEffect, useState } from "react";

type Item = {
  id: number;
  date: string;
  hba1c: number;
  eag: number;
  status: string;
};

export default function HbA1c() {
  const [hba1c, setHba1c] = useState("");
  const [history, setHistory] = useState<Item[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("hba1c");
    if (data) setHistory(JSON.parse(data));
  }, []);

  const value = parseFloat(hba1c);
  const eag = !isNaN(value) ? (28.7 * value - 46.7).toFixed(1) : "";
  let status = "Chưa có dữ liệu";
  if (!isNaN(value)) {
    if (value < 5.7) status = "Bình thường";
    else if (value < 6.5) status = "Tiền đái tháo đường";
    else if (value < 7) status = "Kiểm soát tốt";
    else if (value < 8) status = "Cần cải thiện";
    else status = "Kiểm soát kém";
  }

  function save() {
    if (!hba1c) return;
    const item: Item = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      hba1c: Number(hba1c),
      eag: Number(eag),
      status,
    };
    const arr = [item, ...history];
    setHistory(arr);
    localStorage.setItem("hba1c", JSON.stringify(arr));
    setHba1c("");
  }

  function remove(id: number) {
    const arr = history.filter(x => x.id !== id);
    setHistory(arr);
    localStorage.setItem("hba1c", JSON.stringify(arr));
  }

  return (
    <div className="card">
      <h2>💉 Quản lý HbA1c</h2>

      <table>
        <tbody>
          <tr>
            <td>HbA1c (%)</td>
            <td><input type="number" step="0.1" value={hba1c} onChange={(e)=>setHba1c(e.target.value)} /></td>
          </tr>
          <tr>
            <td>eAG (mg/dL)</td>
            <td><input value={eag} readOnly /></td>
          </tr>
          <tr>
            <td>Đánh giá</td>
            <td><b>{status}</b></td>
          </tr>
        </tbody>
      </table>

      <br />
      <button onClick={save}>💾 Lưu</button>
      <hr />
      <h3>Lịch sử</h3>

      <table width="100%" border={1}>
        <thead>
          <tr>
            <th>Ngày</th>
            <th>HbA1c</th>
            <th>eAG</th>
            <th>Đánh giá</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {history.map((x) => (
            <tr key={x.id}>
              <td>{x.date}</td>
              <td>{x.hba1c}</td>
              <td>{x.eag}</td>
              <td>{x.status}</td>
              <td><button onClick={() => remove(x.id)}>Xóa</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
