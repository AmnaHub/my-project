import './App.css';
import ProfileCard from './components/ProfileCard';

function App() {
  const user={
   title : "Frontend development",
    name : "Amna Siddiqui",
    avatar :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxfoH4ekWDAT00t4PjBWx3z3r_Ueqt7Habew&s",
    location: "Mirpurkhas, Pakistan",
    bio:"I build nice UI with React."
  }
  return (
  <div className="container mx-3">
    <ProfileCard user={user}/>
    </div> 
  );
}

export default App;
