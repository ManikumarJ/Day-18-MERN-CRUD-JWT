import { useState, useEffect } from "react";
import axios from "axios";

const App = () => {

  const [user, setUser] = useState({name: "",email: "",password: ""});

  const [fetchData, setFetchData] = useState([]);
  const [editId, setEditId] = useState(null);

  const clickChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {

      await axios.post( "http://localhost:5000/api/users/createdata", user );

      alert("User Added Successfully");

      setUser({ name: "", email: "", password: "" });

      showData();

    } catch (error) {
      console.log(error);
    }
  };

  const showData = async () => {
    try {

      const response = await axios.get( "http://localhost:5000/api/users/getdata" );

      setFetchData(response.data.data);

    } catch (error) {
      console.log(error);
    }
  };

  const deleteUser = async (id) => {
    try {

      await axios.delete( `http://localhost:5000/api/users/deletedata/${id}`
      );

      alert("Deleted Successfully");

      showData();

    } catch (error) {
      console.log(error);
    }
  };

  const editUser = (data) => {

    setUser({name: data.name,email: data.email,password: data.password});

    setEditId(data._id);
  };

  const updateUser = async () => {
    try {

      await axios.put( `http://localhost:5000/api/users/updatedata/${editId}`,   user );

      alert("Updated Successfully");

      setUser({ name: "", email: "", password: "" });

      setEditId(null);

      showData();

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    showData();
  }, []);

  return (
    <>
      <h1>CRUD OPERATION</h1>

      <form>

        <input type="text" name="name" placeholder="Enter Name" value={user.name} onChange={clickChange}/>

        <br /><br />

        <input type="email" name="email" placeholder="Enter Email" value={user.email} onChange={clickChange}/>

        <br /><br />

        <input type="password" name="password"  placeholder="Enter Password"  value={user.password}  onChange={clickChange}/>

        <br /><br />

        {
          editId ? (<button type="button" onClick={updateUser}>  Update</button>) : (<button type="button" onClick={handleAdd}> Add</button> )
        }

      </form>
      <hr />

      <h2>Details :</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {
            fetchData.map((data) => (
              <tr key={data._id}>
                <td>{data.name}</td>
                <td>{data.email}</td>
                <td>
                  <button onClick={() => editUser(data)}>  Edit </button>
                  <button onClick={() => deleteUser(data._id)}>  Delete</button>
                </td>
              </tr>
            ))
          }

        </tbody>
      </table>
    </>
  );
};
export default App;