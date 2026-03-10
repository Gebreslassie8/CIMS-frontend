// ResourcesPage.jsx
import React, { useState } from "react";
import { FaFilePdf, FaDownload, FaExternalLinkAlt, FaBalanceScale, FaGavel, FaBook, FaPhone, FaEnvelope, FaFileAlt, FaCalendarAlt, FaSearch } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa"; // Alternative lawyer icon
import Navbar from "./Navbar";
import Footer from "./Footer";

const resources = [
  { 
    title: "Civil Case Filing Form", 
    url: "/docs/civil-case-form.pdf",
    type: "form",
    description: "Official form for initiating civil proceedings in federal court",
    size: "2.4 MB",
    updated: "2025-01-15"
  },
  { 
    title: "Criminal Procedure Manual", 
    url: "/docs/criminal-manual.pdf",
    type: "manual",
    description: "Complete guide to federal criminal court procedures",
    size: "5.1 MB",
    updated: "2024-11-03"
  },
  { 
    title: "Court Rules & Ethics", 
    url: "/docs/court-rules.pdf",
    type: "rules",
    description: "Current federal court rules and judicial conduct standards",
    size: "3.7 MB",
    updated: "2025-03-22"
  },
];

const externalLinks = [
  {
    title: "Federal Rules of Civil Procedure",
    url: "https://www.uscourts.gov/rules-policies/current-rules-practice-procedure",
    icon: <FaBalanceScale className="text-blue-600 text-2xl" />,
    category: "Rules"
  },
  {
    title: "Judicial Conference Publications",
    url: "https://www.uscourts.gov/judiciary-about/publications",
    icon: <FaBook className="text-green-600 text-2xl" />,
    category: "Publications"
  },
  {
    title: "Attorney Admission Standards",
    url: "https://www.uscourts.gov/attorneys/attorney-admission-standards",
    icon: <FaUserTie className="text-purple-600 text-2xl" />,
    category: "Bar"
  },
  {
    title: "Federal Sentencing Guidelines",
    url: "https://www.ussc.gov/guidelines",
    icon: <FaGavel className="text-red-600 text-2xl" />,
    category: "Sentencing"
  }
];

const ResourcesPage = () => {
  const [flippedCards, setFlippedCards] = useState(Array(resources.length).fill(false));

  const toggleCardFlip = (index) => {
    const newFlippedCards = [...flippedCards];
    newFlippedCards[index] = !newFlippedCards[index];
    setFlippedCards(newFlippedCards);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-10 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">Court Resources</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Access official forms, manuals, and external legal resources for federal court proceedings
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Left Column - Forms Section */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200 flex items-center">
              <FaFilePdf className="text-red-500 mr-2" />
              Court Documents & Forms
            </h2>
            
            <div className="space-y-5">
              {resources.map((res, idx) => (
                <div key={idx} className="relative h-48 [perspective:1000px] cursor-pointer transition-all duration-300 hover:scale-[1.02]"
                  onClick={() => toggleCardFlip(idx)}>
                  <div className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${
                    flippedCards[idx] ? '[transform:rotateY(180deg)]' : ''
                  }`}>
                    {/* Front of Card */}
                    <div className="absolute w-full h-full bg-white rounded-xl shadow-md p-6 [backface-visibility:hidden] flex flex-col border-l-4 border-red-500">
                      <div className="flex items-start mb-4">
                        <FaFilePdf className="text-red-500 text-2xl mr-3 mt-1" />
                        <div>
                          <h3 className="text-xl font-semibold text-gray-800">{res.title}</h3>
                          <p className="text-sm text-gray-500">
                            {res.type === "form" ? "Official Court Form" : "Court Publication"}
                          </p>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-auto line-clamp-2">{res.description}</p>
                      <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
                        <span>{res.size}</span>
                        <span>Updated: {res.updated}</span>
                      </div>
                      <div className="absolute bottom-4 right-4 text-xs text-blue-600">
                        Click for download options
                      </div>
                    </div>
                    
                    {/* Back of Card */}
                    <div className="absolute w-full h-full bg-gray-50 rounded-xl shadow-md p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col border-l-4 border-blue-500">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">{res.title}</h3>
                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-2"><span className="font-medium">Type:</span> {res.type.charAt(0).toUpperCase() + res.type.slice(1)}</p>
                        <p className="text-sm text-gray-600"><span className="font-medium">Last Updated:</span> {res.updated}</p>
                      </div>
                      <a 
                        href={res.url} 
                        className="mt-auto w-full px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                        download
                      >
                        <FaDownload className="mr-2" />
                        Download PDF ({res.size})
                      </a>
                      <div className="absolute bottom-4 right-4 text-xs text-blue-600">
                        Click to return
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - External Resources */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200 flex items-center">
              <FaExternalLinkAlt className="text-blue-500 mr-2" />
              External Legal Resources
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {externalLinks.map((link, idx) => (
                <a 
                  key={idx}
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-all duration-300 border-l-4 border-transparent hover:border-blue-500"
                >
                  <div className="flex items-start mb-3">
                    <div className="mr-3">
                      {link.icon}
                    </div>
                    <h3 className="text-lg font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                      {link.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">{link.category} Resource</p>
                  <div className="flex items-center text-sm text-blue-600">
                    <span>Visit Resource</span>
                    <FaExternalLinkAlt className="ml-2 text-xs" />
                  </div>
                </a>
              ))}
            </div>

            {/* Help Section */}
            <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Need Help Finding Resources?</h3>
              <p className="text-gray-600 mb-4">
                Contact the court's reference desk for assistance locating specific legal materials or forms.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a 
                  href="tel:+1234567890" 
                  className="px-4 py-2 bg-white rounded-lg flex items-center justify-center border border-gray-200 hover:bg-blue-50 transition-colors"
                >
                  <FaPhone className="text-blue-600 mr-2" />
                  (123) 456-7890
                </a>
                <a 
                  href="mailto:reference@court.example.gov" 
                  className="px-4 py-2 bg-white rounded-lg flex items-center justify-center border border-gray-200 hover:bg-blue-50 transition-colors"
                >
                  <FaEnvelope className="text-blue-600 mr-2" />
                  Email Reference Desk
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Self-Help Section */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Self-Help Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
              <h3 className="font-medium text-gray-800 mb-2 flex items-center">
                <FaFileAlt className="text-blue-500 mr-2" />
                Filing Without an Attorney
              </h3>
              <p className="text-sm text-gray-600 mb-3">Guides for pro se litigants navigating federal court procedures.</p>
              <a href="#" className="text-sm text-blue-600 hover:underline flex items-center">
                View guides <FaExternalLinkAlt className="ml-1 text-xs" />
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
              <h3 className="font-medium text-gray-800 mb-2 flex items-center">
                <FaCalendarAlt className="text-green-500 mr-2" />
                Court Calendar & Deadlines
              </h3>
              <p className="text-sm text-gray-600 mb-3">Important dates, holidays, and filing deadline calculators.</p>
              <a href="#" className="text-sm text-blue-600 hover:underline flex items-center">
                View calendar <FaExternalLinkAlt className="ml-1 text-xs" />
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
              <h3 className="font-medium text-gray-800 mb-2 flex items-center">
                <FaSearch className="text-purple-500 mr-2" />
                Legal Research Tools
              </h3>
              <p className="text-sm text-gray-600 mb-3">Access to federal case law, statutes, and regulations.</p>
              <a href="#" className="text-sm text-blue-600 hover:underline flex items-center">
                Research tools <FaExternalLinkAlt className="ml-1 text-xs" />
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ResourcesPage;