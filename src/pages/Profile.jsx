import React, { useState } from 'react';
import { FaMapMarkerAlt, FaLink, FaBuilding, FaTwitter, FaGithub, FaCalendarAlt, FaCode, FaStar, FaUsers, FaFolder } from 'react-icons/fa';

function Profile() {
  const [activeTab, setActiveTab] = useState('overview');

  const user = {
    username: 'abhaya',
    name: 'Abhaya Bikram Shahi.',
    bio: 'Developer, creator, and open source enthusiast. Building amazing things with code.',
    avatar: 'https://www.abhayabikramshahi.xyz/images/abhaya1.jpg',
    location: 'Nepal',
    website: 'https://abhayabikramshahi.xyz',
    twitter: '@abhayakc_dev',
    company: 'AbhayaHub',
    joinDate: 'Joined July 2020',
    followers: 100,
    following: 100,
    starred: 342
  };

  const repos = [
    {
      name: 'abhaya-language',
      description: 'C-based interpreted programming language designed by Abhaya.',
      stars: 112,
      language: 'C',
      forked: false,
      updatedAt: '2 days ago'
    },
    {
      name: 'mountain-driftz',
      description: 'Minimal streetwear clothing brand website built using React.',
      stars: 87,
      language: 'TypeScript',
      forked: false,
      updatedAt: '1 week ago'
    },
    {
      name: 'school-portal',
      description: 'Dynamic school management web app for Badimalika Secondary School.',
      stars: 133,
      language: 'JavaScript',
      forked: false,
      updatedAt: '3 days ago'
    },
    {
      name: 'bitpersona',
      description: 'AI-powered digital identity management system.',
      stars: 245,
      language: 'Python',
      forked: false,
      updatedAt: '5 hours ago'
    }
  ];

  const pinnedRepos = repos.slice(0, 6);

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Pinned Repositories */}
      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <FaStar className="mr-2 text-yellow-500" /> Pinned
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pinnedRepos.map((repo, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <a href="#" className="font-semibold text-blue-600 hover:underline flex items-center">
                  <FaFolder className="mr-2 text-gray-500" />
                  {repo.name}
                </a>
                <button className="text-gray-400 hover:text-gray-600">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              <p className="text-gray-600 text-sm mb-3">{repo.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center">
                  <span className={`w-3 h-3 rounded-full mr-2 ${repo.language === 'C' ? 'bg-blue-500' : repo.language === 'TypeScript' ? 'bg-blue-600' : repo.language === 'JavaScript' ? 'bg-yellow-500' : 'bg-green-600'}`}></span>
                  {repo.language}
                </div>
                <div className="flex items-center">
                  <FaStar className="mr-1" />
                  {repo.stars}
                </div>
                <span>Updated {repo.updatedAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Recent activity</h2>
        <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-200">
          {[1, 2, 3].map((item) => (
            <div key={item} className="p-4 flex items-start hover:bg-gray-50">
              <div className="mr-3 mt-1">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
              </div>
              <div>
                <p className="text-gray-900">
                  <span className="font-semibold">abhaya</span> pushed to <span className="font-semibold">main</span> at <span className="text-blue-600">abhaya/abhaya-language</span>
                </p>
                <p className="text-gray-500 text-sm">2 hours ago</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderRepositories = () => (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 space-y-4 sm:space-y-0">
        <div className="relative w-full sm:w-auto">
          <input
            type="text"
            placeholder="Find a repository..."
            className="w-full sm:w-80 pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <svg className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div className="flex space-x-2">
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Type: All</option>
            <option>Public</option>
            <option>Private</option>
            <option>Sources</option>
            <option>Forks</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Language: All</option>
            <option>JavaScript</option>
            <option>TypeScript</option>
            <option>Python</option>
            <option>C</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        {repos.map((repo, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div className="flex-1 mb-2 md:mb-0">
                <div className="flex items-center mb-2">
                  <a href="#" className="text-lg font-semibold text-blue-600 hover:underline flex items-center">
                    <FaFolder className="mr-2 text-gray-500" />
                    {repo.name}
                  </a>
                  {!repo.forked && <span className="ml-2 px-2 py-0.5 text-xs bg-blue-100 text-blue-800 rounded-full">Public</span>}
                </div>
                <p className="text-gray-600 mb-3">{repo.description}</p>
                <div className="flex items-center text-xs text-gray-500 space-x-4">
                  <span className="flex items-center">
                    <span className={`w-3 h-3 rounded-full mr-2 ${repo.language === 'C' ? 'bg-blue-500' : repo.language === 'TypeScript' ? 'bg-blue-600' : repo.language === 'JavaScript' ? 'bg-yellow-500' : 'bg-green-600'}`}></span>
                    {repo.language}
                  </span>
                  <span className="flex items-center">
                    <FaStar className="mr-1" /> {repo.stars}
                  </span>
                  <span>Updated {repo.updatedAt}</span>
                </div>
              </div>
              <button className="flex items-center px-4 py-2 text-sm border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors md:ml-4">
                <FaStar className="mr-2" /> Star
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Profile Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8">
            <div className="flex flex-col md:flex-row">
              {/* Avatar */}
              <div className="md:mr-6 mb-4 md:mb-0">
                <img 
                  src={user.avatar} 
                  alt={user.username}
                  className="w-32 h-32 rounded-full border-2 border-white shadow-lg object-cover"
                />
              </div>
              
              {/* Profile Info */}
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-light text-gray-900">{user.name}</h1>
                    <h2 className="text-2xl font-normal text-gray-600">{user.username}</h2>
                  </div>
                  <button className="mt-4 sm:mt-0 px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
                    Edit profile
                  </button>
                </div>
                
                {user.bio && (
                  <p className="text-gray-700 mb-4">{user.bio}</p>
                )}
                
                <div className="flex flex-wrap gap-4 text-gray-600">
                  {user.company && (
                    <div className="flex items-center">
                      <FaBuilding className="mr-2" />
                      {user.company}
                    </div>
                  )}
                  {user.location && (
                    <div className="flex items-center">
                      <FaMapMarkerAlt className="mr-2" />
                      {user.location}
                    </div>
                  )}
                  {user.website && (
                    <div className="flex items-center">
                      <FaLink className="mr-2" />
                      <a href={user.website} className="text-blue-600 hover:underline">
                        {user.website.replace('https://', '')}
                      </a>
                    </div>
                  )}
                  {user.twitter && (
                    <div className="flex items-center">
                      <FaTwitter className="mr-2 text-blue-400" />
                      <a href="#" className="text-blue-600 hover:underline">
                        {user.twitter}
                      </a>
                    </div>
                  )}
                  <div className="flex items-center">
                    <FaCalendarAlt className="mr-2" />
                    {user.joinDate}
                  </div>
                </div>
                
                {/* Stats */}
                <div className="flex space-x-6 mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center">
                    <FaUsers className="mr-2 text-gray-500" />
                    <span className="font-semibold">{user.followers.toLocaleString()}</span>
                    <span className="text-gray-600 ml-1">followers</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-semibold">{user.following.toLocaleString()}</span>
                    <span className="text-gray-600 ml-1">following</span>
                  </div>
                  <div className="flex items-center">
                    <FaStar className="mr-2 text-yellow-500" />
                    <span className="font-semibold">{user.starred.toLocaleString()}</span>
                    <span className="text-gray-600 ml-1">starred</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'overview'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('repositories')}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                activeTab === 'repositories'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Repositories
              <span className="ml-2 bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {repos.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'projects'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Projects
            </button>
            <button
              onClick={() => setActiveTab('packages')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'packages'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Packages
            </button>
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'repositories' && renderRepositories()}
        {activeTab === 'projects' && (
          <div className="text-center py-12">
            <FaCode className="mx-auto text-gray-400 text-6xl mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No projects yet</h3>
            <p className="text-gray-500 mb-6">Projects are a great way to organize your work and collaborate with others.</p>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
              Create a project
            </button>
          </div>
        )}
        {activeTab === 'packages' && (
          <div className="text-center py-12">
            <FaCode className="mx-auto text-gray-400 text-6xl mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">Publish packages</h3>
            <p className="text-gray-500 mb-6">Packages are bundles of software, like Docker images or npm packages, that you can publish and share.</p>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
              Publish your first package
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;