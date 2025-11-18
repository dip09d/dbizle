'use client'
import React, { useState } from 'react'

const useToggle = (initialValue = {}) => {
    const [value, setValue] = useState(initialValue);
    const toggle = (keyName, value) => {
        if(!value) {
            setValue(prev => {
            return {
                ...prev,
                [keyName]: !prev?.[keyName] || true
            }
        })
        } else {
            setValue(prev => {
                return{
                    ...prev,
                    [keyName]: value,
                }
            })
        }
    }

    const closeToggle = (keyName) => {
        setValue(prev => {
            return {
                ...prev,
                [keyName]: false
            }
        })
    }
  return {
    value,
    setValue,
    toggle,
    closeToggle
  }
}

export default useToggle
