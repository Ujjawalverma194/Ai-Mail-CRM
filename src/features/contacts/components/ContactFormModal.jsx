import React, { useState, useEffect } from 'react';
import Modal from '../../../components/overlays/Modal';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { toast } from 'react-toastify';
import { contactService } from '../services/contactService';

export default function ContactFormModal({ isOpen, onClose, contact, onSave }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: ''
  });
  const [loading, setLoading] = useState(false);
  const isEditing = !!contact;

  useEffect(() => {
    if (contact) {
      setFormData({
        firstName: contact.firstName || '',
        lastName: contact.lastName || '',
        email: contact.email || '',
        phone: contact.phone || '',
        company: contact.company || '',
        jobTitle: contact.jobTitle || ''
      });
    } else {
      setFormData({ firstName: '', lastName: '', email: '', phone: '', company: '', jobTitle: '' });
    }
  }, [contact, isOpen]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email) {
      toast.error('First Name and Email are required.');
      return;
    }

    setLoading(true);
    try {
      let saved;
      if (isEditing) {
        saved = await contactService.updateContact(contact.id, formData);
        toast.success('Contact updated successfully');
      } else {
        saved = await contactService.createContact(formData);
        toast.success('Contact created successfully');
      }
      onSave(saved);
      onClose();
    } catch (err) {
      toast.error('Failed to save contact');
    } finally {
      setLoading(false);
    }
  };

  const footer = (
    <>
      <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
      <Button variant="primary" onClick={handleSubmit} loading={loading}>
        {isEditing ? 'Save Changes' : 'Create Contact'}
      </Button>
    </>
  );

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={isEditing ? 'Edit Contact' : 'Add New Contact'}
      footer={footer}
    >
      <form id="contact-form" onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-16)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-16)' }}>
          <Input label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} required />
          <Input label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} />
        </div>
        <Input label="Email Address" type="email" name="email" value={formData.email} onChange={handleChange} required />
        <Input label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-16)' }}>
          <Input label="Company" name="company" value={formData.company} onChange={handleChange} />
          <Input label="Job Title" name="jobTitle" value={formData.jobTitle} onChange={handleChange} />
        </div>
      </form>
    </Modal>
  );
}
