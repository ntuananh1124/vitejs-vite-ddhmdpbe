import { useRef, useState } from 'react';
import './App.css';

function App() {
  const [list, setList] = useState([]);
  const inputRef = useRef();

  const handleAdd = () => {
    let newArr = [...list];
    if (newArr.some((item) => item === inputRef.current.value)) {
      alert('Đã có task này rồi!');
    } else {
      newArr.push(inputRef.current.value);
      setList(newArr);
      inputRef.current.value = '';
    }
  };

  const handleDelete = (item) => {
    const filteredList = list.filter((oldItem) => oldItem !== item);
    setList(filteredList);
  };

  return (
    <>
      <h2>Todo List</h2>
      <div className="todo-list">
        <div className="input">
          <input
            type="text"
            placeholder="Thêm việc bạn cần làm"
            ref={inputRef}
          />
          <button onClick={handleAdd}>Thêm</button>
        </div>
        <div className="list">
          <ul>
            {list.map((item) => (
              <li key={item}>
                <span>{item}</span>
                <button onClick={() => handleDelete(item)} className="del-btn">
                  &times;
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
