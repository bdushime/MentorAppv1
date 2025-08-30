import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, MapPin, Building, Clock } from 'lucide-react';
import Button from '../components/ui/Button';
const OpportunitiesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedField, setSelectedField] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  // Mock data
  const opportunities = [{
    id: 1,
    title: 'Frontend Developer - Mid Level',
    company: 'TechCorp',
    location: 'Remote',
    field: 'technology',
    type: 'job',
    postedBy: 'Dr. Alex Johnson',
    postedDate: '2023-09-12T10:30:00',
    description: 'We are looking for a mid-level frontend developer with React experience to join our team. You will be working on building user interfaces for our enterprise applications.'
  }, {
    id: 2,
    title: 'UX Research Intern',
    company: 'DesignHub',
    location: 'New York, NY',
    field: 'design',
    type: 'internship',
    postedBy: 'Maria Rodriguez',
    postedDate: '2023-09-10T14:45:00',
    description: 'Join our UX team as a research intern. You will assist in conducting user interviews, usability testing, and synthesizing research findings.'
  }, {
    id: 3,
    title: 'Software Engineer - Backend',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    field: 'technology',
    type: 'job',
    postedBy: 'Dr. Alex Johnson',
    postedDate: '2023-09-08T09:15:00',
    description: "We're hiring backend engineers with experience in Go and distributed systems. You will be working on scaling our infrastructure to support millions of users."
  }, {
    id: 4,
    title: 'Financial Analyst',
    company: 'FinGroup',
    location: 'Chicago, IL',
    field: 'finance',
    type: 'job',
    postedBy: 'Robert Chen',
    postedDate: '2023-09-07T11:20:00',
    description: 'Looking for a financial analyst to join our team. The role involves financial modeling, forecasting, and supporting strategic decision-making.'
  }, {
    id: 5,
    title: 'Marketing Coordinator',
    company: 'BrandBoost',
    location: 'Remote',
    field: 'marketing',
    type: 'job',
    postedBy: 'Lisa Thompson',
    postedDate: '2023-09-05T16:45:00',
    description: 'Join our marketing team to coordinate campaigns, analyze performance metrics, and support our growth initiatives across digital channels.'
  }, {
    id: 6,
    title: 'Product Management Workshop',
    company: 'Product School',
    location: 'Virtual',
    field: 'business',
    type: 'event',
    postedBy: 'David Kim',
    postedDate: '2023-09-03T08:30:00',
    description: 'A two-day workshop on product management fundamentals. Learn how to define product strategy, create roadmaps, and prioritize features.'
  }, {
    id: 7,
    title: 'Data Science Bootcamp Scholarship',
    company: 'DataLearn',
    location: 'Online',
    field: 'technology',
    type: 'education',
    postedBy: 'Aisha Patel',
    postedDate: '2023-09-01T13:15:00',
    description: 'Full scholarship opportunity for our 12-week data science bootcamp. Open to underrepresented groups in tech.'
  }, {
    id: 8,
    title: 'Healthcare Administration Assistant',
    company: 'MedCenter',
    location: 'Boston, MA',
    field: 'healthcare',
    type: 'job',
    postedBy: 'James Wilson',
    postedDate: '2023-08-30T09:45:00',
    description: 'Entry-level position in healthcare administration. Assist with patient scheduling, record management, and office operations.'
  }];
  const fieldOptions = [{
    value: 'all',
    label: 'All Fields'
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
  }];
  const typeOptions = [{
    value: 'all',
    label: 'All Types'
  }, {
    value: 'job',
    label: 'Jobs'
  }, {
    value: 'internship',
    label: 'Internships'
  }, {
    value: 'event',
    label: 'Events'
  }, {
    value: 'education',
    label: 'Education'
  }];
  const locationOptions = [{
    value: 'all',
    label: 'All Locations'
  }, {
    value: 'Remote',
    label: 'Remote'
  }, {
    value: 'Virtual',
    label: 'Virtual'
  }, {
    value: 'Online',
    label: 'Online'
  }, {
    value: 'San Francisco, CA',
    label: 'San Francisco'
  }, {
    value: 'New York, NY',
    label: 'New York'
  }, {
    value: 'Chicago, IL',
    label: 'Chicago'
  }, {
    value: 'Boston, MA',
    label: 'Boston'
  }];
  const formatDateRelative = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };
  // Filter opportunities based on search and filters
  const filteredOpportunities = opportunities.filter(opportunity => {
    const matchesSearch = searchQuery === '' || opportunity.title.toLowerCase().includes(searchQuery.toLowerCase()) || opportunity.company.toLowerCase().includes(searchQuery.toLowerCase()) || opportunity.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesField = selectedField === 'all' || opportunity.field === selectedField;
    const matchesType = selectedType === 'all' || opportunity.type === selectedType;
    const matchesLocation = selectedLocation === 'all' || opportunity.location === selectedLocation;
    return matchesSearch && matchesField && matchesType && matchesLocation;
  });
  return <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-3xl font-bold mb-6">Opportunities Hub</h1>
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search opportunities..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
            </div>
            <div className="flex gap-2">
              <select value={selectedField} onChange={e => setSelectedField(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                {fieldOptions.map(option => <option key={option.value} value={option.value}>
                    {option.label}
                  </option>)}
              </select>
              <select value={selectedType} onChange={e => setSelectedType(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                {typeOptions.map(option => <option key={option.value} value={option.value}>
                    {option.label}
                  </option>)}
              </select>
              <select value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                {locationOptions.map(option => <option key={option.value} value={option.value}>
                    {option.label}
                  </option>)}
              </select>
            </div>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <Filter size={16} className="mr-2" />
            <span>Showing {filteredOpportunities.length} opportunities</span>
          </div>
        </div>
        {filteredOpportunities.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOpportunities.map(opportunity => <div key={opportunity.id} className="border rounded-lg hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg">
                      {opportunity.title}
                    </h3>
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full 
                      ${opportunity.type === 'job' ? 'bg-blue-100 text-blue-800' : opportunity.type === 'internship' ? 'bg-green-100 text-green-800' : opportunity.type === 'event' ? 'bg-purple-100 text-purple-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {opportunity.type.charAt(0).toUpperCase() + opportunity.type.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center mb-2">
                    <Building size={14} className="text-gray-400 mr-1" />
                    <span className="text-sm text-gray-600 mr-3">
                      {opportunity.company}
                    </span>
                    <MapPin size={14} className="text-gray-400 mr-1" />
                    <span className="text-sm text-gray-600">
                      {opportunity.location}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                    {opportunity.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center text-xs text-gray-500">
                      <Clock size={12} className="mr-1" />
                      <span>{formatDateRelative(opportunity.postedDate)}</span>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>)}
          </div> : <div className="text-center py-12">
            <p className="text-gray-500 mb-4">
              No opportunities match your search criteria.
            </p>
            <Button variant="secondary" onClick={() => {
          setSearchQuery('');
          setSelectedField('all');
          setSelectedType('all');
          setSelectedLocation('all');
        }}>
              Clear Filters
            </Button>
          </div>}
      </div>
      <div className="bg-indigo-50 rounded-lg p-6 text-center">
        <h2 className="text-xl font-bold mb-2">
          Not seeing what you're looking for?
        </h2>
        <p className="text-gray-600 mb-4">
          Connect with mentors to gain access to exclusive opportunities and
          personalized recommendations.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/mentee/register">
            <Button variant="primary">Find a Mentor</Button>
          </Link>
          <Link to="/mentor/register">
            <Button variant="outline">Become a Mentor</Button>
          </Link>
        </div>
      </div>
    </div>;
};
export default OpportunitiesPage;