import { useState } from 'react';

export default function Todo() {
  const [task, setTask] = useState('');
  const [list, setList] = useState([]);

  const add = () => {
    if (task) {
      setList([...list, task]);
      setTask('');
    }
  };

  return (
    <div>
      <input
        value={task}
        onChange={e => setTask(e.target.value)}
        placeholder="Add task"
      />
      <button onClick={add}>Add</button>

      <ul>
        {list.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
