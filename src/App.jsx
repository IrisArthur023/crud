import { useState } from 'react'
import Form from './components/form'
import { v4 as uuidv4 } from 'uuid';

const App = () => {
  const [users,setUsers]= useState([
     { name: "John", email: "john@gmail.com", id: uuidv4() },
    { name: "Lois", email: "Lois@gmail.com" , id : uuidv4() },
    { name: "Peter", email: "Peter@gmail.com", id: uuidv4() },
  ])


 console.log(users);


  // Function to add a new user to the users list
  const addNewUser = (newUser) => {
    setUsers([...users, newUser]); // Append new user to existing list
  };

  return (
    <Form addUser={addNewUser}/>
  )
}

export default App