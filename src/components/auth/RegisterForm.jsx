"use client";
import React, { useState } from 'react';
import useForm from '@/hoocks/useForm';
import { callApi } from '@/utils/callApi';
import { useToast } from '@/context/toastContext/toastContext';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const RegisterForm = () => {
  const router = useRouter();
  const { formData, errors, setErrors, handleChange, checkRequiredValidation } = useForm({
    name: '',
    email: '',
    password: ''
  });
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isValid = checkRequiredValidation(["name", "email", "password"]);
    if (!isValid) return;

    setIsSubmitting(true);
    try {
      const res = await callApi({
        method: "POST",
        api: "/check_signup", 
        data: formData
      });

      if (res?.status == 1) {
        const token = res?.data?.member_token;
        if (token) {
          router.push("/register-success");
        }
      } else if (res?.status == 0) {
        setErrors(prev => ({
          ...prev,
          email: res?.errors?.[0]?.message || "Something went wrong",
        }));
      }

    } catch (error) {
      showToast(error?.message || "Something went wrong", false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      id="registerForm"
      className="form-horizontal mb-4"
      role="form"
      name="registerForm"
      onSubmit={handleSubmit}
    >
      <h1 className="h3 text-center">Sign Up</h1>

      {/* NAME */}
      <div className="form-floating mb-3">
        <input
          type="text"
          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
          name="name"
          id="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />
        <label htmlFor="name">Name:</label>
        {errors.name && (
          <span id="nameError" className="rerror text-danger">
            {errors.name}
          </span>
        )}
      </div>

      {/* EMAIL */}
      <div className="form-floating mb-4">
        <input
          type="text"
          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
          name="email"
          id="email"
          placeholder="Enter Email address"
          value={formData.email}
          onChange={handleChange}
        />
        <label htmlFor="email">Email address:</label>
        {errors.email && (
          <span id="emailError" className="rerror text-danger">
            {errors.email}
          </span>
        )}
      </div>

      {/* PASSWORD */}
      <div className="form-floating input-with-icon mb-4 position-relative">
        <input
          type={showPassword ? "text" : "password"}
          className={`form-control ${errors.password ? 'is-invalid' : ''}`}
          name="password"
          id="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
        />
        <label htmlFor="password" className="form-label">
          Password:
        </label>

        <a
          role="button"
          onClick={() => setShowPassword(prev => !prev)}
          id="show-hide-pass"
          className="position-absolute end-0 top-50 translate-middle-y me-3"
        >
          {showPassword ? (
            <i className="bi bi-eye-fill"></i>
          ) : (
            <i className="bi bi-eye-slash-fill"></i>
          )}
        </a>

        {errors.password && (
          <span id="passwordError" className="rerror text-danger">
            {errors.password}
          </span>
        )}
      </div>

      <div className="d-grid mb-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary"
          id="signUpBTN"
        >
          {isSubmitting ? "Loading..." : "Sign Up"}
        </button>
      </div>

      <div className="form-group text-center small">
        <Link href="#" id="forget">
          Forget Password
        </Link>
      </div>
    </form>
  );
};

export default RegisterForm;
