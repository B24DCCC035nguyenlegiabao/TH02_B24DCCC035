import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Bai1_Weather from "./components/Bai1_Weather";
import Bai2_StudentList from "./components/Bai2_StudentList";
import Bai2_StudentDetail from "./components/Bai2_StudentDetail";
import Bai3_News from "./components/Bai3_News";
import "./App.css";
function App() {
  return (
    <div className="App">
      {}
      <nav
        style={{
          padding: "20px",
          backgroundColor: "#f0f0f0",
          marginBottom: "20px",
        }}
      >
        <Link to="/bai1" style={{ margin: "0 10px" }}>
          Bài 1: Thời tiết
        </Link>
        <Link to="/bai2" style={{ margin: "0 10px" }}>
          Bài 2: Sinh viên
        </Link>
        <Link to="/bai3" style={{ margin: "0 10px" }}>
          Bài 3: Tin tức
        </Link>
      </nav>

      {}
      <Routes>
        <Route path="/bai1" element={<Bai1_Weather />} />
        <Route path="/bai2" element={<Bai2_StudentList />} />
        <Route path="/bai2/:studentId" element={<Bai2_StudentDetail />} /> {}
        <Route path="/bai3" element={<Bai3_News />} />
        <Route
          path="/"
          element={
            <div>
              <h1>Chọn bài tập trên thanh nav</h1>
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
