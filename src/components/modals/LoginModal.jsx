// components/LoginModal.js
'use client';
import Link from 'next/link';

import { Modal, Button } from 'react-bootstrap';

export default function LoginModal({ show, onHide, message = "You need to log in to continue." }) {

  return (
    <Modal show={show} onHide={onHide} centered >
      <Modal.Header closeButton>
        <Modal.Title>Login Required</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>{message}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Link href="/login">
          <Button variant="primary" as="a">
            Login
          </Button>
        </Link>
      </Modal.Footer>
    </Modal>
  );
}
