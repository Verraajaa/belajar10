import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Card from "./components/Card";
import UserList from "./components/UserList";

import "./App.css"

function App() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [newUser, setNewUser] = useState(0);
  const [deleteUsers, setDeleteUsers] = useState(0);
  const [showForm, setShowForm] = useState(false);

  return(
    <div className="app">
      <Sidebar />
      <div className="menu-kanan">
        <Header/>
        <div className="menu-content">
          <Card 
            totalUsers={totalUsers}
            newUsers={newUser}
            deleteUsers={deleteUsers}
            onAddUser={() => setShowForm(true)}
          />
          <UserList 
            onUserCountChange={setTotalUsers} 
            onNewUser={() => setNewUser((prev) => prev + 1)} 
            onDeleteUser={() => setDeleteUsers((prev) => prev +1 )} 
            showForm={showForm} setShowForm={setShowForm}
          />
        </div>
        
      </div>
    </div>
  );
}

export default App;