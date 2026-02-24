import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addEntry } from '../store/formSlice';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Plus, Trash2, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const schema = yup.object({
    firstName: yup.string().required('First name is required'),
    lastName: yup.string().required('Last name is required'),
    email: yup.string().email('Invalid email').required('Email is required'),
    phone: yup.string().matches(/^\d{10}$/, 'Phone must be 10 digits').required('Phone is required'),
    education: yup.array().of(
        yup.object({
            degree: yup.string().required('Degree is required'),
            university: yup.string().required('University is required'),
            year: yup.number().typeError('Must be a year').min(1900).max(2100).required('Year is required'),
        })
    ).min(1, 'At least one education entry is required'),
});

const FormPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { register, control, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            education: [{ degree: '', university: '', year: '' }]
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'education'
    });

    const onSubmit = (data) => {
        dispatch(addEntry(data));
        navigate('/table');
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card"
        >
            <h1>Employee Registration</h1>
            <p className="subtitle">Please fill in the details below to register.</p>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <Input
                        label="First Name"
                        placeholder="John"
                        error={errors.firstName?.message}
                        {...register('firstName')}
                    />
                    <Input
                        label="Last Name"
                        placeholder="Doe"
                        error={errors.lastName?.message}
                        {...register('lastName')}
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <Input
                        label="Email Address"
                        placeholder="john@example.com"
                        error={errors.email?.message}
                        {...register('email')}
                    />
                    <Input
                        label="Phone Number"
                        placeholder="1234567890"
                        error={errors.phone?.message}
                        {...register('phone')}
                    />
                </div>

                <div className="mt-6">
                    <div className="flex justify-between items-center mb-8">
                        <h2 style={{ fontSize: '1.25rem' }}>Education Details</h2>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => append({ degree: '', university: '', year: '' })}
                        >
                            <Plus size={18} /> Add Education
                        </Button>
                    </div>

                    {fields.map((field, index) => (
                        <motion.div
                            key={field.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 1fr 100px 50px',
                                gap: '1rem',
                                alignItems: 'end',
                                marginBottom: '1rem',
                                background: 'rgba(255,255,255,0.02)',
                                padding: '1rem',
                                borderRadius: '12px'
                            }}
                        >
                            <Input
                                label={index === 0 ? "Degree" : ""}
                                placeholder="B.Tech"
                                error={errors.education?.[index]?.degree?.message}
                                {...register(`education.${index}.degree`)}
                            />
                            <Input
                                label={index === 0 ? "University" : ""}
                                placeholder="MIT"
                                error={errors.education?.[index]?.university?.message}
                                {...register(`education.${index}.university`)}
                            />
                            <Input
                                label={index === 0 ? "Year" : ""}
                                placeholder="2023"
                                error={errors.education?.[index]?.year?.message}
                                {...register(`education.${index}.year`)}
                            />
                            {fields.length > 1 && (
                                <Button
                                    type="button"
                                    variant="secondary"
                                    style={{ color: 'var(--error)', border: 'none', marginBottom: '1.5rem' }}
                                    onClick={() => remove(index)}
                                >
                                    <Trash2 size={18} />
                                </Button>
                            )}
                        </motion.div>
                    ))}
                    {errors.education?.message && (
                        <span className="error-message">{errors.education.message}</span>
                    )}
                </div>

                <div className="mt-6 flex justify-end">
                    <Button type="submit">
                        <Send size={18} /> Register Employee
                    </Button>
                </div>
            </form>
        </motion.div>
    );
};

export default FormPage;
