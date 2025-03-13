'use client';

import React, { useState, useEffect } from 'react';

interface AboutContent {
  title: string;
  content: string;
  lastUpdated: string;
}

export default function AboutPage() {
  const [content, setContent] = useState<AboutContent>({
    title: 'About Luxora',
    content: 'Welcome to Luxora, your premier destination for premium fashion and lifestyle products. We are committed to providing our customers with the highest quality items at competitive prices.',
    lastUpdated: new Date().toISOString()
  });

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem('aboutContent');
    if (savedContent) {
      setContent(JSON.parse(savedContent));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-sm rounded-lg p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">{content.title}</h1>
          <div className="prose max-w-none">
            <p className="text-gray-600 whitespace-pre-wrap">{content.content}</p>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Last updated: {new Date(content.lastUpdated).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
} 