import React from "react";
import { FaStar, FaCodeBranch, FaBook } from "react-icons/fa";

function Vault() {
  const repos = [
    {
      name: "abhaya-language",
      description: "C-based interpreted programming language designed by Abhaya.",
      stars: 120,
      forks: 18,
      language: "C",
    },
    {
      name: "mountain-driftz",
      description: "Minimal streetwear clothing brand website built with React.",
      stars: 90,
      forks: 12,
      language: "TypeScript",
    },
    {
      name: "school-portal",
      description: "Dynamic school management web app for Badimalika Secondary School.",
      stars: 140,
      forks: 22,
      language: "JavaScript",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 px-6 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Vault</h1>
        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-all font-medium">
          + New Vault
        </button>
      </div>

      {/* Repositories Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {repos.map((repo, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-all"
          >
            <h2 className="text-lg font-semibold text-blue-600 mb-2 flex items-center gap-2">
              <FaBook /> {repo.name}
            </h2>
            <p className="text-gray-600 mb-4 text-sm">{repo.description}</p>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <FaStar className="text-yellow-500" /> {repo.stars}
              </span>
              <span className="flex items-center gap-1">
                <FaCodeBranch /> {repo.forks}
              </span>
              <span>{repo.language}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Vault;
