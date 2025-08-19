import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, ArrowRight } from 'lucide-react';
import Header from '../components/Header';

const Contact = () => {
    return (
        <div>
            <Header />
            <ContactHero />
            <ContactForm />
            {/* <FAQSection /> */}
        </div>
    )
}

export default Contact


// Hero Section
const ContactHero = () => {
    return (
        <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                        Get in <span className="text-blue-500">Touch</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Have questions about CodeNest? Want to share feedback? We'd love to hear from you.
                        Our team is here to help you succeed.
                    </p>
                </div>
            </div>
        </section>
    );
};

// Contact Form Section
const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Reset form
        setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
        });
        setIsSubmitting(false);

        // Show success message (in a real app, you'd handle this properly)
        alert('Thank you for your message! We\'ll get back to you soon.');
    };

    return (
        <section className="bg-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
                <div className="w-full max-w-xl">
                    {/* Heading */}
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                        Send us a Message
                    </h2>
                    <p className="text-gray-600 mb-8 text-center">
                        Fill out the form below and we'll get back to you as soon as possible.
                    </p>

                    {/* Contact Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name + Email */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                         focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                         transition-all duration-300"
                                    placeholder="Your full name"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                         focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                         transition-all duration-300"
                                    placeholder="your@email.com"
                                />
                            </div>
                        </div>

                        {/* Subject */}
                        <div>
                            <label
                                htmlFor="subject"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Subject *
                            </label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                       transition-all duration-300"
                                placeholder="What's this about?"
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label
                                htmlFor="message"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Message *
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={6}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                       transition-all duration-300 resize-none"
                                placeholder="Tell us more about your inquiry..."
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-blue-600 text-white px-8 py-3 rounded-lg 
                     font-semibold hover:bg-blue-700 disabled:opacity-50 
                     disabled:cursor-not-allowed transition-all duration-300 
                     transform hover:scale-105 flex items-center justify-center"
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <Send className="h-5 w-5 mr-2" />
                                    Send Message
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>

    );
};

// FAQ Section
const FAQSection = () => {
    const faqs = [
        {
            question: "How quickly do you respond to inquiries?",
            answer: "We typically respond to all inquiries within 24 hours during business days. For urgent technical issues, we aim to respond within 4 hours."
        },
        {
            question: "Do you offer technical support?",
            answer: "Yes! We provide comprehensive technical support for all CodeNest users. Premium users get priority support with faster response times."
        },
        {
            question: "Can I schedule a demo?",
            answer: "Absolutely! We'd be happy to show you CodeNest in action. Contact us to schedule a personalized demo that fits your needs."
        },
        {
            question: "Do you offer enterprise solutions?",
            answer: "Yes, we offer enterprise-grade solutions with advanced security, custom integrations, and dedicated support. Contact us to learn more."
        }
    ];

    return (
        <section className="bg-gray-50 py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-xl text-gray-600">
                        Quick answers to common questions about CodeNest.
                    </p>
                </div>

                <div className="space-y-6">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                            <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};