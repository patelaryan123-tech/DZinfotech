import { useSelector, useDispatch } from 'react-redux'
import { updateEmployee, validateEmail, validatePhone } from '../store/formSlice'

function EmployeeDetails() {
    const dispatch = useDispatch()
    const employee = useSelector((state) => state.form.employee)
    const errors = useSelector((state) => state.form.errors)

    const handleChange = (field) => (e) => {
        dispatch(updateEmployee({ field, value: e.target.value }))
    }

    return (
        <div className="form-section">
            <h2 className="section-title">Employee Details</h2>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input
                        id="firstName"
                        type="text"
                        placeholder="Enter first name"
                        value={employee.firstName}
                        onChange={handleChange('firstName')}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                        id="lastName"
                        type="text"
                        placeholder="Enter last name"
                        value={employee.lastName}
                        onChange={handleChange('lastName')}
                    />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Enter email address"
                        value={employee.email}
                        onChange={handleChange('email')}
                        onBlur={() => dispatch(validateEmail())}
                        className={errors.email ? 'input-error' : ''}
                    />
                    {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>
                <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input
                        id="phone"
                        type="tel"
                        placeholder="Enter 10-digit phone"
                        value={employee.phone}
                        onChange={handleChange('phone')}
                        onBlur={() => dispatch(validatePhone())}
                        className={errors.phone ? 'input-error' : ''}
                    />
                    {errors.phone && <span className="error-msg">{errors.phone}</span>}
                </div>
            </div>

            <div className="form-row">
                <div className="form-group full-width">
                    <label htmlFor="address">Address</label>
                    <textarea
                        id="address"
                        rows="3"
                        placeholder="Enter address"
                        value={employee.address}
                        onChange={handleChange('address')}
                    />
                </div>
            </div>
        </div>
    )
}

export default EmployeeDetails
