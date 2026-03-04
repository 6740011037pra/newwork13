const { useState } = React;

function Counter() {

  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>ตัวนับ</h1>

      <h2>{count}</h2>

      <button onClick={increment}>
        เพิ่ม
      </button>
    </div>
  );
}

ReactDOM.render(<Counter />, document.getElementById("root"));