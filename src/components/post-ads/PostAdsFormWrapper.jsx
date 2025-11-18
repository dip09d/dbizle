"use client";
import useForm from '@/hoocks/useForm';
import React, { useEffect, useState } from 'react'
import StateSection from './steps/StateSection';
import CategorySection from './steps/CategorySection';
import MultiSubSection from './steps/MultiSubSection';
import MainForm from './steps/MainForm';

const PostAdsFormWrapper = () => {
    const [step, setStep] = useState(1)
    const { formData, setFormData } = useForm({});
    const [formFields, setFormFields] = useState(null);

    const onNext = () => {
        setStep(step + 1);
    }


    return (
        <section className="section sec minH">
            <div className="container">
                {step == 1 && (
                    <StateSection formData={formData} setFormData={setFormData} onNext={onNext} />
                )}
                {step == 2 && (
                    <CategorySection formData={formData} setFormData={setFormData} onNext={onNext} />
                )}
                {step == 3 && (
                  <MultiSubSection formData={formData} setFormData={setFormData} onNext={onNext} setFormFields={setFormFields} />
                )}
                {step == 4 && (
                    <MainForm formData={formData} setFormData={setFormData} onNext={onNext} formFields={formFields} />
                )}
            </div>
        </section>

    )
}

export default PostAdsFormWrapper