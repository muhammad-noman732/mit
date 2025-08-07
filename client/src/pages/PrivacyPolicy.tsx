import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COMPANY_INFO } from "@/lib/constants";

export default function PrivacyPolicy() {
  const sections = [
    {
      title: "Information We Collect",
      content: [
        "Personal information you provide when contacting us, including name, email address, phone number, and project details",
        "Technical information about your device and browser when visiting our website",
        "Communication records when you interact with our support team",
        "Project-related information shared during consultation and development processes"
      ]
    },
    {
      title: "How We Use Your Information",
      content: [
        "To provide and improve our mobile app development services",
        "To communicate with you about your projects and our services",
        "To send you updates about our services (only if you've opted in)",
        "To comply with legal obligations and protect our business interests",
        "To analyze website usage and improve user experience"
      ]
    },
    {
      title: "Information Sharing",
      content: [
        "We do not sell, trade, or rent your personal information to third parties",
        "We may share information with trusted service providers who assist in our operations",
        "We may disclose information when required by law or to protect our rights",
        "Project collaborators may access relevant project information as necessary"
      ]
    },
    {
      title: "Data Security",
      content: [
        "We implement industry-standard security measures to protect your data",
        "All communications are encrypted using SSL/TLS protocols",
        "Access to personal information is restricted to authorized personnel only",
        "Regular security audits and updates are performed on our systems"
      ]
    },
    {
      title: "Your Rights",
      content: [
        "Right to access your personal information",
        "Right to correct inaccurate or incomplete data",
        "Right to request deletion of your personal information",
        "Right to restrict or object to certain processing activities",
        "Right to data portability where applicable"
      ]
    },
    {
      title: "Cookies and Tracking",
      content: [
        "We use essential cookies for website functionality",
        "Analytics cookies help us understand website usage (with your consent)",
        "Marketing cookies are used only if you provide explicit consent",
        "You can manage cookie preferences through our cookie consent banner"
      ]
    },
    {
      title: "Data Retention",
      content: [
        "We retain personal information only as long as necessary for our services",
        "Project-related data is typically retained for 7 years after project completion",
        "Marketing communications data is retained until you unsubscribe",
        "Website analytics data is retained for 26 months"
      ]
    },
    {
      title: "International Transfers",
      content: [
        "Your data may be processed in countries outside the UK/EU",
        "We ensure appropriate safeguards are in place for international transfers",
        "All transfers comply with applicable data protection laws",
        "You can request details about specific transfer mechanisms"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="gradient-primary text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">Privacy Policy</h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
              </p>
            </div>
          </div>
        </section>

        {/* Policy Content */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Introduction */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="text-2xl">Introduction</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                    {COMPANY_INFO.name} ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                    <strong>Company Details:</strong><br />
                    {COMPANY_INFO.name}<br />
                    Company Registration Number: {COMPANY_INFO.registrationNumber}<br />
                    Registered: {COMPANY_INFO.registrationDate}<br />
                    Address: {COMPANY_INFO.address.street}, {COMPANY_INFO.address.city} {COMPANY_INFO.address.postcode}, {COMPANY_INFO.address.country}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Last updated: January 2025
                  </p>
                </CardContent>
              </Card>

              {/* Policy Sections */}
              {sections.map((section, index) => (
                <Card key={index} className="mb-8">
                  <CardHeader>
                    <CardTitle className="text-xl">{section.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {section.content.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-gray-600 dark:text-gray-300 leading-relaxed flex items-start">
                          <span className="text-accent-orange mr-3 mt-2">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}

              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Contact Us About Privacy</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                    If you have any questions about this Privacy Policy or our data practices, please contact us:
                  </p>
                  <div className="space-y-2 text-gray-600 dark:text-gray-300">
                    <p><strong>Email:</strong> <a href={`mailto:${COMPANY_INFO.contact.email}`} className="text-accent-orange hover:text-accent-yellow">{COMPANY_INFO.contact.email}</a></p>
                    <p><strong>Phone:</strong> <a href={`tel:${COMPANY_INFO.contact.phone}`} className="text-accent-orange hover:text-accent-yellow">{COMPANY_INFO.contact.phone}</a></p>
                    <p><strong>Address:</strong> {COMPANY_INFO.address.street}, {COMPANY_INFO.address.city} {COMPANY_INFO.address.postcode}, {COMPANY_INFO.address.country}</p>
                    <p><strong>Working Hours:</strong> {COMPANY_INFO.contact.workingHours}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
