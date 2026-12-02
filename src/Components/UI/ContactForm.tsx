'use client';

import { mailtoHref, profile } from '@/content';
import SendIcon from '@/Design/Icons/Send';
import styles from '@/Styles/ContactForm.module.css';
import DOMPurify from 'dompurify';
import { FormEvent, useState } from 'react';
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

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending' || !validate()) return;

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
    else if (!validateEmail(email)) newErrors.email = 'Invalid email address';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  return (
    <form className={styles.contactForm} onSubmit={sendMessage} noValidate>
      <div className={styles.senderInfo}>
        <TextField
          value={name}
          setValue={setName}
          error={errors.name}
          label="Name"
          required
          autoComplete="name"
          placeholder="Enter your name"
        />
        <TextField
          value={email}
          setValue={setEmail}
          error={errors.email}
          label="Email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
        />
      </div>
      <TextField
        value={message}
        setValue={setMessage}
        error={errors.message}
        label="Message"
        required
        multiline
        placeholder="Enter your message"
      />
      <button type="submit" className={styles.button} disabled={status === 'sending'}>
        <Text variant="Button-U" style={{ color: 'var(--background-secondary)' }}>
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </Text>
        <span className={styles.buttonIcon} aria-hidden="true">
          <SendIcon fill="var(--white)" width={16} height={16} />
        </span>
      </button>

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

      <Text as="p" variant="Code-M" className={styles.directEmail} style={{ color: 'var(--white)' }}>
        Prefer email? Write to me at <a href={mailtoHref}>{profile.email}</a>.
      </Text>
    </form>
  );
}
