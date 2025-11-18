'use client'
import React, { useEffect, useState } from 'react'

const useForm = ( initialValues = {}) => {
    const [formData, setFormData] = useState(initialValues);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type } = e.target || {};
        setFormData(prev => {
            return {
                ...prev,
                [name]: value
            }
        })

        setErrors(prev => {
            return {
                ...prev,
                [name]: ''
            }
        })
    }

   useEffect(() => {
    if (Object.keys(errors).length > 0) {
        const newErrors = { ...errors };
        let updated = false;

        Object.keys(errors).forEach((key) => {
            if (formData[key]) {
                delete newErrors[key];
                updated = true;
            }
        });

        if (updated) {
            setErrors(newErrors);
        }
    }
}, [formData]);


    const checkRequiredValidation = (keyArr) => {
        let errors = {};
        keyArr.forEach(key => {
            if(!formData?.[key])
                errors[key] = `${key?.split('_')?.join(" ")} is required.`
        });
        if(Object.keys(errors)?.length > 0) {
            setErrors(prev => {
                return {
                    ...prev,
                    ...errors
                }
            })
            return false;
        } else {
            return true;
        }
    }

    const resetForm = () => {
        setFormData(initialValues);
        setErrors({});
    }
    return {
        formData,
        setFormData,
        errors,
        setErrors,
        handleChange,
        checkRequiredValidation,
        resetForm
    }
}

export default useForm
