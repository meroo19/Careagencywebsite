import { Link } from "react-router";
import { Award, Users, Heart, Shield, Target, CheckCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function About() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl mb-6 text-gray-900">About CaringHands</h1>
              <p className="text-lg text-gray-700 mb-6">
                Since 2015, CaringHands has been a trusted provider of compassionate home care services. 
                We believe that everyone deserves to age with dignity, independence, and the highest quality 
                of care in the comfort of their own home.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Our mission is to enhance the lives of our clients and their families through personalized, 
                professional care delivered with compassion, respect, and integrity.
              </p>
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link to="/contact">Join Our Family</Link>
              </Button>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1762237798212-bcc000c00891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVhbSUyMHByb2Zlc3Npb25hbCUyMGhlYWx0aGNhcmV8ZW58MXx8fHwxNzczOTQxMTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Healthcare team"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Our Mission & Values</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We are guided by core values that shape everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="size-8 text-blue-600" />
                </div>
                <h3 className="text-xl mb-3 text-gray-900">Compassion</h3>
                <p className="text-gray-600">
                  We treat every client with empathy, kindness, and genuine care, building meaningful relationships 
                  that go beyond basic services.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="size-8 text-green-600" />
                </div>
                <h3 className="text-xl mb-3 text-gray-900">Integrity</h3>
                <p className="text-gray-600">
                  We uphold the highest standards of honesty, transparency, and ethical conduct in all our 
                  interactions and services.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="size-8 text-purple-600" />
                </div>
                <h3 className="text-xl mb-3 text-gray-900">Excellence</h3>
                <p className="text-gray-600">
                  We strive for excellence in every aspect of care, continuously improving our services and 
                  exceeding expectations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-6 text-gray-900">Why Families Choose Us</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-green-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg mb-1 text-gray-900">Experienced Professionals</h3>
                    <p className="text-gray-600">
                      Our caregivers average 8+ years of experience in home healthcare and receive ongoing training.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-green-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg mb-1 text-gray-900">Comprehensive Screening</h3>
                    <p className="text-gray-600">
                      All caregivers undergo thorough background checks, reference verification, and skills assessment.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-green-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg mb-1 text-gray-900">Personalized Matching</h3>
                    <p className="text-gray-600">
                      We carefully match clients with caregivers based on personality, interests, and care needs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-green-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg mb-1 text-gray-900">24/7 Support</h3>
                    <p className="text-gray-600">
                      Our care coordinators are available around the clock to address concerns and adjust care plans.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="size-6 text-green-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg mb-1 text-gray-900">Licensed & Insured</h3>
                    <p className="text-gray-600">
                      Fully licensed, bonded, and insured for your peace of mind and protection.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1765896387398-1e1ae8d2eb85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwcHJvZmVzc2lvbmFsJTIwY29tcGFzc2lvbmF0ZXxlbnwxfHx8fDE3NzM5NDExMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Compassionate care"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl mb-2">2,500+</div>
              <div className="text-blue-100">Clients Served</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl mb-2">150+</div>
              <div className="text-blue-100">Caregivers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl mb-2">11+</div>
              <div className="text-blue-100">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl mb-2">98%</div>
              <div className="text-blue-100">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Accreditations & Certifications</h2>
            <p className="text-lg text-gray-600">
              We maintain the highest standards of care quality and professional excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="size-8 text-yellow-600" />
                </div>
                <h3 className="text-lg mb-2 text-gray-900">Licensed Home Care Agency</h3>
                <p className="text-sm text-gray-600">
                  Fully licensed and regulated by state health authorities
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="size-8 text-blue-600" />
                </div>
                <h3 className="text-lg mb-2 text-gray-900">Bonded & Insured</h3>
                <p className="text-sm text-gray-600">
                  Comprehensive liability and workers compensation coverage
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="size-8 text-green-600" />
                </div>
                <h3 className="text-lg mb-2 text-gray-900">Certified Caregivers</h3>
                <p className="text-sm text-gray-600">
                  All staff certified in CPR, First Aid, and specialized care
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Experience the CaringHands Difference</h2>
          <p className="text-lg text-gray-600 mb-8">
            Join the thousands of families who trust us for compassionate, professional home care.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link to="/contact">Schedule a Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/services">Explore Our Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
