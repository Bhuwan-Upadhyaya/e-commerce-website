'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface FooterContent {
  aboutUs: {
    title: string;
    description: string;
  };
  customerService: {
    title: string;
    links: {
      contact: string;
      faq: string;
      shipping: string;
    };
  };
  legal: {
    title: string;
    links: {
      privacy: string;
      terms: string;
      refund: string;
    };
  };
  social: {
    title: string;
    links: {
      facebook: string;
      instagram: string;
      twitter: string;
    };
  };
}

export default function Footer() {
  const [content, setContent] = useState<FooterContent>({
    aboutUs: {
      title: 'About Us',
      description: 'Quality Products Delivering at Your Door',
    },
    customerService: {
      title: 'Customer Service',
      links: {
        contact: 'Contact Us',
        faq: 'FAQ',
        shipping: 'Shipping Information',
      },
    },
    legal: {
      title: 'Legal',
      links: {
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
        refund: 'Refund Policy',
      },
    },
    social: {
      title: 'Connect With Us',
      links: {
        facebook: 'Facebook',
        instagram: 'Instagram',
        twitter: 'Twitter',
      },
    },
  });

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem('websiteContent');
    if (savedContent) {
      const parsedContent = JSON.parse(savedContent);
      if (parsedContent.footer) {
        setContent(parsedContent.footer);
      }
    }
  }, []);

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Us */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{content.aboutUs.title}</h3>
            <p className="text-gray-400">{content.aboutUs.description}</p>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{content.customerService.title}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white">
                  {content.customerService.links.contact}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-white">
                  {content.customerService.links.faq}
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-gray-400 hover:text-white">
                  {content.customerService.links.shipping}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{content.legal.title}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/policy" className="text-gray-400 hover:text-white">
                  {content.legal.links.privacy}
                </Link>
              </li>
              <li>
                <Link href="/agreement" className="text-gray-400 hover:text-white">
                  {content.legal.links.terms}
                </Link>
              </li>
              <li>
                <Link href="/refund" className="text-gray-400 hover:text-white">
                  {content.legal.links.refund}
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{content.social.title}</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white">
                  {content.social.links.facebook}
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white">
                  {content.social.links.instagram}
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white">
                  {content.social.links.twitter}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Luxora Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
} 