
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = 'http://localhost:8080/api/employees'

function App() {
  const [employees, setEmployees] = useState([])
  const [employee, setEmployee] = useState({
    name: '',
    email: '',
    department: '',
    salary: ''
  })

  const [editId, setEditId] = useState(null)

  // Get all employees
  const fetchEmployees = async () => {
    try {
      const response = await axios.get(API_URL)
      setEmployees(response.data)
    } catch (error) {
      console.error('Error fetching employees:', error)
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  // Handle input changes
  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    })
  }

  // Add or update employee
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const employeeData = {
        ...employee,
        salary: Number(employee.salary)
      }

      if (editId === null) {
        await axios.post(API_URL, employeeData)
        alert('Employee added successfully!')
      } else {
        await axios.put(`${API_URL}/${editId}`, employeeData)
        alert('Employee updated successfully!')
      }

      setEmployee({
        name: '',
        email: '',
        department: '',
        salary: ''
      })

      setEditId(null)
      fetchEmployees()
    } catch (error) {
      console.error('Error saving employee:', error)
      alert('Unable to save employee. Check the backend and API.')
    }
  }

  // Edit employee
  const handleEdit = (emp) => {
    setEmployee({
      name: emp.name,
      email: emp.email,
      department: emp.department,
      salary: emp.salary
    })

    setEditId(emp.id)
  }

  // Delete employee
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await axios.delete(`${API_URL}/${id}`)
        alert('Employee deleted successfully!')
        fetchEmployees()
      } catch (error) {
        console.error('Error deleting employee:', error)
        alert('Unable to delete employee.')
      }
    }
  }

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      <form onSubmit={handleSubmit}>
        <h2>{editId === null ? 'Add Employee' : 'Update Employee'}</h2>

        <input
          type="text"
          name="name"
          placeholder="Employee Name"
          value={employee.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={employee.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={employee.department}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={employee.salary}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editId === null ? 'Add Employee' : 'Update Employee'}
        </button>

        {editId !== null && (
          <button
            type="button"
            onClick={() => {
              setEditId(null)
              setEmployee({
                name: '',
                email: '',
                department: '',
                salary: ''
              })
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <h2>Employee List</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
              <td>
                <button onClick={() => handleEdit(emp)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(emp.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
