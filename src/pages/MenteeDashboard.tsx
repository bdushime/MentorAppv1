import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar, MessageSquare, Briefcase, Search, Settings, Star, Clock, CheckCircle, X } from 'lucide-react';
import Button from '../components/ui/Button';
const MenteeDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  // Mock data
  const menteeData = {
    name: 'Jamie Smith',
    profession: 'Junior Developer',
    interests: 'Web Development, UX Design',
    avatar: 'https://randomuser.me/api/portraits/women/33.jpg'
  };
  const suggestedMentors = [{
    id: 1,
    name: 'Dr. Alex Johnson',
    profession: 'Senior Software Engineer',
    company: 'TechCorp',
    expertise: 'System Architecture, React, Node.js',
    matchScore: 95,
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  }, {
    id: 2,
    name: 'Maria Rodriguez',
    profession: 'UX/UI Design Lead',
    company: 'DesignHub',
    expertise: 'User Research, Wireframing, Figma',
    matchScore: 88,
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg'
  }, {
    id: 3,
    name: 'David Kim',
    profession: 'Frontend Engineer',
    company: 'WebTech',
    expertise: 'JavaScript, CSS, Performance Optimization',
    matchScore: 82,
    avatar: 'https://randomuser.me/api/portraits/men/75.jpg'
  }];
  const pendingRequests = [{
    id: 1,
    mentorName: 'Dr. Alex Johnson',
    mentorProfession: 'Senior Software Engineer',
    mentorCompany: 'TechCorp',
    status: 'pending',
    sentDate: '2023-09-10T10:30:00',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  }];
  const currentMentors = [{
    id: 1,
    name: 'Maria Rodriguez',
    profession: 'UX/UI Design Lead',
    company: 'DesignHub',
    nextSession: '2023-09-18T15:00:00',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg'
  }];
  const upcomingSessions = [{
    id: 1,
    mentorName: 'Maria Rodriguez',
    date: '2023-09-18T15:00:00',
    duration: 45,
    topic: 'UX portfolio review'
  }];
  const opportunities = [{
    id: 1,
    title: 'Frontend Developer - Mid Level',
    company: 'TechCorp',
    location: 'Remote',
    postedBy: 'Dr. Alex Johnson',
    postedDate: '2023-09-12T10:30:00',
    type: 'private'
  }, {
    id: 2,
    title: 'UX Research Intern',
    company: 'DesignHub',
    location: 'New York, NY',
    postedBy: 'Maria Rodriguez',
    postedDate: '2023-09-10T14:45:00',
    type: 'private'
  }, {
    id: 3,
    title: 'Software Engineer - Backend',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    postedBy: 'Dr. Alex Johnson',
    postedDate: '2023-09-08T09:15:00',
    type: 'public'
  }];
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  const formatDateRelative = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return formatDate(dateString);
  };
  return <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col items-center mb-6">
            <img src={menteeData.avatar} alt={menteeData.name} className="w-24 h-24 rounded-full mb-4 object-cover border-4 border-indigo-100" />
            <h2 className="text-xl font-bold">{menteeData.name}</h2>
            <p className="text-gray-600 text-sm">{menteeData.profession}</p>
            <p className="text-gray-500 text-sm mt-1">{menteeData.interests}</p>
          </div>
          <nav>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center p-2 rounded-md ${activeTab === 'overview' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-100'}`}>
                  <Users size={18} className="mr-3" />
                  <span>Overview</span>
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('findMentors')} className={`w-full flex items-center p-2 rounded-md ${activeTab === 'findMentors' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-100'}`}>
                  <Search size={18} className="mr-3" />
                  <span>Find Mentors</span>
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('calendar')} className={`w-full flex items-center p-2 rounded-md ${activeTab === 'calendar' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-100'}`}>
                  <Calendar size={18} className="mr-3" />
                  <span>Calendar</span>
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('messages')} className={`w-full flex items-center p-2 rounded-md ${activeTab === 'messages' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-100'}`}>
                  <MessageSquare size={18} className="mr-3" />
                  <span>Messages</span>
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('opportunities')} className={`w-full flex items-center p-2 rounded-md ${activeTab === 'opportunities' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-100'}`}>
                  <Briefcase size={18} className="mr-3" />
                  <span>Opportunities</span>
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center p-2 rounded-md ${activeTab === 'settings' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-700 hover:bg-gray-100'}`}>
                  <Settings size={18} className="mr-3" />
                  <span>Settings</span>
                </button>
              </li>
            </ul>
          </nav>
        </div>
        {/* Main Content */}
        <div className="flex-1">
          {activeTab === 'overview' && <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">My Mentors</h2>
                {currentMentors.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentMentors.map(mentor => <div key={mentor.id} className="border rounded-lg p-4">
                        <div className="flex items-center mb-3">
                          <img src={mentor.avatar} alt={mentor.name} className="w-12 h-12 rounded-full mr-4 object-cover" />
                          <div>
                            <h3 className="font-semibold">{mentor.name}</h3>
                            <p className="text-sm text-gray-600">
                              {mentor.profession}
                            </p>
                            <p className="text-xs text-gray-500">
                              {mentor.company}
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <div>
                            <p className="text-xs text-gray-500">
                              Next Session
                            </p>
                            <p className="text-sm font-medium">
                              {formatDate(mentor.nextSession)} at{' '}
                              {formatTime(mentor.nextSession)}
                            </p>
                          </div>
                          <Button variant="outline" size="sm">
                            Message
                          </Button>
                        </div>
                      </div>)}
                  </div> : <p className="text-gray-500 text-center py-4">
                    You don't have any mentors yet.
                  </p>}
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">Pending Requests</h2>
                  <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                    {pendingRequests.length} Pending
                  </span>
                </div>
                {pendingRequests.length > 0 ? <div className="space-y-4">
                    {pendingRequests.map(request => <div key={request.id} className="border rounded-lg p-4">
                        <div className="flex items-center mb-3">
                          <img src={request.avatar} alt={request.mentorName} className="w-12 h-12 rounded-full mr-4 object-cover" />
                          <div>
                            <h3 className="font-semibold">
                              {request.mentorName}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {request.mentorProfession}
                            </p>
                            <p className="text-xs text-gray-500">
                              {request.mentorCompany}
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center">
                            <Clock size={14} className="text-gray-400 mr-1" />
                            <span className="text-sm text-gray-500">
                              Sent {formatDateRelative(request.sentDate)}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center">
                              <Clock size={12} className="mr-1" />
                              Pending
                            </span>
                          </div>
                        </div>
                      </div>)}
                  </div> : <p className="text-gray-500 text-center py-4">
                    No pending mentor requests.
                  </p>}
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">Upcoming Sessions</h2>
                {upcomingSessions.length > 0 ? <div className="space-y-4">
                    {upcomingSessions.map(session => <div key={session.id} className="border rounded-lg p-4">
                        <div className="flex justify-between mb-2">
                          <h3 className="font-semibold">
                            {session.mentorName}
                          </h3>
                          <span className="text-sm font-medium text-indigo-600">
                            {session.duration} min
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 mb-3">
                          Topic: {session.topic}
                        </p>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center">
                            <Calendar size={16} className="text-gray-500 mr-2" />
                            <span className="text-sm">
                              {formatDate(session.date)} at{' '}
                              {formatTime(session.date)}
                            </span>
                          </div>
                          <Button variant="outline" size="sm">
                            Reschedule
                          </Button>
                        </div>
                      </div>)}
                  </div> : <p className="text-gray-500 text-center py-4">
                    No upcoming sessions.
                  </p>}
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">Suggested Mentors</h2>
                  <Link to="/findMentors" className="text-indigo-600 text-sm hover:underline">
                    View All
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {suggestedMentors.map(mentor => <div key={mentor.id} className="border rounded-lg p-4">
                      <div className="flex items-center mb-3">
                        <img src={mentor.avatar} alt={mentor.name} className="w-12 h-12 rounded-full mr-4 object-cover" />
                        <div>
                          <div className="flex items-center">
                            <h3 className="font-semibold">{mentor.name}</h3>
                            <span className="ml-2 bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded-full flex items-center">
                              {mentor.matchScore}% Match
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            {mentor.profession}
                          </p>
                          <p className="text-xs text-gray-500">
                            {mentor.company}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 mb-3">
                        <span className="font-medium">Expertise:</span>{' '}
                        {mentor.expertise}
                      </p>
                      <Button variant="primary" size="sm" fullWidth>
                        Request Mentorship
                      </Button>
                    </div>)}
                </div>
              </div>
            </div>}
          {activeTab === 'opportunities' && <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-6">Opportunities Board</h2>
              <div className="mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold">Private Opportunities</h3>
                  <span className="text-sm text-gray-500">
                    Shared by your mentors
                  </span>
                </div>
                <div className="space-y-4">
                  {opportunities.filter(opp => opp.type === 'private').map(opportunity => <div key={opportunity.id} className="border rounded-lg p-4">
                        <div className="flex justify-between mb-2">
                          <h4 className="font-semibold">{opportunity.title}</h4>
                          <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                            Private
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {opportunity.company} • {opportunity.location}
                        </p>
                        <div className="flex justify-between items-center">
                          <div className="text-sm text-gray-500">
                            Shared by {opportunity.postedBy} •{' '}
                            {formatDateRelative(opportunity.postedDate)}
                          </div>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>)}
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold">Public Opportunities</h3>
                  <Link to="/opportunities" className="text-indigo-600 text-sm hover:underline">
                    View All
                  </Link>
                </div>
                <div className="space-y-4">
                  {opportunities.filter(opp => opp.type === 'public').map(opportunity => <div key={opportunity.id} className="border rounded-lg p-4">
                        <div className="flex justify-between mb-2">
                          <h4 className="font-semibold">{opportunity.title}</h4>
                          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                            Public
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {opportunity.company} • {opportunity.location}
                        </p>
                        <div className="flex justify-between items-center">
                          <div className="text-sm text-gray-500">
                            Posted by {opportunity.postedBy} •{' '}
                            {formatDateRelative(opportunity.postedDate)}
                          </div>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>)}
                </div>
              </div>
            </div>}
          {activeTab !== 'overview' && activeTab !== 'opportunities' && <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <h2 className="text-xl font-bold mb-4">Coming Soon</h2>
              <p className="text-gray-600">
                The {activeTab} section is currently under development.
              </p>
            </div>}
        </div>
      </div>
    </div>;
};
export default MenteeDashboard;