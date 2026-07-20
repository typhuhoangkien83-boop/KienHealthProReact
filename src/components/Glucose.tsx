import { useEffect, useState } from "react";

type Record = {
  id: number;
  date: string;
  fasting: number;
  afterMeal: number;
  beforeSleep: number;
};

function Glucose() {
  const [fasting, setFasting] = useState("");
  const [afterMeal, setAfterMeal] = useState("");
  const [beforeSleep, setBeforeSleep] = useState("");

  const [records, setRecords] = useState<Record[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("glucoseHistory");

    if (data) {
      setRecords(JSON.parse(data));
    }
  }, []);

  function saveData() {
    const item: Record = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      fasting: Number(fasting),
      afterMeal: Number(afterMeal),
      beforeSleep: Number(beforeSleep),
    };

    const newData = [item, ...records];

    setRecords(newData);

    localStorage.setItem(
      "glucoseHistory",
      JSON.stringify(newData)
    );

    setFasting("");
    setAfterMeal("");
    setBeforeSleep("");

    alert("Đã lưu.");
  }

  function remove(id: number) {
    const data = records.filter((x) => x.id !== id);

    setRecords(data);

    localStorage.setItem(
      "glucoseHistory",
      JSON.stringify(data)
    );
  }

  function color(value: number) {
    if (value < 3.9) return "red";

    if (value <= 5.5) return "green";

    return "orange";
  }

  return (
    <div>

      <h2>🩸 Quản lý đường huyết</h2>

      <hr />

      <table>

        <tbody>

          <tr>
            <td>Lúc đói</td>

            <td>
              <input
                value={fasting}
                onChange={(e) =>
                  setFasting(e.target.value)
                }
              />
            </td>

            <td>mmol/L</td>
          </tr>

          <tr>

            <td>Sau ăn 2 giờ</td>

            <td>
              <input
                value={afterMeal}
                onChange={(e) =>
                  setAfterMeal(e.target.value)
                }
              />
            </td>

            <td>mmol/L</td>

          </tr>

          <tr>

            <td>Trước ngủ</td>

            <td>
              <input
                value={beforeSleep}
                onChange={(e) =>
                  setBeforeSleep(e.target.value)
                }
              />
            </td>

            <td>mmol/L</td>

          </tr>

        </tbody>

      </table>

      <br />

      <button onClick={saveData}>
        💾 Lưu
      </button>

      <hr />

      <h3>Lịch sử</h3>

      <table
        border={1}
        cellPadding={8}
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >

        <thead>

          <tr>

            <th>Ngày</th>

            <th>Lúc đói</th>

            <th>Sau ăn</th>

            <th>Trước ngủ</th>

            <th>Đánh giá</th>

            <th></th>

          </tr>

        </thead>

        <tbody>

          {records.map((r) => (

            <tr key={r.id}>

              <td>{r.date}</td>

              <td>{r.fasting}</td>

              <td>{r.afterMeal}</td>

              <td>{r.beforeSleep}</td>

              <td
                style={{
                  color: color(r.fasting),
                  fontWeight: "bold",
                }}
              >

                {r.fasting < 3.9
                  ? "Hạ"
                  : r.fasting <= 5.5
                  ? "Bình thường"
                  : "Tăng"}

              </td>

              <td>

                <button
                  onClick={() => remove(r.id)}
                >
                  Xóa
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Glucose;