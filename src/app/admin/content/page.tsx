'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

interface WebsiteContent {
  hero: {
    title: string;
    subtitle: string;
    description: string;
  };
  about: {
    title: string;
    content: string;
  };
  contact: {
    title: string;
    content: string;
    email: string;
    phone: string;
    address: string;
  };
  policy: {
    title: string;
    content: string;
  };
  agreement: {
    title: string;
    content: string;
  };
  footer: {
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
  };
}

export default function ContentManagementPage() {
  const { isOwner } = useAuth();
  const [content, setContent] = useState<WebsiteContent>({
    hero: {
      title: '',
      subtitle: '',
      description: '',
    },
    about: {
      title: '',
      content: '',
    },
    contact: {
      title: '',
      content: '',
      email: '',
      phone: '',
      address: '',
    },
    policy: {
      title: '',
      content: '',
    },
    agreement: {
      title: '',
      content: '',
    },
    footer: {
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
    },
  });

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem('websiteContent');
    if (savedContent) {
      try {
        const parsedContent = JSON.parse(savedContent);
        // Ensure footer structure exists
        if (!parsedContent.footer) {
          parsedContent.footer = content.footer;
        }
        setContent(parsedContent);
      } catch (error) {
        console.error('Error parsing saved content:', error);
      }
    }
  }, []);

  const handleSubmit = (section: keyof WebsiteContent) => (e: React.FormEvent) => {
    e.preventDefault();
    const updatedContent = {
      ...content,
      [section]: {
        ...content[section],
        lastUpdated: new Date().toISOString(),
      },
    };
    localStorage.setItem('websiteContent', JSON.stringify(updatedContent));
    alert(`${section.charAt(0).toUpperCase() + section.slice(1)} content updated successfully!`);
  };

  if (!isOwner) {
    return <div>Access denied</div>;
  }

  return (
    <div className="space-y-8 p-6">
      <h1 className="text-3xl font-bold text-gray-900">Website Content Management</h1>

      {/* Hero Section */}
      <div className="bg-white shadow-sm rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Hero Section</h2>
        <form onSubmit={handleSubmit('hero')} className="space-y-4">
          <div>
            <label htmlFor="heroTitle" className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              id="heroTitle"
              value={content.hero.title}
              onChange={(e) => setContent(prev => ({
                ...prev,
                hero: { ...prev.hero, title: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="heroSubtitle" className="block text-sm font-medium text-gray-700">
              Subtitle
            </label>
            <input
              type="text"
              id="heroSubtitle"
              value={content.hero.subtitle}
              onChange={(e) => setContent(prev => ({
                ...prev,
                hero: { ...prev.hero, subtitle: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="heroDescription" className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              id="heroDescription"
              rows={4}
              value={content.hero.description}
              onChange={(e) => setContent(prev => ({
                ...prev,
                hero: { ...prev.hero, description: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex justify-center rounded-md border border-transparent bg-gray-800 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Save Hero Content
          </button>
        </form>
      </div>

      {/* About Section */}
      <div className="bg-white shadow-sm rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">About Page Content</h2>
        <form onSubmit={handleSubmit('about')} className="space-y-4">
          <div>
            <label htmlFor="aboutTitle" className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              id="aboutTitle"
              value={content.about.title}
              onChange={(e) => setContent(prev => ({
                ...prev,
                about: { ...prev.about, title: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="aboutContent" className="block text-sm font-medium text-gray-700">
              Content
            </label>
            <textarea
              id="aboutContent"
              rows={6}
              value={content.about.content}
              onChange={(e) => setContent(prev => ({
                ...prev,
                about: { ...prev.about, content: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex justify-center rounded-md border border-transparent bg-gray-800 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Save About Content
          </button>
        </form>
      </div>

      {/* Contact Section */}
      <div className="bg-white shadow-sm rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Page Content</h2>
        <form onSubmit={handleSubmit('contact')} className="space-y-4">
          <div>
            <label htmlFor="contactTitle" className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              id="contactTitle"
              value={content.contact.title}
              onChange={(e) => setContent(prev => ({
                ...prev,
                contact: { ...prev.contact, title: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="contactContent" className="block text-sm font-medium text-gray-700">
              Content
            </label>
            <textarea
              id="contactContent"
              rows={4}
              value={content.contact.content}
              onChange={(e) => setContent(prev => ({
                ...prev,
                contact: { ...prev.contact, content: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="contactEmail" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="contactEmail"
              value={content.contact.email}
              onChange={(e) => setContent(prev => ({
                ...prev,
                contact: { ...prev.contact, email: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="contactPhone" className="block text-sm font-medium text-gray-700">
              Phone
            </label>
            <input
              type="tel"
              id="contactPhone"
              value={content.contact.phone}
              onChange={(e) => setContent(prev => ({
                ...prev,
                contact: { ...prev.contact, phone: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="contactAddress" className="block text-sm font-medium text-gray-700">
              Address
            </label>
            <textarea
              id="contactAddress"
              rows={3}
              value={content.contact.address}
              onChange={(e) => setContent(prev => ({
                ...prev,
                contact: { ...prev.contact, address: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex justify-center rounded-md border border-transparent bg-gray-800 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Save Contact Content
          </button>
        </form>
      </div>

      {/* Footer Section */}
      <div className="bg-white shadow-sm rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Footer Content</h2>
        <form onSubmit={handleSubmit('footer')} className="space-y-6">
          {/* About Us Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">About Us Section</h3>
            <div>
              <label htmlFor="footerAboutTitle" className="block text-sm font-medium text-gray-700">
                Title
              </label>
              <input
                type="text"
                id="footerAboutTitle"
                value={content.footer.aboutUs.title}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    aboutUs: { ...prev.footer.aboutUs, title: e.target.value }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="footerAboutDescription" className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="footerAboutDescription"
                rows={3}
                value={content.footer.aboutUs.description}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    aboutUs: { ...prev.footer.aboutUs, description: e.target.value }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
          </div>

          {/* Customer Service Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Customer Service Section</h3>
            <div>
              <label htmlFor="footerCustomerServiceTitle" className="block text-sm font-medium text-gray-700">
                Title
              </label>
              <input
                type="text"
                id="footerCustomerServiceTitle"
                value={content.footer.customerService.title}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    customerService: { ...prev.footer.customerService, title: e.target.value }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="footerContactLink" className="block text-sm font-medium text-gray-700">
                Contact Us Link Text
              </label>
              <input
                type="text"
                id="footerContactLink"
                value={content.footer.customerService.links.contact}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    customerService: {
                      ...prev.footer.customerService,
                      links: { ...prev.footer.customerService.links, contact: e.target.value }
                    }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="footerFaqLink" className="block text-sm font-medium text-gray-700">
                FAQ Link Text
              </label>
              <input
                type="text"
                id="footerFaqLink"
                value={content.footer.customerService.links.faq}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    customerService: {
                      ...prev.footer.customerService,
                      links: { ...prev.footer.customerService.links, faq: e.target.value }
                    }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="footerShippingLink" className="block text-sm font-medium text-gray-700">
                Shipping Information Link Text
              </label>
              <input
                type="text"
                id="footerShippingLink"
                value={content.footer.customerService.links.shipping}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    customerService: {
                      ...prev.footer.customerService,
                      links: { ...prev.footer.customerService.links, shipping: e.target.value }
                    }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
          </div>

          {/* Legal Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Legal Section</h3>
            <div>
              <label htmlFor="footerLegalTitle" className="block text-sm font-medium text-gray-700">
                Title
              </label>
              <input
                type="text"
                id="footerLegalTitle"
                value={content.footer.legal.title}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    legal: { ...prev.footer.legal, title: e.target.value }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="footerPrivacyLink" className="block text-sm font-medium text-gray-700">
                Privacy Policy Link Text
              </label>
              <input
                type="text"
                id="footerPrivacyLink"
                value={content.footer.legal.links.privacy}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    legal: {
                      ...prev.footer.legal,
                      links: { ...prev.footer.legal.links, privacy: e.target.value }
                    }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="footerTermsLink" className="block text-sm font-medium text-gray-700">
                Terms & Conditions Link Text
              </label>
              <input
                type="text"
                id="footerTermsLink"
                value={content.footer.legal.links.terms}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    legal: {
                      ...prev.footer.legal,
                      links: { ...prev.footer.legal.links, terms: e.target.value }
                    }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="footerRefundLink" className="block text-sm font-medium text-gray-700">
                Refund Policy Link Text
              </label>
              <input
                type="text"
                id="footerRefundLink"
                value={content.footer.legal.links.refund}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    legal: {
                      ...prev.footer.legal,
                      links: { ...prev.footer.legal.links, refund: e.target.value }
                    }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
          </div>

          {/* Social Links Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-900">Social Links Section</h3>
            <div>
              <label htmlFor="footerSocialTitle" className="block text-sm font-medium text-gray-700">
                Title
              </label>
              <input
                type="text"
                id="footerSocialTitle"
                value={content.footer.social.title}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    social: { ...prev.footer.social, title: e.target.value }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="footerFacebookLink" className="block text-sm font-medium text-gray-700">
                Facebook Link Text
              </label>
              <input
                type="text"
                id="footerFacebookLink"
                value={content.footer.social.links.facebook}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    social: {
                      ...prev.footer.social,
                      links: { ...prev.footer.social.links, facebook: e.target.value }
                    }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="footerInstagramLink" className="block text-sm font-medium text-gray-700">
                Instagram Link Text
              </label>
              <input
                type="text"
                id="footerInstagramLink"
                value={content.footer.social.links.instagram}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    social: {
                      ...prev.footer.social,
                      links: { ...prev.footer.social.links, instagram: e.target.value }
                    }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="footerTwitterLink" className="block text-sm font-medium text-gray-700">
                Twitter Link Text
              </label>
              <input
                type="text"
                id="footerTwitterLink"
                value={content.footer.social.links.twitter}
                onChange={(e) => setContent(prev => ({
                  ...prev,
                  footer: {
                    ...prev.footer,
                    social: {
                      ...prev.footer.social,
                      links: { ...prev.footer.social.links, twitter: e.target.value }
                    }
                  }
                }))}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex justify-center rounded-md border border-transparent bg-gray-800 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Save Footer Content
          </button>
        </form>
      </div>

      {/* Policy Section */}
      <div className="bg-white shadow-sm rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Policy Page Content</h2>
        <form onSubmit={handleSubmit('policy')} className="space-y-4">
          <div>
            <label htmlFor="policyTitle" className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              id="policyTitle"
              value={content.policy.title}
              onChange={(e) => setContent(prev => ({
                ...prev,
                policy: { ...prev.policy, title: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="policyContent" className="block text-sm font-medium text-gray-700">
              Content
            </label>
            <textarea
              id="policyContent"
              rows={8}
              value={content.policy.content}
              onChange={(e) => setContent(prev => ({
                ...prev,
                policy: { ...prev.policy, content: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex justify-center rounded-md border border-transparent bg-gray-800 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Save Policy Content
          </button>
        </form>
      </div>

      {/* Agreement Section */}
      <div className="bg-white shadow-sm rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Agreement Page Content</h2>
        <form onSubmit={handleSubmit('agreement')} className="space-y-4">
          <div>
            <label htmlFor="agreementTitle" className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              id="agreementTitle"
              value={content.agreement.title}
              onChange={(e) => setContent(prev => ({
                ...prev,
                agreement: { ...prev.agreement, title: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="agreementContent" className="block text-sm font-medium text-gray-700">
              Content
            </label>
            <textarea
              id="agreementContent"
              rows={8}
              value={content.agreement.content}
              onChange={(e) => setContent(prev => ({
                ...prev,
                agreement: { ...prev.agreement, content: e.target.value }
              }))}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500 sm:text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex justify-center rounded-md border border-transparent bg-gray-800 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Save Agreement Content
          </button>
        </form>
      </div>
    </div>
  );
} 