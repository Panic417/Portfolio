'use client';

import SendIcon from '@/Design/Icons/Send';
import styles from '@/Styles/ContactForm.module.css';
import DOMPurify from 'dompurify';
import { useState } from 'react';
import Button from './Button';
import Text from './Text';
import TextField from './TextField';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validateEmail(email: string) {
    const regexp = new RegExp(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
    return regexp.test(String(email).toLowerCase());
  }

  async function sendMessage() {
    if (validate()) {
      try {
        const response = await fetch('/api/email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: sanitizeInput(email),
            name: sanitizeInput(name),
            message: sanitizeInput(message)
          })
        });
        if (response.ok) {
          alert('Message sent successfully!');
          setName('');
          setEmail('');
          setMessage('');
        } else {
          alert('An error occurred. Please try again later.');
        }
      } catch (e) {
        alert('An error occurred. Please try again later.');
      }
    }
  }

  function sanitizeInput(input: string) {
    return DOMPurify.sanitize(input);
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!name) newErrors.name = 'Name is required';
    if (!message) newErrors.message = 'Message is required';
    if (!email) newErrors.email = 'Email is required';
    if (!validateEmail(email)) newErrors.email = 'Invalid email address';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  return (
    <div className={styles.contactForm}>
      <div className={styles.senderInfo}>
        <TextField
          value={name}
          setValue={setName}
          error={errors.name}
          label="Name"
          required
          placeholder="Enter your name"
        />
        <TextField
          value={email}
          setValue={setEmail}
          error={errors.email}
          label="Email"
          required
          placeholder="Enter your email"
        />
      </div>
      <TextField
        value={message}
        setValue={setMessage}
        error={errors.message}
        label="Message"
        required
        placeholder="Enter your message"
      />
      <Button className={styles.button} onClick={sendMessage}>
        <Text variant="Button-U" style={{ color: 'var(--background-secondary)' }}>
          Send Message
        </Text>
        <div className={styles.buttonIcon}>
          <SendIcon fill="var(--white)" width={16} height={16} />
        </div>
      </Button>
    </div>
  );
}
