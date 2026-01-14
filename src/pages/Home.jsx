import React from "react";
import { Link } from "react-router-dom";
import { FaBook, FaStar, FaCodeBranch, FaGithub, FaUsers, FaCode, FaTerminal, FaRocket } from "react-icons/fa";

function Home() {
  const repos = [
    {
      name: "abhaya-language",
      description: "C-based interpreted programming language designed by Abhaya.",
      stars: 112,
      forks: 15,
      language: "C",
      owner: "abhaya",
      updatedAt: "2 days ago"
    },
    {
      name: "mountain-driftz",
      description: "Minimal streetwear clothing brand website built using React.",
      stars: 87,
      forks: 10,
      language: "TypeScript",
      owner: "abhaya",
      updatedAt: "1 week ago"
    },
    {
      name: "school-portal",
      description: "Dynamic school management web app for Badimalika Secondary School.",
      stars: 133,
      forks: 19,
      language: "JavaScript",
      owner: "abhaya",
      updatedAt: "3 days ago"
    },
    {
      name: "bitpersona",
      description: "AI-powered digital identity management system.",
      stars: 245,
      forks: 32,
      language: "Python",
      owner: "abhaya",
      updatedAt: "5 hours ago"
    }
  ];

  const trendingRepos = [
    {
      name: "react",
      owner: "facebook",
      description: "The library for web and native user interfaces.",
      stars: "220k",
      language: "JavaScript",
      trend: "+1.2k stars today"
    },
    {
      name: "vscode",
      owner: "microsoft",
      description: "Visual Studio Code",
      stars: "150k",
      language: "TypeScript",
      trend: "+892 stars today"
    },
    {
      name: "tailwindcss",
      owner: "tailwindlabs",
      description: "A utility-first CSS framework for rapid UI development.",
      stars: "75k",
      language: "CSS",
      trend: "+654 stars today"
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* GitHub-like Header */}
      <div className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <FaGithub className="text-6xl" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Where the world builds software</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
            Millions of developers and companies build, ship, and maintain their software on AbhayaHub—
            the largest and most advanced development platform in the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/vault"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-md transition-colors duration-200"
            >
              Explore Repositories
            </Link>
            <button className="bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-md transition-colors duration-200 border border-gray-600">
              Sign up for free
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Built for developers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              AbhayaHub comes with everything you need to build software better, together.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <FaCode className="text-3xl text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold">Collaboration first</h3>
              </div>
              <p className="text-gray-600">
                Work together with your team using pull requests, discussions, and code reviews.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <FaTerminal className="text-3xl text-green-600 mr-3" />
              <h3 className="text-xl font-semibold">Developer tools</h3>
              </div>
              <p className="text-gray-600">
                Integrated CI/CD, automated testing, and deployment pipelines out of the box.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4">
                <FaRocket className="text-3xl text-purple-600 mr-3" />
                <h3 className="text-xl font-semibold">Ship faster</h3>
              </div>
              <p className="text-gray-600">
                From idea to production in minutes with our streamlined development workflow.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Your Repositories Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Your repositories</h2>
            <Link to="/vault" className="text-blue-600 hover:text-blue-800 font-medium">
              View all
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow bg-white"
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                      <Link to={`/repo/${repo.name}`} className="text-lg font-semibold text-blue-600 hover:text-blue-800">
                        {repo.owner}/{repo.name}
                      </Link>
                    </div>
                    <span className="text-xs text-gray-500">★</span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{repo.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <span className="w-3 h-3 rounded-full bg-yellow-500 mr-1"></span>
                        {repo.language}
                      </span>
                      <span className="flex items-center">
                        <FaStar className="mr-1" /> {repo.stars}
                      </span>
                      <span className="flex items-center">
                        <FaCodeBranch className="mr-1" /> {repo.forks}
                      </span>
                    </div>
                    <span>Updated {repo.updatedAt}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Repositories Section */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Trending repositories</h2>
            <Link to="/vault" className="text-blue-600 hover:text-blue-800 font-medium">
              See more trending
            </Link>
          </div>
          
          <div className="space-y-4">
            {trendingRepos.map((repo, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow bg-white">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-blue-600 font-semibold mr-1">{repo.owner}/</span>
                      <Link to={`/repo/${repo.name}`} className="text-lg font-semibold text-blue-600 hover:text-blue-800">
                        {repo.name}
                      </Link>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{repo.description}</p>
                    <div className="flex items-center text-xs text-gray-500 space-x-4">
                      <span className="flex items-center">
                        <span className="w-3 h-3 rounded-full bg-yellow-500 mr-1"></span>
                        {repo.language}
                      </span>
                      <span className="flex items-center">
                        <FaStar className="mr-1" /> {repo.stars}
                      </span>
                      <span className="text-green-600 font-medium">{repo.trend}</span>
                    </div>
                  </div>
                  <button className="ml-4 px-4 py-1.5 text-sm border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors">
                    Star
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;
