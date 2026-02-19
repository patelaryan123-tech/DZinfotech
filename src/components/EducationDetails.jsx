import { useSelector, useDispatch } from 'react-redux'
import { updateEducation, addEducation, removeEducation } from '../store/formSlice'

function EducationDetails() {
    const dispatch = useDispatch()
    const education = useSelector((state) => state.form.education)
    const handleChange = (index, field) => (e) => {
        dispatch(updateEducation({ index, field, value: e.target.value }))
    }

    return (
        <div className="form-section">
            <h2 className="section-title">Education Details</h2>

            {education.map((entry, index) => (
                <div className="education-entry" key={index}>
                    {education.length > 1 && (
                        <span className="entry-badge">#{index + 1}</span>
                    )}

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor={`degree-${index}`}>Degree / Qualification</label>
                            <input
                                id={`degree-${index}`}
                                type="text"
                                placeholder="e.g. B.Tech, MBA"
                                value={entry.degree}
                                onChange={handleChange(index, 'degree')}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor={`university-${index}`}>University</label>
                            <input
                                id={`university-${index}`}
                                type="text"
                                placeholder="Enter university name"
                                value={entry.university}
                                onChange={handleChange(index, 'university')}
                            />
                        </div>
                    </div>

                    <div className="education-bottom-row">
                        <div className="form-group">
                            <label htmlFor={`year-${index}`}>Year of Graduation</label>
                            <input
                                id={`year-${index}`}
                                type="text"
                                inputMode="numeric"
                                pattern="\d{4}"
                                maxLength={4}
                                placeholder="e.g. 2024"
                                value={entry.yearOfGraduation}
                                onChange={handleChange(index, 'yearOfGraduation')}
                            />
                        </div>

                        <div className="education-actions">
                            <button
                                type="button"
                                className="btn-icon btn-add"
                                onClick={() => dispatch(addEducation())}
                            >
                                +
                            </button>
                            {education.length >= 2 && (
                                <button
                                    type="button"
                                    className="btn-icon btn-remove"
                                    onClick={() => dispatch(removeEducation(index))}
                                >
                                    −
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default EducationDetails
