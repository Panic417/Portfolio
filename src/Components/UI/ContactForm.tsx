'use client';

import { profile } from '@/content';
import SendIcon from '@/Design/Icons/Send';
import styles from '@/Styles/ContactForm.module.css';
import DOMPurify from 'dompurify';
import { useState } from 'react';
import Button from './Button';
import Text from './Text';
import TextField from './TextField';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');

  function validateEmail(email: string) {
    const regexp = new RegExp(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
    return regexp.test(String(email).toLowerCase());
  }

  async function sendMessage() {
    if (!validate()) return;

    setStatus('sending');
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
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch (e) {
      setStatus('error');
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
      <Button
        className={styles.button}
        onClick={status === 'sending' ? () => {} : sendMessage}
        style={status === 'sending' ? { opacity: 0.6, cursor: 'wait' } : undefined}>
        <Text variant="Button-U" style={{ color: 'var(--background-secondary)' }}>
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </Text>
        <div className={styles.buttonIcon}>
          <SendIcon fill="var(--white)" width={16} height={16} />
        </div>
      </Button>

      {status === 'success' && (
        <div className={styles.statusSuccess} role="status" aria-live="polite">
          <Text variant="Code-M" style={{ color: 'var(--background-secondary)' }}>
            Thanks, your message is on its way. I&apos;ll be in touch shortly.
          </Text>
        </div>
      )}
      {status === 'error' && (
        <div className={styles.statusError} role="alert" aria-live="assertive">
          <Text variant="Code-M" style={{ color: 'var(--white)' }}>
            Something went wrong sending that. Please try again, or email me directly at{' '}
            {profile.email}.
          </Text>
        </div>
      )}
    </div>
  );
}
