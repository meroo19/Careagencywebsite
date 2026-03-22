import { Link } from "react-router";
import { 
  Heart, 
  Users, 
  Home, 
  Clock, 
  Activity, 
  Utensils, 
  Car, 
  Pill,
  CheckCircle 
} from "lucide-react";
import { motion } from "motion/react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const services = [
  {
    icon: Heart,
    title: "Personal Care",
    description: "Comprehensive assistance with daily living activities to maintain dignity and independence.",
    features: [
      "Bathing and grooming",
      "Dressing assistance",
      "Mobility support",
      "Toileting and incontinence care",
      "Personal hygiene"
    ],
    color: "blue"
  },
  {
    icon: Users,
    title: "Companion Care",
    description: "Friendly companionship and emotional support to enhance quality of life.",
    features: [
      "Conversation and socialization",
      "Activity planning and engagement",
      "Accompaniment to appointments",
      "Light housekeeping",
      "Emotional support"
    ],
    color: "green"
  },
  {
    icon: Home,
    title: "Live-in Care",
    description: "24/7 care with a caregiver residing in the client's home for continuous support.",
    features: [
      "Around-the-clock availability",
      "Overnight monitoring",
      "Emergency response",
      "Consistent caregiver",
      "Peace of mind for families"
    ],
    color: "purple"
  },
  {
    icon: Clock,
    title: "Respite Care",
    description: "Temporary relief for family caregivers while ensuring quality care continues.",
    features: [
      "Flexible scheduling",
      "Short-term or long-term",
      "Trained professionals",
      "Maintain care routines",
      "Family caregiver support"
    ],
    color: "orange"
  },
  {
    icon: Activity,
    title: "Dementia & Alzheimer's Care",
    description: "Specialized care for individuals with cognitive impairments and memory loss.",
    features: [
      "Memory care expertise",
      "Behavioral management",
      "Safety supervision",
      "Cognitive stimulation",
      "Family education and support"
    ],
    color: "red"
  },
  {
    icon: Utensils,
    title: "Meal Preparation",
    description: "Nutritious meal planning and preparation tailored to dietary needs.",
    features: [
      "Custom meal planning",
      "Dietary restriction accommodation",
      "Grocery shopping",
      "Cooking and serving",
      "Kitchen cleanup"
    ],
    color: "yellow"
  },
  {
    icon: Car,
    title: "Transportation",
    description: "Safe and reliable transportation services for appointments and errands.",
    features: [
      "Medical appointments",
      "Grocery shopping",
      "Social outings",
      "Prescription pickup",
      "Errands and activities"
    ],
    color: "indigo"
  },
  {
    icon: Pill,
    title: "Medication Management",
    description: "Assistance with medication schedules and reminders for proper compliance.",
    features: [
      "Medication reminders",
      "Prescription refill coordination",
      "Dosage assistance",
      "Schedule tracking",
      "Communication with healthcare providers"
    ],
    color: "pink"
  }
];

const colorClasses: Record<string, { bg: string; text: string; iconBg: string }> = {
  blue: { bg: "bg-blue-50", text: "text-blue-600", iconBg: "bg-blue-100" },
  green: { bg: "bg-green-50", text: "text-green-600", iconBg: "bg-green-100" },
  purple: { bg: "bg-purple-50", text: "text-purple-600", iconBg: "bg-purple-100" },
  orange: { bg: "bg-orange-50", text: "text-orange-600", iconBg: "bg-orange-100" },
  red: { bg: "bg-red-50", text: "text-red-600", iconBg: "bg-red-100" },
  yellow: { bg: "bg-yellow-50", text: "text-yellow-600", iconBg: "bg-yellow-100" },
  indigo: { bg: "bg-indigo-50", text: "text-indigo-600", iconBg: "bg-indigo-100" },
  pink: { bg: "bg-pink-50", text: "text-pink-600", iconBg: "bg-pink-100" },
};

export function Services() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 py-16">
        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl mb-6 text-foreground">Our Care Services</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We offer a comprehensive range of home care services tailored to meet the unique needs 
            of each individual. Our professional caregivers are dedicated to providing compassionate, 
            high-quality care that promotes independence and enhances quality of life.
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              const colors = colorClasses[service.color];
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="hover:shadow-lg transition-shadow h-full">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className={`${colors.iconBg} dark:opacity-90 p-3 rounded-lg`}>
                          <Icon className={`size-8 ${colors.text}`} />
                        </div>
                        <div>
                          <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                          <p className="text-muted-foreground">{service.description}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="size-5 text-green-600 shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">How It Works</h2>
            <p className="text-lg text-muted-foreground">
              Our simple four-step process to get started with care
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: "Contact Us", description: "Reach out via phone, email, or our contact form to start the conversation." },
              { step: 2, title: "Free Consultation", description: "We'll meet with you to discuss needs, preferences, and care requirements." },
              { step: 3, title: "Custom Care Plan", description: "We create a personalized care plan and match you with the perfect caregiver." },
              { step: 4, title: "Care Begins", description: "Your dedicated caregiver starts providing compassionate, professional care." }
            ].map((item, index) => (
              <motion.div 
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-semibold">
                  {item.step}
                </div>
                <h3 className="text-xl mb-2 text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section 
        className="py-16 bg-blue-600 text-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Need Help Choosing the Right Service?</h2>
          <p className="text-lg mb-8 text-blue-100">
            Our care coordinators are here to help you find the perfect care solution for your loved ones.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">Get a Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-blue-700">
              <a href="tel:+1234567890">Call Now: (123) 456-7890</a>
            </Button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}