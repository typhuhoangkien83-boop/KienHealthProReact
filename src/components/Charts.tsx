import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from "recharts";

export default function Charts() {
  const [glucose, setGlucose] = useState<any[]>([]);
  const [hba1c, setHba1c] = useState<any[]>([]);
  const [bp, setBp] = useState<any[]>([]);
  const [weight, setWeight] = useState<any[]>([]);

  useEffect(() => {
    const load = (k:string)=>JSON.parse(localStorage.getItem(k) || "[]");
    setGlucose(load("glucose"));
    setHba1c(load("hba1c"));
    setBp(load("bloodPressure"));
    setWeight(load("weight"));
  }, []);

  const card: React.CSSProperties = {
    background:"#fff",borderRadius:10,padding:20,marginBottom:24,
    boxShadow:"0 2px 8px rgba(0,0,0,.12)"
  };

  return (
    <div style={{padding:20}}>
      <h2>📈 KIEN HEALTH PRO V10 - BIỂU ĐỒ</h2>

      <div style={card}>
        <h3>Đường huyết</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={glucose}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="date"/><YAxis/><Tooltip/><Legend/>
            <Line type="monotone" dataKey="value" name="Glucose"/>
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={card}>
        <h3>HbA1c</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={hba1c}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="date"/><YAxis/><Tooltip/><Legend/>
            <Line type="monotone" dataKey="value" name="HbA1c"/>
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={card}>
        <h3>Huyết áp</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={bp}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="date"/><YAxis/><Tooltip/><Legend/>
            <Line type="monotone" dataKey="sys" name="SYS"/>
            <Line type="monotone" dataKey="dia" name="DIA"/>
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={card}>
        <h3>Cân nặng</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={weight}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="date"/><YAxis/><Tooltip/><Legend/>
            <Line type="monotone" dataKey="weight" name="Weight"/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
