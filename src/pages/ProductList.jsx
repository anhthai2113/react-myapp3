import { Link } from "react-router-dom";

export default function ProductList() {
  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Điện thoại" },
    { id: 3, name: "Tai nghe" },
  ];

  return (
    <div>
      <h1>Danh sách sản phẩm</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <Link to={`/products/${p.id}`}>{p.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
