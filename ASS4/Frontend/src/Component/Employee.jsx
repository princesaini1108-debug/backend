
import React, { useEffect, useState } from "react";
import axios from "axios";
import { createuserapi, deleteuserapi, getuserapi, updateuserapi } from "../Service/Api";

const Employee = () => {
  const [users, setUsers] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [userid, setUserId] = useState("");

  const [newUser, setNewUser] = useState({
    EmployeeName: "",
    Email: "",
    MobileNumber: "",
    EmployeeID: "",
    Designation: "",
    Age: "",
  });

  async function getUserData() {
    try {
      const response = await axios.get(getuserapi);
      console.log(response.data);
      setUsers(response.data.user || []);

    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getUserData();
  }, []);

  function changeHandler(e) {
    const { name, value } = e.target;

    setNewUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function createUser() {
    try {
      const response = await axios.post(createuserapi, newUser);
      console.log(response.data);

      getUserData();

      setNewUser({
        EmployeeName: "",
        Email: "",
        MobileNumber: "",
        EmployeeID: "",
        Designation: "",
        Age: "",
      });
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteHandler(userid) {
    try {
      const response = await axios.delete(`${deleteuserapi}/${userid}`);
      console.log(response.data);
      await getUserData();
    } catch (error) {
      console.log(error);
    }
  }

  function editHandler(user) {
    setUserId(user._id);
    setIsEdit(true);

    setNewUser({
      EmployeeName: user.EmployeeName,
      Email: user.Email,
      MobileNumber: user.MobileNumber,
      EmployeeID: user.EmployeeID,
      Designation: user.Designation,
      Age: user.Age,
    });
  }

  async function updatedUser() {
    try {
      const response = await axios.put(
        `${updateuserapi}/${userid}`,
        newUser
      );

      console.log(response.data);

      getUserData();

      setIsEdit(false);

      setNewUser({
        EmployeeName: "",
        Email: "",
        MobileNumber: "",
        EmployeeID: "",
        Designation: "",
        Age: "",
      });
    } catch (error) {
      console.log(error);
    }
  }

  function submitHandler(e) {
    e.preventDefault();

    if (isEdit) {
      updatedUser();
    } else {
      createUser();
    }
  }

  return (
    <div className="container">
      <h1>EMPLOYEE MANAGEMENT SYSTEM APP</h1>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Employee Name"
          name="EmployeeName"
          value={newUser.EmployeeName}
          onChange={changeHandler}
        />

        <input
          type="email"
          placeholder="Email"
          name="Email"
          value={newUser.Email}
          onChange={changeHandler}
        />

        <input
          type="text"
          placeholder="Mobile Number"
          name="MobileNumber"
          value={newUser.MobileNumber}
          onChange={changeHandler}
        />

        <input
          type="text"
          placeholder="Employee ID"
          name="EmployeeID"
          value={newUser.EmployeeID}
          onChange={changeHandler}
        />

        <input
          type="text"
          placeholder="Designation"
          name="Designation"
          value={newUser.Designation}
          onChange={changeHandler}
        />

        <input
          type="number"
          placeholder="Age"
          name="Age"
          value={newUser.Age}
          onChange={changeHandler}
        />

        <button type="submit">
          {isEdit ? "Update" : "Create"}
        </button>
      </form>

      <h2>EMPLOYEE LIST</h2>

      <div>
        {
          users.map((item, i) => {
            return <div key={i}>
              <p>Name:{item.EmployeeName}</p>
              <p>Email:{item.Email}</p>
              <p>EmployeeID:{item.EmployeeID}</p>
              <p>Number:{item.MobileNumber}</p>
              <p>Designation:{item.Designation}</p>
              <p>Age:{item.Age}</p>

              <div>
                <button onClick={() => deleteHandler(item._id)}>Delete</button>
                <button onClick={() => editHandler(item)}>Edit</button>
              </div>

            </div>

          })
        };
      </div>
    </div>
  );
};

export default Employee;
