import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { ShimmerButton } from '../ui/shimmer-button';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

// EmailJS configuration
const PUBLIC_KEY = 'INGshhZ5gJ5BhIb0J';
const SERVICE_ID = 'service_p1u9kzy';
const TEMPLATE_ID = 'template_bb8nrag';

// Initialize EmailJS
emailjs.init({
  publicKey: PUBLIC_KEY,
});

const ContactForm: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  
  const [formData, setFormData] = useState({
    full_name: '',
    email_address: '',
    phone_number: '',
    subject: '',
    message: ''
  });
  
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    loading: false,
    success: false,
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Form validation
    if (!formData.full_name || !formData.email_address || !formData.message) {
      setFormStatus({
        submitted: true,
        loading: false,
        success: false,
        message: 'Please fill in all required fields.'
      });
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email_address)) {
      setFormStatus({
        submitted: true,
        loading: false,
        success: false,
        message: 'Please enter a valid email address.'
      });
      return;
    }
    
    // Set loading state
    setFormStatus({
      submitted: true,
      loading: true,
      success: false,
      message: 'Sending your message...'
    });

    try {
      // Send email using EmailJS with template variables that match the HTML template
      const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        full_name: formData.full_name,
        email_address: formData.email_address, 
        phone_number: formData.phone_number,
        subject: formData.subject || "General Inquiry",
        message: formData.message,
      });
      
      console.log('Email sent successfully:', result.text);
      
      // Success state
      setFormStatus({
        submitted: true,
        loading: false,
        success: true,
        message: 'Thank you for your message! We will get back to you shortly.'
      });
      
      // Reset form
      setFormData({
        full_name: '',
        email_address: '',
        phone_number: '',
        subject: '',
        message: ''
      });
      
      // Reset status after 5 seconds
      setTimeout(() => {
        setFormStatus({
          submitted: false,
          loading: false,
          success: false,
          message: ''
        });
      }, 5000);
      
    } catch (error) {
      console.error('Failed to send email:', error);
      
      // Error state
      setFormStatus({
        submitted: true,
        loading: false,
        success: false,
        message: 'Failed to send your message. Please try again or contact us directly by phone.'
      });
    }
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
              Contact Form
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Let's Discuss Your Project</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Fill out the form below with your project details and our team will get back to you as soon as possible.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-gray-200">
            {formStatus.submitted ? (
              <div className={`p-8 rounded-xl flex items-center ${
                formStatus.loading ? 'bg-blue-50 text-blue-800' : 
                formStatus.success ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
              }`}>
                <div className="mr-4">
                  {formStatus.loading ? (
                    <Loader2 className="h-12 w-12 text-blue-500 animate-spin" />
                  ) : formStatus.success ? (
                    <CheckCircle2 className="h-12 w-12 text-green-500" />
                  ) : (
                    <AlertCircle className="h-12 w-12 text-red-500" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">
                    {formStatus.loading ? 'Sending Message...' : 
                     formStatus.success ? 'Message Sent Successfully!' : 'Error Sending Message'}
                  </h3>
                  <p>{formStatus.message}</p>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Name Input */}
                  <div>
                    <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="full_name"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  {/* Email Input */}
                  <div>
                    <label htmlFor="email_address" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email_address"
                      name="email_address"
                      value={formData.email_address}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Phone Input */}
                  <div>
                    <label htmlFor="phone_number" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone_number"
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  {/* Subject Select */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 appearance-none"
                    >
                      <option value="" disabled>Select a subject</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Project Quote">Project Quote</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Career Information">Career Information</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                
                {/* Message Textarea */}
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    required
                  ></textarea>
                </div>
                
                <div className="text-center">
                  <ShimmerButton 
                    background="rgba(37, 99, 235, 1)" 
                    shimmerColor="#ffffff" 
                    className="font-medium px-8 py-3"
                    type="submit"
                    disabled={formStatus.loading}
                  >
                    <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-white flex items-center justify-center">
                      {formStatus.loading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </span>
                  </ShimmerButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;