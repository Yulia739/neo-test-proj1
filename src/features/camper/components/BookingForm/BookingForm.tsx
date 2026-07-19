import { Button, Input, Toast } from '@/shared/components';
import type { BookingPayload } from '@/shared/types';
import React, { useState } from 'react';
import styles from './BookingForm.module.css';

interface BookingFormProps {
  camperName: string;
  onSubmit: (data: BookingPayload) => void;
}

interface FormData {
  name: string;
  email: string;
}

interface FormErrors {
  name?: string;
  email?: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      onSubmit({ ...formData, bookingDate: '', comment: '' });
      setShowToast(true);

      // Reset form
      setFormData({
        name: '',
        email: '',
      });
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange =
    (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));

      // Clear error when user starts typing
      if (errors[field]) {
        setErrors((prev) => ({
          ...prev,
          [field]: undefined,
        }));
      }
    };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Book your campervan now</h3>
      <p className={styles.subtitle}>
        Stay connected! We are always ready to help you.
      </p>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <Input
          placeholder="Name*"
          aria-label="Name"
          value={formData.name}
          onChange={handleInputChange('name')}
          error={errors.name}
          fullWidth
          className={styles.input}
        />

        <Input
          type="email"
          placeholder="Email*"
          aria-label="Email"
          value={formData.email}
          onChange={handleInputChange('email')}
          error={errors.email}
          fullWidth
          className={styles.input}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isSubmitting}
          fullWidth
          className={styles.sendButton}
        >
          {isSubmitting ? 'Booking...' : 'Send'}
        </Button>
      </form>

      {showToast && (
        <Toast
          message="Booking successful! We will contact you soon."
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
};
