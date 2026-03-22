import { Link } from "react-router";
import { Heart, Shield, Clock, Users, CheckCircle, Star } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6 text-foreground">
                Compassionate Care in the Comfort of Home
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Professional, reliable, and personalized home care services tailored to your loved ones' needs. 
                Available 24/7 with trained, compassionate caregivers.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                  <Link to="/contact">Schedule a Consultation</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/services">Our Services</Link>
                </Button>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-5 text-green-600" />
                  <span className="text-sm text-muted-foreground">Licensed & Insured</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="size-5 text-green-600" />
                  <span className="text-sm text-muted-foreground">24/7 Support</span>
                </div>
              </div>
            </motion.div>
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1765896387387-0538bc9f997e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwY2FyZSUyMG51cnNlJTIwc21pbGluZ3xlbnwxfHx8fDE3NzM5MjM1MTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Caregiver with elderly patient"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">Why Choose CaringHands?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're committed to providing the highest quality of care with compassion, integrity, and professionalism.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: "Compassionate Care", description: "Our caregivers treat every client with dignity, respect, and genuine compassion.", color: "blue" },
              { icon: Shield, title: "Licensed Professionals", description: "All caregivers are thoroughly vetted, trained, and certified professionals.", color: "green" },
              { icon: Clock, title: "24/7 Availability", description: "Round-the-clock care and support whenever you need it, day or night.", color: "purple" },
              { icon: Users, title: "Personalized Plans", description: "Customized care plans tailored to each individual's unique needs and preferences.", color: "orange" }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full">
                    <CardContent className="p-6 text-center">
                      <div className={`bg-${item.color}-100 dark:bg-${item.color}-950 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                        <Icon className={`size-8 text-${item.color}-600`} />
                      </div>
                      <h3 className="text-xl mb-2 text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">Our Services</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive care solutions for all your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                image: "https://images.unsplash.com/photo-1773227060446-93239a553f1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5pb3IlMjB3b21hbiUyMGNhcmVnaXZlciUyMGhvbWV8ZW58MXx8fHwxNzczOTQxMTA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                title: "Personal Care",
                description: "Assistance with daily activities including bathing, dressing, grooming, and mobility support."
              },
              {
                image: "https://images.unsplash.com/photo-1766808982430-7bb268f2844e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGVsZGVybHklMjBwZW9wbGUlMjBzbWlsaW5nfGVufDF8fHx8MTc3Mzk0MTExMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                title: "Companion Care",
                description: "Friendly companionship, conversation, activities, and emotional support for seniors."
              },
              {
                image: "https://images.unsplash.com/photo-1765896387398-1e1ae8d2eb85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwcHJvZmVzc2lvbmFsJTIwY29tcGFzc2lvbmF0ZXxlbnwxfHx8fDE3NzM5NDExMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                title: "Respite Care",
                description: "Temporary relief for family caregivers, ensuring continuous quality care for your loved ones."
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
              >
                <Card className="hover:shadow-lg transition-shadow h-full">
                  <CardContent className="p-6">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="rounded-lg mb-4 w-full h-48 object-cover"
                    />
                    <h3 className="text-xl mb-2 text-foreground">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {service.description}
                    </p>
                    <Button asChild variant="link" className="p-0 text-blue-600">
                      <Link to="/services">Learn More →</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button asChild size="lg" variant="outline">
              <Link to="/services">View All Services</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl mb-4 text-foreground">What Our Families Say</h2>
            <p className="text-lg text-muted-foreground">
              Real stories from the families we've had the privilege to serve
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", role: "Daughter of Client", initials: "SJ", quote: "The caregivers from CaringHands have been a blessing. They treat my mother with such kindness and respect. I couldn't ask for better care.", color: "blue" },
              { name: "Michael Thompson", role: "Son of Client", initials: "MT", quote: "Professional, reliable, and compassionate. The team at CaringHands made the transition to home care seamless for our family.", color: "green" },
              { name: "Eleanor Brown", role: "Client", initials: "EB", quote: "I feel safe and cared for. My caregiver is not just professional but has become a dear friend. Highly recommend CaringHands.", color: "purple" }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="size-5 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 bg-${testimonial.color}-100 dark:bg-${testimonial.color}-950 rounded-full flex items-center justify-center`}>
                        <span className={`text-${testimonial.color}-600 font-semibold`}>{testimonial.initials}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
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
          <h2 className="text-3xl md:text-4xl mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 text-blue-100">
            Schedule a free consultation today and discover how we can help your family.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">Schedule Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-blue-700">
              <a href="tel:+1234567890">Call (123) 456-7890</a>
            </Button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}