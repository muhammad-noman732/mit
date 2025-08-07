import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactSchema } from "@shared/schema";
import { COMPANY_INFO } from "@/lib/constants";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare,
  Send,
  CheckCircle
} from "lucide-react";
import type { z } from "zod";

type ContactFormData = z.infer<typeof insertContactSchema>;

export default function Contact() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(insertContactSchema.extend({
      termsAccepted: insertContactSchema.shape.termsAccepted.refine(
        (val) => val === true,
        { message: "You must accept the terms and conditions" }
      )
    })),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      termsAccepted: false,
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for contacting us. We'll get back to you within 24 hours.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Address",
      value: COMPANY_INFO.contact.email,
      link: `mailto:${COMPANY_INFO.contact.email}`,
      description: "Send us an email anytime"
    },
    {
      icon: Phone,
      title: "Phone Number",
      value: COMPANY_INFO.contact.phone,
      link: `tel:${COMPANY_INFO.contact.phone}`,
      description: "Call us during business hours"
    },
    {
      icon: MapPin,
      title: "Office Address",
      value: `${COMPANY_INFO.address.street}, ${COMPANY_INFO.address.city} ${COMPANY_INFO.address.postcode}`,
      link: `https://maps.google.com/?q=${encodeURIComponent(COMPANY_INFO.address.street + ", " + COMPANY_INFO.address.city + " " + COMPANY_INFO.address.postcode)}`,
      description: "Visit our office"
    },
    {
      icon: Clock,
      title: "Working Hours",
      value: COMPANY_INFO.contact.workingHours,
      link: null,
      description: "We're available during these hours"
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
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">Contact Us</h1>
              <p className="text-xl text-gray-200 leading-relaxed">
                Ready to start your next mobile app project? Get in touch with our expert team and let's discuss how we can bring your ideas to life.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form and Info */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-12">
                {/* Contact Form */}
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-2xl flex items-center">
                        <MessageSquare className="mr-3 text-accent-orange" size={24} />
                        Send us a Message
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                          <div className="grid md:grid-cols-2 gap-6">
                            <FormField
                              control={form.control}
                              name="name"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Full Name *</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Enter your full name" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            
                            <FormField
                              control={form.control}
                              name="email"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Email Address *</FormLabel>
                                  <FormControl>
                                    <Input type="email" placeholder="Enter your email" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <div className="grid md:grid-cols-2 gap-6">
                            <FormField
                              control={form.control}
                              name="phone"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Phone Number</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Enter your phone number" {...field} value={field.value || ""} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            
                            <FormField
                              control={form.control}
                              name="subject"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Subject *</FormLabel>
                                  <FormControl>
                                    <Input placeholder="What's this about?" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Message *</FormLabel>
                                <FormControl>
                                  <Textarea 
                                    placeholder="Tell us about your project or question..."
                                    className="min-h-[120px]"
                                    {...field} 
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="termsAccepted"
                            render={({ field }) => (
                              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                  <FormLabel className="text-sm font-normal">
                                    I agree to the <a href="/privacy-policy" className="text-accent-orange hover:text-accent-yellow underline">Privacy Policy</a> and terms of service *
                                  </FormLabel>
                                  <FormMessage />
                                </div>
                              </FormItem>
                            )}
                          />

                          <Button 
                            type="submit" 
                            disabled={mutation.isPending}
                            className="w-full gradient-accent text-white hover:shadow-xl transition-all duration-300 text-lg py-6"
                          >
                            {mutation.isPending ? (
                              <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                Sending Message...
                              </>
                            ) : (
                              <>
                                <Send className="mr-2" size={20} />
                                Send Message
                              </>
                            )}
                          </Button>
                        </form>
                      </Form>
                    </CardContent>
                  </Card>
                </div>

                {/* Contact Information */}
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Get in Touch</h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                      We're here to help you transform your ideas into reality. Reach out to us through any of these channels.
                    </p>
                  </div>

                  {contactInfo.map((info, index) => (
                    <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="bg-gradient-to-r from-accent-orange to-accent-yellow w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <info.icon className="text-white" size={20} />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{info.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{info.description}</p>
                            {info.link ? (
                              <a 
                                href={info.link} 
                                className="text-accent-orange hover:text-accent-yellow transition-colors font-medium"
                                target={info.link.startsWith('http') ? '_blank' : undefined}
                                rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                              >
                                {info.value}
                              </a>
                            ) : (
                              <span className="text-gray-700 dark:text-gray-300">{info.value}</span>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {/* Quick Actions */}
                  <Card className="bg-gradient-to-r from-primary-800 to-primary-700 text-white">
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Quick Actions</h3>
                      <div className="space-y-3">
                        <a 
                          href={`https://wa.me/${COMPANY_INFO.contact.phone.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-sm hover:text-accent-yellow transition-colors"
                        >
                          <MessageSquare size={16} className="mr-2" />
                          WhatsApp Chat
                        </a>
                        <a 
                          href="/projects"
                          className="flex items-center text-sm hover:text-accent-yellow transition-colors"
                        >
                          <CheckCircle size={16} className="mr-2" />
                          View Our Work
                        </a>
                        <a 
                          href="/pricing"
                          className="flex items-center text-sm hover:text-accent-yellow transition-colors"
                        >
                          <CheckCircle size={16} className="mr-2" />
                          Get Pricing
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
