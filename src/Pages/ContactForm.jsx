// ContactForm.jsx
import React, { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage('');
    setErrorMessage('');

    const form = new FormData();
    form.append('name', formData.name);
    form.append('phone', formData.phone);
    form.append('email', formData.email);
    form.append('message', formData.message);

    try {
      const response = await fetch('https://script.google.com/macros/s/AKfycbwkds7vaSUGF3nyJ4oFoO586WJABL_ILmzyqkZYN7XULEnSUya_NihWRypyOHxyIvpbTA/exec', {
        method: 'POST',
        body: form,
      });

      const result = await response.json();
      if (response.ok && result.status === "success") {
        setSuccessMessage('Message sent successfully!');
        setFormData({ name: '', phone: '', email: '', message: '' });
      } else {
        setErrorMessage(result.message || 'Something went wrong');
      }
    } catch (err) {
      console.error('Submission error:', err);
      setErrorMessage('Error submitting the form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-row">
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
      </div>
      <div className="input-row">
        <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
      </div>
      <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange} rows={6} cols={50} required />
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </button>
      {successMessage && <p className="text-success mt-3">{successMessage}</p>}
      {errorMessage && <p className="text-danger mt-3">{errorMessage}</p>}
    </form>
  );
}

export default ContactForm;
