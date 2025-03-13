'use client';

import React, { useState, useEffect } from 'react';

interface ContactContent {
  title: string;
  content: string;
  email: string;
  phone: string;
  address: string;
  lastUpdated: string;
}

export default function ContactPage() {
  const [content, setContent] = useState<ContactContent>({
    title: 'Contact Us',
    content: 'Have questions or concerns? We\'re here to help! Please feel free to reach out to us through any of the following channels.',
    email: 'support@luxora.com',
    phone: '+1 (555) 123-4567',
    address: '123 Fashion Street, Style City, ST 12345',
    lastUpdated: new Date().toISOString()
  });

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem('websiteContent');
    if (savedContent) {
      const websiteContent = JSON.parse(savedContent);
      if (websiteContent.contact) {
        setContent({
          ...websiteContent.contact,
          lastUpdated: new Date().toISOString()
        });
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-sm rounded-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">{content.title}</h1>
          <div className="prose max-w-none">
            <p className="text-gray-600 mb-6">{content.content}</p>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Email</h3>
                <p className="text-gray-600">{content.email}</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">Phone</h3>
                <p className="text-gray-600">{content.phone}</p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">Address</h3>
                <p className="text-gray-600">{content.address}</p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Last updated: {new Date(content.lastUpdated).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
} 