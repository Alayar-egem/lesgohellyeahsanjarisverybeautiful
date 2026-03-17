import logo from './logo.svg';
import './App.css';
import UseFetch from './hooks/useFetch';
import { useEffect,useState } from 'react';
function App() {
  const { data, loading, error } = UseFetch('https://dummyjson.com/users');
  const [minAge, setMinAge] = useState(0);

  useEffect(() => {
    console.log(data);
  }, [data]);

  if (loading) return <h1>Loading...</h1>;
  if (error) return <h1>Error: {error.message}</h1>;
  if(!data) return <h1>No data found</h1>;
  console.log(data);

  return (
    <div className="main">
      <input type="text" placeholder="Input age" onChange={(e) => setMinAge(Number(e.target.value))} />
      <div className='main_users'>
        {data?.users?.map(user => (
          user.age >= minAge && (
            <div className='main_user' key={user.id}>
              <h2>{user.firstName} {user.lastName}</h2>
              <p>{user.email}</p>
              <p>{user.age}</p>
            </div>
          )
        ))}
      </div>
    </div>
  );
}

export default App;
