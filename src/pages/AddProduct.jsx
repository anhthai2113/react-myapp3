import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function AddProduct() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Đã thêm sản phẩm:", name);
    navigate("/products"); // quay lại danh sách
  };

  return (
    <div>
      <h1>Thêm sản phẩm</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Tên sản phẩm"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Thêm</button>
      </form>
    </div>
  );
}
