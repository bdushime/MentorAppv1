import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';
const MentorRegistration = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    profession: '',
    field: '',
    yearsExperience: '',
    maxMentees: '3',
    availabilityStart: '',
    availabilityEnd: '',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    bio: '',
    linkedin: '',
    skills: []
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
  const experienceOptions = [{
    value: '',
    label: 'Select years of experience'
  }, {
    value: '1-3',
    label: '1-3 years'
  }, {
    value: '4-6',
    label: '4-6 years'
  }, {
    value: '7-10',
    label: '7-10 years'
  }, {
    value: '10+',
    label: '10+ years'
  }];
  const menteeOptions = [{
    value: '1',
    label: '1 mentee'
  }, {
    value: '2',
    label: '2 mentees'
  }, {
    value: '3',
    label: '3 mentees'
  }, {
    value: '4',
    label: '4 mentees'
  }, {
    value: '5',
    label: '5 mentees'
  }];
  if (isSubmitted) {
    return <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-500" size={40} />
          </div>
          <h1 className="text-3xl font-bold mb-4">Registration Successful!</h1>
          <p className="text-gray-600 mb-8">
            Thank you for registering as a mentor. Your application has been
            submitted and is pending review. We'll notify you once your profile
            is approved.
          </p>
          <div className="flex justify-center">
            <Link to="/mentor/dashboard">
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
        <h1 className="text-3xl font-bold mb-2">Become a Mentor</h1>
        <p className="text-gray-600 mb-8">
          Share your expertise and help others grow in their careers. Complete
          the form below to register as a mentor.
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
            <div className={`flex-1 h-1 mx-2 ${currentStep >= 3 ? 'bg-indigo-600' : 'bg-gray-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 3 ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}>
              3
            </div>
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span className={currentStep >= 1 ? 'text-indigo-600' : 'text-gray-500'}>
              Basic Info
            </span>
            <span className={currentStep >= 2 ? 'text-indigo-600' : 'text-gray-500'}>
              Professional Details
            </span>
            <span className={currentStep >= 3 ? 'text-indigo-600' : 'text-gray-500'}>
              Availability
            </span>
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          {currentStep === 1 && <div>
              <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
              <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" required fullWidth />
              <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email address" required fullWidth />
              <Input label="LinkedIn Profile (Optional)" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/yourprofile" fullWidth />
            </div>}
          {currentStep === 2 && <div>
              <h2 className="text-xl font-semibold mb-4">
                Professional Details
              </h2>
              <Input label="Current Profession/Job Title" name="profession" value={formData.profession} onChange={handleChange} placeholder="E.g., Software Engineer, Marketing Manager" required fullWidth />
              <Select label="Field/Industry" name="field" value={formData.field} onChange={value => setFormData(prev => ({
            ...prev,
            field: value
          }))} options={fieldOptions} required fullWidth />
              <Select label="Years of Experience" name="yearsExperience" value={formData.yearsExperience} onChange={value => setFormData(prev => ({
            ...prev,
            yearsExperience: value
          }))} options={experienceOptions} required fullWidth />
              <Textarea label="Bio" name="bio" value={formData.bio} onChange={handleChange} placeholder="Tell us about yourself, your expertise, and why you want to be a mentor (max 500 characters)" required maxLength={500} rows={5} fullWidth />
            </div>}
          {currentStep === 3 && <div>
              <h2 className="text-xl font-semibold mb-4">
                Availability & Preferences
              </h2>
              <Select label="Maximum Number of Mentees" name="maxMentees" value={formData.maxMentees} onChange={value => setFormData(prev => ({
            ...prev,
            maxMentees: value
          }))} options={menteeOptions} required fullWidth />
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-1">
                  Your Timezone (Auto-detected)
                </label>
                <div className="px-4 py-2 border border-gray-300 rounded-md bg-gray-50">
                  {formData.timezone}
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  We'll automatically convert session times for your mentees.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Availability Start Time" type="time" name="availabilityStart" value={formData.availabilityStart} onChange={handleChange} required fullWidth />
                <Input label="Availability End Time" type="time" name="availabilityEnd" value={formData.availabilityEnd} onChange={handleChange} required fullWidth />
              </div>
            </div>}
          <div className="mt-8 flex justify-between">
            {currentStep > 1 && <Button type="button" variant="secondary" onClick={() => setCurrentStep(prev => prev - 1)}>
                Previous
              </Button>}
            {currentStep < 3 ? <Button type="button" variant="primary" onClick={() => setCurrentStep(prev => prev + 1)} className="ml-auto">
                Next
              </Button> : <Button type="submit" variant="primary" disabled={isSubmitting} className="ml-auto">
                {isSubmitting ? 'Submitting...' : 'Complete Registration'}
              </Button>}
          </div>
        </form>
      </div>
    </div>;
};
export default MentorRegistration;