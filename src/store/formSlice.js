import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    employee: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: ''
    },
    education: [
        { degree: '', university: '', yearOfGraduation: '' }
    ],
    errors: {
        email: '',
        phone: ''
    },
    submitted: false
}

const formSlice = createSlice({
    name: 'form',
    initialState,
    reducers: {
        updateEmployee(state, action) {
            const { field, value } = action.payload
            state.employee[field] = value
            if (field === 'email') state.errors.email = ''
            if (field === 'phone') state.errors.phone = ''
        },

        validateEmail(state) {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!state.employee.email) {
                state.errors.email = 'Email is required'
            } else if (!regex.test(state.employee.email)) {
                state.errors.email = 'Please enter a valid email address'
            } else {
                state.errors.email = ''
            }
        },

        validatePhone(state) {
            const regex = /^\d{10}$/
            if (!state.employee.phone) {
                state.errors.phone = 'Phone number is required'
            } else if (!regex.test(state.employee.phone)) {
                state.errors.phone = 'Phone number must be exactly 10 digits'
            } else {
                state.errors.phone = ''
            }
        },

        updateEducation(state, action) {
            const { index, field, value } = action.payload
            state.education[index][field] = value
        },

        addEducation(state) {
            state.education.push({ degree: '', university: '', yearOfGraduation: '' })
        },

        removeEducation(state, action) {
            if (state.education.length > 1) {
                state.education.splice(action.payload, 1)
            }
        },

        submitForm(state) {
            state.submitted = true
        }
    }
})

export const {
    updateEmployee,
    validateEmail,
    validatePhone,
    updateEducation,
    addEducation,
    removeEducation,
    submitForm
} = formSlice.actions

export default formSlice.reducer
