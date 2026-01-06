import { useState } from 'react';

function Hobby() {
  const [hobby, setHobby] = useState(""); // เก็บข้อความใน Input
  const [list, setList] = useState(["เขียนโค้ด", "อ่านหนังสือ"]); // เก็บรายการงานอดิเรก

  function addHobby() {
    if (hobby !== "") {
      setList([...list, hobby]); // เพิ่มของใหม่เข้าไปใน Array เดิม
      setHobby(""); // ล้างช่อง Input
    }
  }

  return (
    <div className="container">
      <h2>รายการงานอดิเรก</h2>
      
      {/* ส่วน Input */}
      <div className="input-group mb-3">
        <input 
          type="text" 
          className="form-control" 
          value={hobby}
          onChange={(e) => setHobby(e.target.value)}
          placeholder="เพิ่มงานอดิเรก..."
        />
        <button className="btn btn-success" onClick={addHobby}>เพิ่ม</button>
      </div>

      {/* ส่วนแสดงผล List */}
      <ul className="list-group">
        {list.map((item, index) => (
          <li key={index} className="list-group-item">{item}</li>
        ))}
      </ul>
    </div>
  );
}
export default Hobby;