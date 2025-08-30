import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';
const MenteeRegistration = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    careerStatus: '',
    fieldOfInterest: '',
    careerGoals: '',
    preferredLanguage: 'English',
    linkedin: '',
    additionalInfo: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };
  const careerStatusOptions = [{
    value: '',
    label: 'Select your current status'
  }, {
    value: 'student',
    label: 'Student'
  }, {
    value: 'entry',
    label: 'Entry-level Professional'
  }, {
    value: 'mid',
    label: 'Mid-level Professional'
  }, {
    value: 'senior',
    label: 'Senior Professional'
  }, {
    value: 'career_changer',
    label: 'Career Changer'
  }, {
    value: 'other',
    label: 'Other'
  }];
  const fieldOptions = [{
    value: '',
    label: 'Select a field'
  }, {
    value: 'technology',
    label: 'Technology'
  }, {
    value: 'business',
    label: 'Business'
  }, {
    value: 'design',
    label: 'Design'
  }, {
    value: 'marketing',
    label: 'Marketing'
  }, {
    value: 'finance',
    label: 'Finance'
  }, {
    value: 'healthcare',
    label: 'Healthcare'
  }, {
    value: 'education',
    label: 'Education'
  }, {
    value: 'other',
    label: 'Other'
  }];
  const languageOptions = [{
    value: 'English',
    label: 'English'
  }, {
    value: 'Spanish',
    label: 'Spanish'
  }, {
    value: 'French',
    label: 'French'
  }, {
    value: 'German',
    label: 'German'
  }, {
    value: 'Mandarin',
    label: 'Mandarin'
  }, {
    value: 'Hindi',
    label: 'Hindi'
  }, {
    value: 'Other',
    label: 'Other'
  }];
  if (isSubmitted) {
    return <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-500" size={40} />
          </div>
          <h1 className="text-3xl font-bold mb-4">Registration Successful!</h1>
          <p className="text-gray-600 mb-8">
            Thank you for registering as a mentee. Your profile has been created
            successfully. You can now browse and connect with mentors who match
            your interests and goals.
          </p>
          <div className="flex justify-center">
            <Link to="/mentee/dashboard">
              <Button variant="primary">Go to Dashboard</Button>
            </Link>
          </div>
        </div>
      </div>;
  }
  return <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="mb-8">
        <Link to="/" className="flex items-center text-indigo-600 hover:text-indigo-800 transition-colors">
          <ArrowLeft size={20} className="mr-2" />
          Back to Home
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-2">Find a Mentor</h1>
        <p className="text-gray-600 mb-8">
          Register as a mentee to connect with experienced professionals who can
          guide you in your career journey.
        </p>
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}>
              1
            </div>
            <div className={`flex-1 h-1 mx-2 ${currentStep >= 2 ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}>
              2
            </div>
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span className={currentStep >= 1 ? 'text-indigo-600' : 'text-gray-500'}>
              Personal Info
            </span>
            <span className={currentStep >= 2 ? 'text-indigo-600' : 'text-gray-500'}>
              Career Goals
            </span>
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          {currentStep === 1 && <div>
              <h2 className="text-xl font-semibold mb-4">
                Personal Information
              </h2>
              <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" required fullWidth />
              <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email address" required fullWidth />
              <Input label="LinkedIn Profile (Optional)" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/yourprofile" fullWidth />
              <Select label="Preferred Language" name="preferredLanguage" value={formData.preferredLanguage} onChange={value => setFormData(prev => ({
            ...prev,
            preferredLanguage: value
          }))} options={languageOptions} required fullWidth />
            </div>}
          {currentStep === 2 && <div>
              <h2 className="text-xl font-semibold mb-4">Career Information</h2>
              <Select label="Current Career Status" name="careerStatus" value={formData.careerStatus} onChange={value => setFormData(prev => ({
            ...prev,
            careerStatus: value
          }))} options={careerStatusOptions} required fullWidth />
              <Select label="Field of Interest" name="fieldOfInterest" value={formData.fieldOfInterest} onChange={value => setFormData(prev => ({
            ...prev,
            fieldOfInterest: value
          }))} options={fieldOptions} required fullWidth />
              <Textarea label="Career Goals" name="careerGoals" value={formData.careerGoals} onChange={handleChange} placeholder="Describe your short-term and long-term career goals (max 500 characters)" required maxLength={500} rows={5} fullWidth />
              <Textarea label="Additional Information (Optional)" name="additionalInfo" value={formData.additionalInfo} onChange={handleChange} placeholder="Any specific areas you're looking for guidance in? Any particular type of mentor you're looking for?" maxLength={500} rows={3} fullWidth />
            </div>}
          <div className="mt-8 flex justify-between">
            {currentStep > 1 && <Button type="button" variant="secondary" onClick={() => setCurrentStep(prev => prev - 1)}>
                Previous
              </Button>}
            {currentStep < 2 ? <Button type="button" variant="primary" onClick={() => setCurrentStep(prev => prev + 1)} className="ml-auto">
                Next
              </Button> : <Button type="submit" variant="primary" disabled={isSubmitting} className="ml-auto">
                {isSubmitting ? 'Submitting...' : 'Complete Registration'}
              </Button>}
          </div>
        </form>
      </div>
    </div>;
};
export default MenteeRegistration;