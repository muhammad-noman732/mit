import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X } from "lucide-react";

export function PricingPlans() {
  const plans = [
    {
      name: "Free",
      price: 0,
      description: "per month",
      features: [
        { name: "Basic consultation", included: true },
        { name: "Email support", included: true },
        { name: "Project assessment", included: true },
        { name: "Priority support", included: false },
      ],
      buttonText: "Get Started",
      buttonVariant: "outline" as const,
      popular: false,
    },
    {
      name: "Standard",
      price: 49,
      description: "per month",
      features: [
        { name: "Advanced consultation", included: true },
        { name: "Phone & email support", included: true },
        { name: "UI/UX design review", included: true },
        { name: "Basic development", included: true },
      ],
      buttonText: "Choose Plan",
      buttonVariant: "default" as const,
      popular: false,
    },
    {
      name: "Business",
      price: 69,
      description: "per month",
      features: [
        { name: "Full development cycle", included: true },
        { name: "Priority support", included: true },
        { name: "AI integration", included: true },
        { name: "Testing & QA", included: true },
      ],
      buttonText: "Choose Plan",
      buttonVariant: "default" as const,
      popular: true,
    },
    {
      name: "Enterprise",
      price: 99,
      description: "per month",
      features: [
        { name: "Custom solutions", included: true },
        { name: "24/7 dedicated support", included: true },
        { name: "Advanced AI features", included: true },
        { name: "Ongoing maintenance", included: true },
      ],
      buttonText: "Contact Sales",
      buttonVariant: "outline" as const,
      popular: false,
    },
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Choose Your Plan</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">Flexible pricing options to match your project needs and budget requirements</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.popular ? 'border-2 border-accent-orange' : ''} hover:shadow-xl transition-all duration-300`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="gradient-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Popular
                  </div>
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</CardTitle>
                <div className="text-4xl font-bold text-primary-800 dark:text-accent-orange mb-2">${plan.price}</div>
                <div className="text-gray-500 dark:text-gray-400">{plan.description}</div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      {feature.included ? (
                        <Check className="text-green-500 mr-3" size={16} />
                      ) : (
                        <X className="text-gray-400 mr-3" size={16} />
                      )}
                      <span className={feature.included ? "text-gray-700 dark:text-gray-300" : "text-gray-400"}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button 
                  variant={plan.buttonVariant} 
                  className={`w-full ${plan.buttonVariant === 'default' ? 'gradient-accent text-white hover:shadow-lg' : ''}`}
                >
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
