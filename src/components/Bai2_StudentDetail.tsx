import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

interface StudentDetail {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    city: string;
  };
}

const Bai2_StudentDetail: React.FC = () => {

  const { studentId } = useParams<{ studentId: string }>();
  const [student, setStudent] = useState<StudentDetail | null>(null);

  useEffect(() => {
    const fetchStudentDetail = async () => {
      try {
        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/users/${studentId}`
        );
        setStudent(response.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchStudentDetail();
  }, [studentId]); 

  if (!student) {
    return <div>Đang tải dữ liệu...</div>;
  }

  return (
    <div>
      <h2>Chi tiết sinh viên: {student.name}</h2>
      <p>ID: {student.id}</p>
      <p>Email: {student.email}</p>
      <p>Số điện thoại: {student.phone}</p>
      <p>Website: {student.website}</p>
      <p>
        Địa chỉ: {student.address.street}, {student.address.city}
      </p>

      <br />
      <Link to="/bai2">Quay lại danh sách</Link>
    </div>
  );
};

export default Bai2_StudentDetail;
