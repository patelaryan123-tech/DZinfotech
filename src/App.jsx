import { useSelector, useDispatch } from 'react-redux'
import { validateEmail, validatePhone, submitForm } from './store/formSlice'
import EmployeeDetails from './components/EmployeeDetails'
import EducationDetails from './components/EducationDetails'

function App() {
  const dispatch = useDispatch()
  const formState = useSelector((state) => state.form)

  const handleSubmit = (e) => {
    e.preventDefault()

    dispatch(validateEmail())
    dispatch(validatePhone())

    const { employee, education } = formState
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phoneRegex = /^\d{10}$/

    if (!emailRegex.test(employee.email) || !phoneRegex.test(employee.phone)) {
      return
    }

    dispatch(submitForm())
    console.log('Employee Details:', employee)
    console.log('Education Details:', education)
    alert('Form submitted successfully!')
  }

  return (
    <div className="app-container">
      <div className="form-card">
        <h1 className="form-title">Create &amp; Edit</h1>

        <form onSubmit={handleSubmit}>
          <EmployeeDetails />
          <EducationDetails />

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default App
