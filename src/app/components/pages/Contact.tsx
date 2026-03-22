import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    console.log("Form submitted:", formData);
    alert("Thank you for your inquiry! We'll be in touch soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      message: ""
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl mb-6 text-gray-900">Contact Us</h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            We're here to answer your questions and help you find the perfect care solution for your family. 
            Reach out today for a free, no-obligation consultation.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                  <p className="text-gray-600">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(123) 456-7890"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="service">Service Interested In</Label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="">Select a service</option>
                          <option value="personal-care">Personal Care</option>
                          <option value="companion-care">Companion Care</option>
                          <option value="live-in-care">Live-in Care</option>
                          <option value="respite-care">Respite Care</option>
                          <option value="dementia-care">Dementia & Alzheimer's Care</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your care needs..."
                        rows={6}
                        required
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full bg-blue-600 hover:bg-blue-700">
                      <Send className="size-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Phone className="size-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-gray-900">Phone</h3>
                      <p className="text-gray-600 text-sm mb-2">Available 24/7</p>
                      <a href="tel:+1234567890" className="text-blue-600 hover:underline">
                        (123) 456-7890
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <Mail className="size-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-gray-900">Email</h3>
                      <p className="text-gray-600 text-sm mb-2">We'll respond within 24 hours</p>
                      <a href="mailto:info@careagency.com" className="text-blue-600 hover:underline">
                        info@careagency.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-purple-100 p-3 rounded-lg">
                      <MapPin className="size-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-gray-900">Address</h3>
                      <p className="text-gray-600 text-sm mb-2">Visit us during office hours</p>
                      <address className="text-gray-700 text-sm not-italic">
                        123 Care Street<br />
                        Your City, ST 12345
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-orange-100 p-3 rounded-lg">
                      <Clock className="size-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-gray-900">Office Hours</h3>
                      <div className="text-sm text-gray-700 space-y-1">
                        <p>Monday - Friday: 8am - 6pm</p>
                        <p>Saturday: 9am - 4pm</p>
                        <p>Sunday: Closed</p>
                        <p className="text-blue-600 mt-2">Emergency care available 24/7</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-600 text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl mb-3">Need Immediate Assistance?</h3>
                  <p className="text-blue-100 text-sm mb-4">
                    Our care coordinators are available 24/7 to help with urgent care needs.
                  </p>
                  <Button asChild variant="secondary" className="w-full">
                    <a href="tel:+1234567890">Call Emergency Line</a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg mb-2 text-gray-900">How quickly can care start?</h3>
                <p className="text-gray-600">
                  We can often begin care within 24-48 hours of your initial consultation, depending on 
                  your specific needs and caregiver availability.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg mb-2 text-gray-900">Are your caregivers insured and bonded?</h3>
                <p className="text-gray-600">
                  Yes, all our caregivers are fully insured, bonded, and have undergone comprehensive 
                  background checks for your peace of mind.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg mb-2 text-gray-900">What if we're not satisfied with our caregiver?</h3>
                <p className="text-gray-600">
                  We offer a satisfaction guarantee. If you're not completely satisfied, we'll work with 
                  you to find a better match at no additional cost.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg mb-2 text-gray-900">Do you accept insurance or Medicare?</h3>
                <p className="text-gray-600">
                  We accept many insurance plans and can help you navigate coverage options. Contact us 
                  to discuss your specific insurance situation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
