import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import './Home.css';


const Home = () => {
  const [value, setValue] = useState('');
  const navigateTo = useNavigate();
  const handleJoin = useCallback((e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) {
      navigateTo(`/room/${encodeURIComponent(trimmed)}`);
    }
  }, [navigateTo, value]);

  return (
    <div className='Home-container'>
      <form className='Home-box' onSubmit={handleJoin}>
        <h1>Join Page</h1>
        <input
          type='text'
          value={value}
          placeholder='Enter Your Room no'
          aria-label='Room number'
          onChange={(e) => setValue(e.target.value)}
          className='room-input'
        />
        <button type='submit' className='join-btn' disabled={!value.trim()}>Join</button>
      </form>
    </div>
  );
}

export default Home;

