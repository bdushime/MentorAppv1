import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Calendar, MessageSquare, Award, Briefcase } from 'lucide-react';
import Button from '../components/ui/Button';
const LandingPage = () => {
  return <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Connect. Learn. Grow.
            </h1>
            <p className="text-xl mb-8">
              MentorMatch connects aspiring professionals with experienced
              mentors to foster growth and accelerate career development.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/mentee/register">
                <Button variant="secondary" size="lg">
                  Find a Mentor
                </Button>
              </Link>
              <Link to="/mentor/register">
                <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white hover:text-indigo-600">
                  Become a Mentor
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* How It Works Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-indigo-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Connect</h3>
              <p className="text-gray-600">
                Browse profiles and connect with mentors who match your career
                goals and interests.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-indigo-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Schedule</h3>
              <p className="text-gray-600">
                Book sessions with your mentor using our smart calendar with
                timezone support.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="text-indigo-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Communicate</h3>
              <p className="text-gray-600">
                Exchange ideas, ask questions, and receive guidance through our
                chat platform.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Platform Features
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <Award className="text-indigo-600" size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Expert Mentors</h3>
                <p className="text-gray-600">
                  Connect with verified professionals from top companies across
                  various industries.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <Calendar className="text-indigo-600" size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Smart Calendar</h3>
                <p className="text-gray-600">
                  Schedule sessions with automatic timezone detection and
                  conversion.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <MessageSquare className="text-indigo-600" size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Group Forums</h3>
                <p className="text-gray-600">
                  Participate in group discussions and learn from collective
                  wisdom.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <Briefcase className="text-indigo-600" size={20} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Opportunities Hub
                </h3>
                <p className="text-gray-600">
                  Access exclusive job opportunities and resources shared by
                  mentors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="bg-indigo-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Take the Next Step in Your Career?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join our community of mentors and mentees and start your journey
            toward professional growth.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/mentee/register">
              <Button variant="secondary" size="lg">
                Find a Mentor
              </Button>
            </Link>
            <Link to="/mentor/register">
              <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white hover:text-indigo-600">
                Become a Mentor
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Success Stories
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="italic text-gray-600 mb-4">
                "Finding a mentor through MentorMatch changed my career
                trajectory. The guidance I received helped me land my dream job
                at a tech company."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-300 rounded-full mr-4"></div>
                <div>
                  <p className="font-semibold">Sarah Johnson</p>
                  <p className="text-gray-500 text-sm">UX Designer</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="italic text-gray-600 mb-4">
                "As a mentor, I've been able to give back to my industry while
                connecting with talented individuals. The platform makes it easy
                to manage my mentees."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-300 rounded-full mr-4"></div>
                <div>
                  <p className="font-semibold">Michael Chen</p>
                  <p className="text-gray-500 text-sm">Engineering Manager</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="italic text-gray-600 mb-4">
                "The opportunities shared by my mentor were game-changing. I was
                able to network with industry leaders and find a position that
                truly aligned with my goals."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-300 rounded-full mr-4"></div>
                <div>
                  <p className="font-semibold">Aisha Patel</p>
                  <p className="text-gray-500 text-sm">Marketing Specialist</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>;
};
export default LandingPage;