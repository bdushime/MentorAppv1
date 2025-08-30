import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar, MessageSquare, Briefcase, Bell, Settings, ChevronDown, CheckCircle, XCircle, Plus } from 'lucide-react';
import Button from '../components/ui/Button';
const MentorDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  // Mock data
  const mentorData = {
    name: 'Dr. Alex Johnson',
    profession: 'Senior Software Engineer',
    company: 'TechCorp',
    availableSlots: 2,
    maxMentees: 5,
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  };
  const menteeRequests = [{
    id: 1,
    name: 'Emma Wilson',
    profession: 'Junior Developer',
    message: 'I would love to learn more about system architecture and career growth in tech.',
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg'
  }, {
    id: 2,
    name: 'Michael Chen',
    profession: 'CS Student',
    message: "I'm graduating next year and would appreciate guidance on entering the industry.",
    avatar: 'https://randomuser.me/api/portraits/men/52.jpg'
  }];
  const currentMentees = [{
    id: 3,
    name: 'Sarah Parker',
    profession: 'Frontend Developer',
    nextSession: '2023-09-15T14:00:00',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
  }, {
    id: 4,
    name: 'James Rodriguez',
    profession: 'DevOps Engineer',
    nextSession: '2023-09-17T10:30:00',
    avatar: 'https://randomuser.me/api/portraits/men/41.jpg'
  }, {
    id: 5,
    name: 'Priya Sharma',
    profession: 'QA Specialist',
    nextSession: '2023-09-20T16:00:00',
    avatar: 'https://randomuser.me/api/portraits/women/63.jpg'
  }];
  const upcomingSessions = [{
    id: 1,
    menteeName: 'Sarah Parker',
    date: '2023-09-15T14:00:00',
    duration: 45,
    topic: 'Career progression discussion'
  }, {
    id: 2,
    menteeName: 'James Rodriguez',
    date: '2023-09-17T10:30:00',
    duration: 60,
    topic: 'Code review and architecture feedback'
  }, {
    id: 3,
    menteeName: 'Priya Sharma',
    date: '2023-09-20T16:00:00',
    duration: 30,
    topic: 'Testing strategies for microservices'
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
  return <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-white rounded-lg shadow-md p-6">
          <div className="flex flex-col items-center mb-6">
            <img src={mentorData.avatar} alt={mentorData.name} className="w-24 h-24 rounded-full mb-4 object-cover border-4 border-indigo-100" />
            <h2 className="text-xl font-bold">{mentorData.name}</h2>
            <p className="text-gray-600 text-sm">{mentorData.profession}</p>
            <p className="text-gray-500 text-sm">{mentorData.company}</p>
          </div>
          <div className="mb-6">
            <div className="bg-indigo-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600 mb-1">
                Available Mentee Slots
              </p>
              <div className="text-2xl font-bold text-indigo-600">
                {mentorData.availableSlots}/{mentorData.maxMentees}
              </div>
            </div>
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
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">Mentee Requests</h2>
                  <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                    {menteeRequests.length} New
                  </span>
                </div>
                {menteeRequests.length > 0 ? <div className="space-y-4">
                    {menteeRequests.map(request => <div key={request.id} className="border rounded-lg p-4">
                        <div className="flex items-center mb-3">
                          <img src={request.avatar} alt={request.name} className="w-12 h-12 rounded-full mr-4 object-cover" />
                          <div>
                            <h3 className="font-semibold">{request.name}</h3>
                            <p className="text-sm text-gray-600">
                              {request.profession}
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-4">
                          "{request.message}"
                        </p>
                        <div className="flex justify-end space-x-2">
                          <Button variant="outline" size="sm">
                            <XCircle size={16} className="mr-1" />
                            Decline
                          </Button>
                          <Button variant="primary" size="sm">
                            <CheckCircle size={16} className="mr-1" />
                            Accept
                          </Button>
                        </div>
                      </div>)}
                  </div> : <p className="text-gray-500 text-center py-4">
                    No pending mentee requests.
                  </p>}
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">Current Mentees</h2>
                {currentMentees.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentMentees.map(mentee => <div key={mentee.id} className="border rounded-lg p-4">
                        <div className="flex items-center mb-3">
                          <img src={mentee.avatar} alt={mentee.name} className="w-12 h-12 rounded-full mr-4 object-cover" />
                          <div>
                            <h3 className="font-semibold">{mentee.name}</h3>
                            <p className="text-sm text-gray-600">
                              {mentee.profession}
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <div>
                            <p className="text-xs text-gray-500">
                              Next Session
                            </p>
                            <p className="text-sm font-medium">
                              {formatDate(mentee.nextSession)} at{' '}
                              {formatTime(mentee.nextSession)}
                            </p>
                          </div>
                          <Button variant="outline" size="sm">
                            Message
                          </Button>
                        </div>
                      </div>)}
                  </div> : <p className="text-gray-500 text-center py-4">
                    You don't have any mentees yet.
                  </p>}
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">Upcoming Sessions</h2>
                {upcomingSessions.length > 0 ? <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50 text-xs uppercase">
                        <tr>
                          <th className="px-4 py-3 rounded-tl-lg">Mentee</th>
                          <th className="px-4 py-3">Date</th>
                          <th className="px-4 py-3">Time</th>
                          <th className="px-4 py-3">Duration</th>
                          <th className="px-4 py-3 rounded-tr-lg">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {upcomingSessions.map(session => <tr key={session.id} className="border-b">
                            <td className="px-4 py-3">{session.menteeName}</td>
                            <td className="px-4 py-3">
                              {formatDate(session.date)}
                            </td>
                            <td className="px-4 py-3">
                              {formatTime(session.date)}
                            </td>
                            <td className="px-4 py-3">
                              {session.duration} min
                            </td>
                            <td className="px-4 py-3">
                              <Button variant="outline" size="sm">
                                Reschedule
                              </Button>
                            </td>
                          </tr>)}
                      </tbody>
                    </table>
                  </div> : <p className="text-gray-500 text-center py-4">
                    No upcoming sessions.
                  </p>}
              </div>
            </div>}
          {activeTab === 'opportunities' && <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Opportunities Hub</h2>
                <Button variant="primary" size="sm">
                  <Plus size={16} className="mr-1" />
                  Post New Opportunity
                </Button>
              </div>
              <div className="mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold">Private Opportunities</h3>
                  <span className="text-sm text-gray-500">
                    Visible only to your mentees
                  </span>
                </div>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <h4 className="font-semibold">
                        Frontend Developer - Mid Level
                      </h4>
                      <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                        Private
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      TechCorp • Remote
                    </p>
                    <p className="text-gray-700 mb-4">
                      Looking for a mid-level frontend developer with React
                      experience to join our team.
                    </p>
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-500">
                        Posted 2 days ago
                      </div>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <h4 className="font-semibold">
                        Mentorship Circle - System Design
                      </h4>
                      <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                        Private
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      Learning Group • Virtual
                    </p>
                    <p className="text-gray-700 mb-4">
                      I'm starting a weekly system design discussion group. Let
                      me know if you're interested in joining.
                    </p>
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-500">
                        Posted 1 week ago
                      </div>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold">Public Opportunities</h3>
                  <span className="text-sm text-gray-500">
                    Visible to all platform users
                  </span>
                </div>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <h4 className="font-semibold">
                        Software Engineer - Backend
                      </h4>
                      <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                        Public
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      TechCorp • San Francisco, CA
                    </p>
                    <p className="text-gray-700 mb-4">
                      We're hiring backend engineers with experience in Go and
                      distributed systems.
                    </p>
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-500">
                        Posted 3 days ago
                      </div>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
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
export default MentorDashboard;