// hooks/useLoginModal.js
'use client';

import { useState } from 'react';

export default function useLoginModal() {
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState('');

  const openLoginModal = (msg = 'You need to log in to continue.') => {
    setMessage(msg);
    setShow(true);
  };

  const closeLoginModal = () => {
    setShow(false);
    console.log("handl close login modal ran")
  } 


  return {
    show,
    message,
    openLoginModal,
    closeLoginModal,
  };
}
