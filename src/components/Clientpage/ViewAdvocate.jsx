import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Star,
  MapPin,
  Phone,
  Mail,
  Briefcase,
  Award,
  Clock,
  Users,
  Scale,
  Gavel,
  BookOpen,
  FileText,
  CheckCircle,
  ExternalLink,
  MessageSquare,
  Calendar,
  UserCheck,
  Shield,
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  ChevronUp,
  Heart,
  HeartOff,
  TrendingUp,
  Languages,
  GraduationCap,
  DollarSign,
  Globe,
  Building,
  Home,
  Eye,
  Download,
  Share2,
  X
} from "lucide-react";
import Colors from "../../stayles/Colors";

// Helper function to get specialization color
const getSpecializationColor = (specialization) => {
  switch (specialization.toLowerCase()) {
    case "criminal law":
      return { bg: "#FEF2F2", text: Colors.red, icon: <Gavel size={16} /> };
    case "civil law":
      return { bg: Colors.lightTealShade, text: Colors.deepTeal, icon: <Scale size={16} /> };
    case "family law":
      return { bg: "#F0F9FF", text: "#0369A1", icon: <Home size={16} /> };
    case "commercial law":
      return { bg: "#FEF3C7", text: "#92400E", icon: <Briefcase size={16} /> };
    case "labor law":
      return { bg: "#F5F5F5", text: Colors.smokyGray, icon: <Users size={16} /> };
    case "property law":
      return { bg: "#ECFDF5", text: "#047857", icon: <Building size={16} /> };
    default:
      return { bg: Colors.backgroundColor, text: Colors.deepBlue, icon: <Scale size={16} /> };
  }
};

// Helper function to calculate experience level
const getExperienceLevel = (years) => {
  if (years >= 20) return { level: "Expert", color: Colors.deepTeal, badge: "🏆" };
  if (years >= 10) return { level: "Senior", color: Colors.skyTeal, badge: "⭐" };
  if (years >= 5) return { level: "Experienced", color: Colors.lightTeal, badge: "✓" };
  return { level: "Junior", color: Colors.gray, badge: "🌱" };
};

// Advocate Card Component
const AdvocateCard = ({ advocate, isFavorite, onToggleFavorite, currentClient }) => {
  const [expanded, setExpanded] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const experienceLevel = getExperienceLevel(advocate.yearsOfExperience);

  return (
    <div className="bg-white rounded-xl border overflow-hidden transition-all duration-300 hover:shadow-lg"
      style={{ borderColor: Colors.lightGray }}>
      
      {/* Card Header */}
      <div className="p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:items-start gap-4">
          {/* Advocate Avatar & Basic Info */}
          <div className="flex items-start gap-4">
            <div className="relative">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden border-2"
                style={{ borderColor: Colors.lightTeal }}>
                {advocate.photo ? (
                  <img 
                    src={advocate.photo} 
                    alt={advocate.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"
                    style={{ backgroundColor: Colors.lightTealShade }}>
                    <span className="text-2xl font-bold" style={{ color: Colors.deepTeal }}>
                      {advocate.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
              
              {/* Verified Badge */}
              {advocate.isVerified && (
                <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: Colors.deepTeal, border: `2px solid ${Colors.white}` }}>
                  <CheckCircle size={14} color={Colors.white} />
                </div>
              )}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-lg md:text-xl" style={{ color: Colors.deepBlue }}>
                      {advocate.prefix} {advocate.name}
                    </h3>
                    {advocate.isVerified && (
                      <span className="text-xs px-2 py-1 rounded-full flex items-center gap-1"
                        style={{ backgroundColor: Colors.lightTealShade, color: Colors.deepTeal }}>
                        <Shield size={10} />
                        Verified
                      </span>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-sm font-medium px-2 py-1 rounded-full"
                      style={{ 
                        backgroundColor: getSpecializationColor(advocate.primarySpecialization).bg,
                        color: getSpecializationColor(advocate.primarySpecialization).text
                      }}>
                      {getSpecializationColor(advocate.primarySpecialization).icon}
                      <span className="ml-1">{advocate.primarySpecialization}</span>
                    </span>
                    
                    <span className="text-xs px-2 py-1 rounded-full flex items-center gap-1"
                      style={{ 
                        backgroundColor: Colors.backgroundColor,
                        color: experienceLevel.color
                      }}>
                      {experienceLevel.badge} {experienceLevel.level} ({advocate.yearsOfExperience} years)
                    </span>
                  </div>
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => onToggleFavorite(advocate.id)}
                  className="p-2 rounded-lg hover:bg-gray-50 transition-colors"
                  style={{ color: isFavorite ? Colors.red : Colors.mediumGray }}
                >
                  {isFavorite ? <HeartOff size={20} /> : <Heart size={20} />}
                </button>
              </div>

              {/* Ratings & Quick Stats */}
              <div className="flex flex-wrap items-center gap-4 mb-3">
                <div className="flex items-center gap-1">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={14}
                        fill={star <= Math.floor(advocate.rating) ? Colors.deepTeal : "none"}
                        color={star <= Math.floor(advocate.rating) ? Colors.deepTeal : Colors.lightGray}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold ml-1" style={{ color: Colors.deepBlue }}>
                    {advocate.rating.toFixed(1)}
                  </span>
                  <span className="text-xs ml-1" style={{ color: Colors.smokyGray }}>
                    ({advocate.totalReviews} reviews)
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <CheckCircle size={14} style={{ color: Colors.deepTeal }} />
                    <span className="text-sm" style={{ color: Colors.deepBlue }}>
                      {advocate.successRate}% success
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase size={14} style={{ color: Colors.deepTeal }} />
                    <span className="text-sm" style={{ color: Colors.deepBlue }}>
                      {advocate.casesHandled} cases
                    </span>
                  </div>
                </div>
              </div>

              {/* Brief Description */}
              <p className="text-sm mb-3" style={{ color: Colors.smokyGray }}>
                {advocate.briefDescription}
              </p>

              {/* Languages */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Languages size={14} style={{ color: Colors.mediumGray }} />
                {advocate.languages.map((lang, index) => (
                  <span key={index} className="text-xs px-2 py-1 rounded border"
                    style={{ 
                      backgroundColor: Colors.backgroundColor,
                      borderColor: Colors.lightGray,
                      color: Colors.smokyGray
                    }}>
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 pt-3 border-t" style={{ borderColor: Colors.lightGray }}>
          <button
            onClick={() => setShowContact(!showContact)}
            className="flex-1 min-w-[120px] py-2 px-3 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors"
            style={{
              backgroundColor: Colors.deepTeal,
              color: Colors.white
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.skyTeal}
            onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.deepTeal}>
            <Phone size={16} />
            {showContact ? "Hide Contact" : "Show Contact"}
          </button>
          
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex-1 min-w-[120px] py-2 px-3 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors"
            style={{
              backgroundColor: Colors.white,
              color: Colors.deepTeal,
              border: `1px solid ${Colors.deepTeal}`
            }}
            onMouseOver={e => {
              e.currentTarget.style.backgroundColor = Colors.lightTealShade;
              e.currentTarget.style.borderColor = Colors.skyTeal;
            }}
            onMouseOut={e => {
              e.currentTarget.style.backgroundColor = Colors.white;
              e.currentTarget.style.borderColor = Colors.deepTeal;
            }}>
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            {expanded ? "Show Less" : "View Details"}
          </button>
          
          <button className="flex-1 min-w-[120px] py-2 px-3 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors"
            style={{
              backgroundColor: Colors.backgroundColor,
              color: Colors.deepBlue,
              border: `1px solid ${Colors.lightGray}`
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.lightGray}
            onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.backgroundColor}>
            <MessageSquare size={16} />
            Send Message
          </button>
        </div>

        {/* Contact Information (Conditional) */}
        {showContact && (
          <div className="mt-3 p-3 rounded-lg border" 
            style={{ 
              backgroundColor: Colors.lightTealShade,
              borderColor: Colors.lightTeal
            }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <Phone size={16} style={{ color: Colors.deepTeal }} />
                <div>
                  <div className="text-xs" style={{ color: Colors.smokyGray }}>Phone</div>
                  <div className="font-medium" style={{ color: Colors.deepBlue }}>{advocate.phone}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} style={{ color: Colors.deepTeal }} />
                <div>
                  <div className="text-xs" style={{ color: Colors.smokyGray }}>Email</div>
                  <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>{advocate.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} style={{ color: Colors.deepTeal }} />
                <div>
                  <div className="text-xs" style={{ color: Colors.smokyGray }}>Office Address</div>
                  <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                    {advocate.officeAddress}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={16} style={{ color: Colors.deepTeal }} />
                <div>
                  <div className="text-xs" style={{ color: Colors.smokyGray }}>Website</div>
                  <div className="font-medium text-sm" style={{ color: Colors.deepBlue }}>
                    <a href={advocate.website} target="_blank" rel="noopener noreferrer"
                      className="hover:underline">
                      {advocate.website.replace('https://', '')}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Expanded Details */}
        {expanded && (
          <div className="mt-4 pt-4 border-t" style={{ borderColor: Colors.lightGray }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                {/* Specializations */}
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                    <Award size={16} />
                    Areas of Expertise
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {advocate.specializations.map((spec, index) => {
                      const specColors = getSpecializationColor(spec);
                      return (
                        <span key={index} className="text-xs px-3 py-1.5 rounded-full flex items-center gap-1"
                          style={{ 
                            backgroundColor: specColors.bg,
                            color: specColors.text,
                            border: `1px solid ${specColors.text}20`
                          }}>
                          {specColors.icon}
                          {spec}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                    <GraduationCap size={16} />
                    Education & Credentials
                  </h4>
                  <div className="space-y-2">
                    {advocate.education.map((edu, index) => (
                      <div key={index} className="text-sm">
                        <div className="font-medium" style={{ color: Colors.deepBlue }}>{edu.degree}</div>
                        <div style={{ color: Colors.smokyGray }}>{edu.institution}, {edu.year}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                {advocate.certifications.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-2" style={{ color: Colors.deepBlue }}>
                      Certifications
                    </h4>
                    <div className="space-y-1">
                      {advocate.certifications.map((cert, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <Award size={14} style={{ color: Colors.deepTeal }} />
                          <span style={{ color: Colors.deepBlue }}>{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {/* Case Statistics */}
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                    <TrendingUp size={16} />
                    Case Statistics
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg text-center border"
                      style={{ borderColor: Colors.lightGray }}>
                      <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                        {advocate.casesHandled}
                      </div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>Total Cases</div>
                    </div>
                    <div className="p-3 rounded-lg text-center border"
                      style={{ borderColor: Colors.lightGray }}>
                      <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                        {advocate.successRate}%
                      </div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>Success Rate</div>
                    </div>
                    <div className="p-3 rounded-lg text-center border"
                      style={{ borderColor: Colors.lightGray }}>
                      <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                        {advocate.yearsOfExperience}
                      </div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>Years Experience</div>
                    </div>
                    <div className="p-3 rounded-lg text-center border"
                      style={{ borderColor: Colors.lightGray }}>
                      <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                        {advocate.activeCases}
                      </div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>Active Cases</div>
                    </div>
                  </div>
                </div>

                {/* Fee Information */}
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                    <DollarSign size={16} />
                    Fee Structure
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm" style={{ color: Colors.smokyGray }}>Consultation Fee:</span>
                      <span className="font-medium" style={{ color: Colors.deepBlue }}>
                        ETB {advocate.fees.consultation}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm" style={{ color: Colors.smokyGray }}>Hourly Rate:</span>
                      <span className="font-medium" style={{ color: Colors.deepBlue }}>
                        ETB {advocate.fees.hourlyRate}/hour
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm" style={{ color: Colors.smokyGray }}>Retainer Fee:</span>
                      <span className="font-medium" style={{ color: Colors.deepBlue }}>
                        ETB {advocate.fees.retainer}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Availability */}
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                    <Clock size={16} />
                    Availability
                  </h4>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle size={14} style={{ color: Colors.deepTeal }} />
                      <span style={{ color: Colors.deepBlue }}>
                        Next available: {advocate.availability.nextAvailable}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar size={14} style={{ color: Colors.deepTeal }} />
                      <span style={{ color: Colors.smokyGray }}>
                        Office hours: {advocate.availability.officeHours}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Cases/Reviews Preview */}
            <div className="mt-6 pt-4 border-t" style={{ borderColor: Colors.lightGray }}>
              <h4 className="font-semibold mb-3 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
                <FileText size={16} />
                Recent Client Reviews
              </h4>
              <div className="space-y-3">
                {advocate.recentReviews.slice(0, 2).map((review, index) => (
                  <div key={index} className="p-3 rounded-lg border" style={{ borderColor: Colors.lightGray }}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={12}
                              fill={star <= review.rating ? Colors.deepTeal : "none"}
                              color={star <= review.rating ? Colors.deepTeal : Colors.lightGray}
                            />
                          ))}
                        </div>
                        <span className="text-xs font-medium" style={{ color: Colors.deepBlue }}>
                          {review.clientName}
                        </span>
                      </div>
                      <span className="text-xs" style={{ color: Colors.smokyGray }}>{review.date}</span>
                    </div>
                    <p className="text-sm" style={{ color: Colors.smokyGray }}>{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Final Action Buttons */}
            <div className="mt-6 pt-4 border-t" style={{ borderColor: Colors.lightGray }}>
              <div className="flex flex-wrap gap-3">
                <button className="flex-1 min-w-[140px] py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                  style={{
                    backgroundColor: Colors.deepTeal,
                    color: Colors.white
                  }}
                  onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.skyTeal}
                  onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.deepTeal}>
                  <UserCheck size={18} />
                  Request Consultation
                </button>
                
                <button className="flex-1 min-w-[140px] py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                  style={{
                    backgroundColor: Colors.white,
                    color: Colors.deepTeal,
                    border: `1px solid ${Colors.deepTeal}`
                  }}
                  onMouseOver={e => {
                    e.currentTarget.style.backgroundColor = Colors.lightTealShade;
                    e.currentTarget.style.borderColor = Colors.skyTeal;
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.backgroundColor = Colors.white;
                    e.currentTarget.style.borderColor = Colors.deepTeal;
                  }}>
                  <Calendar size={18} />
                  Schedule Meeting
                </button>
                
                <button className="flex-1 min-w-[140px] py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                  style={{
                    backgroundColor: Colors.backgroundColor,
                    color: Colors.deepBlue,
                    border: `1px solid ${Colors.lightGray}`
                  }}
                  onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.lightGray}
                  onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.backgroundColor}>
                  <ExternalLink size={18} />
                  View Full Profile
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Main View Advocate Component
const ViewAdvocate = () => {
  const [advocates, setAdvocates] = useState([]);
  const [filteredAdvocates, setFilteredAdvocates] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [specializationFilter, setSpecializationFilter] = useState("all");
  const [experienceFilter, setExperienceFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("recommended");
  const [showFilters, setShowFilters] = useState(false);

  // Mock data - advocates available for clients
  useEffect(() => {
    setTimeout(() => {
      const mockAdvocates = [
        {
          id: 1,
          prefix: "Adv.",
          name: "Mekdes Abebe",
          photo: null,
          isVerified: true,
          primarySpecialization: "Civil Law",
          specializations: ["Civil Law", "Property Law", "Contract Law", "Tort Law"],
          yearsOfExperience: 15,
          rating: 4.8,
          totalReviews: 124,
          successRate: 92,
          casesHandled: 450,
          activeCases: 12,
          briefDescription: "Specialized in civil disputes with 15+ years of courtroom experience. Known for meticulous case preparation and strong negotiation skills.",
          languages: ["Amharic", "English", "Afan Oromo"],
          phone: "+251 92 345 6789",
          email: "mekdes.abebe@justicelegal.et",
          officeAddress: "Justice Chambers, Bole Road, Addis Ababa",
          website: "https://justicelegal.et",
          education: [
            { degree: "LL.B Law", institution: "Addis Ababa University", year: "2005" },
            { degree: "LL.M Civil Law", institution: "Harvard Law School", year: "2008" }
          ],
          certifications: ["Certified Civil Law Specialist", "Mediation Certification"],
          fees: {
            consultation: 2000,
            hourlyRate: 5000,
            retainer: 25000
          },
          availability: {
            nextAvailable: "Tomorrow",
            officeHours: "Mon-Fri, 8:30 AM - 5:30 PM"
          },
          recentReviews: [
            {
              clientName: "Alemayehu K.",
              rating: 5,
              date: "2 weeks ago",
              comment: "Excellent representation in my property dispute. Highly recommended!"
            },
            {
              clientName: "Sara M.",
              rating: 4,
              date: "1 month ago",
              comment: "Professional and knowledgeable. Successfully resolved my contract case."
            }
          ]
        },
        {
          id: 2,
          prefix: "Adv.",
          name: "Solomon Tesfaye",
          photo: null,
          isVerified: true,
          primarySpecialization: "Criminal Law",
          specializations: ["Criminal Law", "Constitutional Law", "Human Rights Law"],
          yearsOfExperience: 22,
          rating: 4.9,
          totalReviews: 89,
          successRate: 88,
          casesHandled: 320,
          activeCases: 8,
          briefDescription: "Renowned criminal defense attorney with expertise in complex criminal cases and appeals.",
          languages: ["Amharic", "English", "Tigrinya"],
          phone: "+251 91 234 5678",
          email: "solomon.t@defensepartners.et",
          officeAddress: "Defense Partners LLP, Kirkos District, Addis Ababa",
          website: "https://defensepartners.et",
          education: [
            { degree: "LL.B Law", institution: "Bahir Dar University", year: "1998" },
            { degree: "LL.M Criminal Law", institution: "University of London", year: "2002" }
          ],
          certifications: ["Criminal Defense Specialist", "Forensic Evidence Training"],
          fees: {
            consultation: 3000,
            hourlyRate: 7000,
            retainer: 35000
          },
          availability: {
            nextAvailable: "Next Week",
            officeHours: "Mon-Sat, 9:00 AM - 6:00 PM"
          },
          recentReviews: [
            {
              clientName: "Anonymous",
              rating: 5,
              date: "3 weeks ago",
              comment: "Saved me from false charges. Brilliant defense strategy!"
            }
          ]
        },
        {
          id: 3,
          prefix: "Adv.",
          name: "Hanna Solomon",
          photo: null,
          isVerified: true,
          primarySpecialization: "Family Law",
          specializations: ["Family Law", "Child Custody", "Divorce", "Inheritance"],
          yearsOfExperience: 12,
          rating: 4.7,
          totalReviews: 156,
          successRate: 90,
          casesHandled: 380,
          activeCases: 15,
          briefDescription: "Compassionate family law expert focusing on amicable resolutions and child welfare.",
          languages: ["Amharic", "English", "French"],
          phone: "+251 93 456 7890",
          email: "hanna@familylawadvisors.et",
          officeAddress: "Family Law Advisors, Kazanchis, Addis Ababa",
          website: "https://familylawadvisors.et",
          education: [
            { degree: "LL.B Law", institution: "Hawassa University", year: "2008" },
            { degree: "LL.M Family Law", institution: "University of Cape Town", year: "2011" }
          ],
          certifications: ["Family Mediation Certified", "Child Advocacy Specialist"],
          fees: {
            consultation: 1500,
            hourlyRate: 4000,
            retainer: 20000
          },
          availability: {
            nextAvailable: "Today",
            officeHours: "Mon-Fri, 8:00 AM - 4:00 PM"
          },
          recentReviews: [
            {
              clientName: "Tigist W.",
              rating: 5,
              date: "1 week ago",
              comment: "Extremely supportive during my divorce proceedings. Truly cares about clients."
            }
          ]
        },
        {
          id: 4,
          prefix: "Adv.",
          name: "Daniel Assefa",
          photo: null,
          isVerified: true,
          primarySpecialization: "Commercial Law",
          specializations: ["Commercial Law", "Corporate Law", "Tax Law", "Intellectual Property"],
          yearsOfExperience: 18,
          rating: 4.6,
          totalReviews: 92,
          successRate: 94,
          casesHandled: 280,
          activeCases: 10,
          briefDescription: "Corporate law specialist with extensive experience in mergers, acquisitions, and business disputes.",
          languages: ["Amharic", "English", "Arabic"],
          phone: "+251 94 567 8901",
          email: "daniel@corporatelegal.et",
          officeAddress: "Corporate Legal Solutions, Bole Medhanialem, Addis Ababa",
          website: "https://corporatelegal.et",
          education: [
            { degree: "LL.B Law", institution: "Addis Ababa University", year: "2002" },
            { degree: "MBA", institution: "University of Oxford", year: "2006" }
          ],
          certifications: ["Corporate Law Specialist", "International Arbitration"],
          fees: {
            consultation: 3500,
            hourlyRate: 8000,
            retainer: 40000
          },
          availability: {
            nextAvailable: "In 3 days",
            officeHours: "Mon-Fri, 9:00 AM - 7:00 PM"
          },
          recentReviews: [
            {
              clientName: "Global IT Solutions",
              rating: 5,
              date: "2 months ago",
              comment: "Expert handling of our merger. Exceptional commercial law knowledge."
            }
          ]
        },
        {
          id: 5,
          prefix: "Adv.",
          name: "Yonas Asrat",
          photo: null,
          isVerified: true,
          primarySpecialization: "Labor Law",
          specializations: ["Labor Law", "Employment Law", "Workers' Compensation"],
          yearsOfExperience: 8,
          rating: 4.5,
          totalReviews: 67,
          successRate: 85,
          casesHandled: 190,
          activeCases: 9,
          briefDescription: "Dedicated to protecting workers' rights and ensuring fair employment practices.",
          languages: ["Amharic", "English", "Afan Oromo"],
          phone: "+251 95 678 9012",
          email: "yonas@workersrights.et",
          officeAddress: "Workers' Rights Center, Mercato, Addis Ababa",
          website: "https://workersrights.et",
          education: [
            { degree: "LL.B Law", institution: "Jimma University", year: "2012" },
            { degree: "LL.M Labor Law", institution: "University of Pretoria", year: "2015" }
          ],
          certifications: ["Labor Relations Specialist", "Workplace Mediation"],
          fees: {
            consultation: 1000,
            hourlyRate: 3000,
            retainer: 15000
          },
          availability: {
            nextAvailable: "Tomorrow",
            officeHours: "Mon-Sat, 8:00 AM - 5:00 PM"
          },
          recentReviews: [
            {
              clientName: "Employee Union",
              rating: 4,
              date: "3 weeks ago",
              comment: "Successfully negotiated better working conditions for our members."
            }
          ]
        },
        {
          id: 6,
          prefix: "Adv.",
          name: "Selamawit Tesfaye",
          photo: null,
          isVerified: false,
          primarySpecialization: "Property Law",
          specializations: ["Property Law", "Real Estate", "Land Use", "Zoning Law"],
          yearsOfExperience: 6,
          rating: 4.4,
          totalReviews: 45,
          successRate: 82,
          casesHandled: 120,
          activeCases: 7,
          briefDescription: "Specializing in property disputes, land registration, and real estate transactions.",
          languages: ["Amharic", "English"],
          phone: "+251 96 789 0123",
          email: "selam@propertylegal.et",
          officeAddress: "Property Legal Associates, Piassa, Addis Ababa",
          website: "https://propertylegal.et",
          education: [
            { degree: "LL.B Law", institution: "Debre Markos University", year: "2014" }
          ],
          certifications: ["Property Law Certification"],
          fees: {
            consultation: 1200,
            hourlyRate: 3500,
            retainer: 18000
          },
          availability: {
            nextAvailable: "Today",
            officeHours: "Mon-Fri, 8:30 AM - 4:30 PM"
          },
          recentReviews: [
            {
              clientName: "Real Estate Developer",
              rating: 5,
              date: "1 month ago",
              comment: "Excellent service in handling our land acquisition process."
            }
          ]
        }
      ];

      setAdvocates(mockAdvocates);
      setFilteredAdvocates(mockAdvocates);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter and sort advocates
  useEffect(() => {
    let filtered = [...advocates];

    // Search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(adv =>
        adv.name.toLowerCase().includes(searchLower) ||
        adv.primarySpecialization.toLowerCase().includes(searchLower) ||
        adv.specializations.some(spec => spec.toLowerCase().includes(searchLower)) ||
        adv.briefDescription.toLowerCase().includes(searchLower)
      );
    }

    // Specialization filter
    if (specializationFilter !== "all") {
      filtered = filtered.filter(adv =>
        adv.primarySpecialization === specializationFilter ||
        adv.specializations.includes(specializationFilter)
      );
    }

    // Experience filter
    if (experienceFilter !== "all") {
      if (experienceFilter === "senior") {
        filtered = filtered.filter(adv => adv.yearsOfExperience >= 10);
      } else if (experienceFilter === "mid") {
        filtered = filtered.filter(adv => adv.yearsOfExperience >= 5 && adv.yearsOfExperience < 10);
      } else if (experienceFilter === "junior") {
        filtered = filtered.filter(adv => adv.yearsOfExperience < 5);
      }
    }

    // Rating filter
    if (ratingFilter !== "all") {
      if (ratingFilter === "4.5+") {
        filtered = filtered.filter(adv => adv.rating >= 4.5);
      } else if (ratingFilter === "4.0+") {
        filtered = filtered.filter(adv => adv.rating >= 4.0);
      } else if (ratingFilter === "3.5+") {
        filtered = filtered.filter(adv => adv.rating >= 3.5);
      }
    }

    // Availability filter
    if (availabilityFilter !== "all") {
      if (availabilityFilter === "available") {
        filtered = filtered.filter(adv => 
          adv.availability.nextAvailable === "Today" || 
          adv.availability.nextAvailable === "Tomorrow"
        );
      }
    }

    // Sort
    if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "experience") {
      filtered.sort((a, b) => b.yearsOfExperience - a.yearsOfExperience);
    } else if (sortBy === "success") {
      filtered.sort((a, b) => b.successRate - a.successRate);
    } else if (sortBy === "price_low") {
      filtered.sort((a, b) => a.fees.consultation - b.fees.consultation);
    } else if (sortBy === "price_high") {
      filtered.sort((a, b) => b.fees.consultation - a.fees.consultation);
    } else if (sortBy === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredAdvocates(filtered);
  }, [searchTerm, specializationFilter, experienceFilter, ratingFilter, availabilityFilter, sortBy, advocates]);

  // Toggle favorite
  const toggleFavorite = (advocateId) => {
    setFavorites(prev =>
      prev.includes(advocateId)
        ? prev.filter(id => id !== advocateId)
        : [...prev, advocateId]
    );
  };

  // Get unique specializations
  const specializations = Array.from(
    new Set(advocates.flatMap(adv => adv.specializations))
  ).sort();

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8"
        style={{ backgroundColor: Colors.backgroundColor }}>
        <div className="text-center max-w-md">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-t-2 mb-4" 
            style={{ borderColor: Colors.deepTeal }}></div>
          <h2 className="text-xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
            Loading Legal Advocates
          </h2>
          <p className="mb-4" style={{ color: Colors.smokyGray }}>
            Fetching the list of qualified advocates for your case...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6" style={{ backgroundColor: Colors.backgroundColor }}>
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-full" style={{ backgroundColor: Colors.lightTealShade }}>
                <Scale size={24} style={{ color: Colors.deepTeal }} />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold" style={{ color: Colors.deepBlue }}>
                  Find Your Legal Advocate
                </h1>
                <p className="text-base mt-1" style={{ color: Colors.smokyGray }}>
                  Browse verified advocates and choose the right legal representation
                </p>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-3">
            <div className="bg-white rounded-xl p-4 border text-center"
              style={{ borderColor: Colors.lightGray }}>
              <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>
                {advocates.length}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.smokyGray }}>
                Advocates
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 border text-center"
              style={{ borderColor: Colors.lightGray }}>
              <div className="text-2xl font-bold mb-1" style={{ color: Colors.skyTeal }}>
                {specializations.length}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: Colors.smokyGray }}>
                Specializations
              </div>
            </div>
          </div>
        </div>

        {/* Guide Note */}
        <div className="flex items-start gap-3 p-4 rounded-lg mb-4"
          style={{ backgroundColor: Colors.lightTealShade, border: `1px solid ${Colors.lightTeal}` }}>
          <BookOpen size={20} style={{ color: Colors.deepTeal, flexShrink: 0 }} />
          <div>
            <p className="font-medium text-sm" style={{ color: Colors.deepTeal }}>
              How to Choose an Advocate
            </p>
            <p className="text-xs mt-1" style={{ color: Colors.smokyGray }}>
              1. Match specialization to your case type • 2. Check experience and success rate • 
              3. Read client reviews • 4. Consider availability and fees • 5. Schedule consultation
            </p>
          </div>
        </div>
      </div>

      {/* Main Search and Controls */}
      <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 mb-6 border" 
        style={{ borderColor: Colors.lightGray }}>
        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2" 
            size={20} style={{ color: Colors.mediumGray }} />
          <input
            type="text"
            placeholder="Search advocates by name, specialization, or keywords..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-opacity-30 text-base"
            style={{
              backgroundColor: Colors.backgroundColor,
              borderColor: Colors.lightGray,
              color: Colors.deepBlue
            }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1"
              style={{ color: Colors.mediumGray }}
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Quick Filters and Sort */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors ${
                showFilters ? '' : 'opacity-70'
              }`}
              style={{
                backgroundColor: showFilters ? Colors.lightTealShade : Colors.backgroundColor,
                color: showFilters ? Colors.deepTeal : Colors.smokyGray,
                border: `1px solid ${showFilters ? Colors.lightTeal : Colors.lightGray}`
              }}
            >
              <Filter size={16} />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>

            <select
              className="px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-opacity-30 text-sm"
              style={{
                backgroundColor: Colors.white,
                borderColor: Colors.lightGray,
                color: Colors.deepBlue
              }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Highest Rated</option>
              <option value="experience">Most Experienced</option>
              <option value="success">Highest Success Rate</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <div className="flex items-center gap-2 text-sm" style={{ color: Colors.smokyGray }}>
            <span>{filteredAdvocates.length} advocate{filteredAdvocates.length !== 1 ? 's' : ''} found</span>
            {favorites.length > 0 && (
              <span className="flex items-center gap-1">
                • <BookmarkCheck size={14} style={{ color: Colors.deepTeal }} /> {favorites.length} favorited
              </span>
            )}
          </div>
        </div>

        {/* Advanced Filters (Conditional) */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t" style={{ borderColor: Colors.lightGray }}>
            <h3 className="font-semibold mb-3" style={{ color: Colors.deepBlue }}>
              Filter Advocates
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Specialization Filter */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                  <div className="flex items-center gap-2">
                    <Scale size={14} />
                    Specialization
                  </div>
                </label>
                <select
                  className="w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-opacity-30 text-sm"
                  style={{
                    backgroundColor: Colors.white,
                    borderColor: Colors.lightGray,
                    color: Colors.deepBlue
                  }}
                  value={specializationFilter}
                  onChange={(e) => setSpecializationFilter(e.target.value)}
                >
                  <option value="all">All Specializations</option>
                  {specializations.map((spec) => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>

              {/* Experience Filter */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                  <div className="flex items-center gap-2">
                    <Award size={14} />
                    Experience Level
                  </div>
                </label>
                <select
                  className="w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-opacity-30 text-sm"
                  style={{
                    backgroundColor: Colors.white,
                    borderColor: Colors.lightGray,
                    color: Colors.deepBlue
                  }}
                  value={experienceFilter}
                  onChange={(e) => setExperienceFilter(e.target.value)}
                >
                  <option value="all">All Experience Levels</option>
                  <option value="senior">Senior (10+ years)</option>
                  <option value="mid">Experienced (5-10 years)</option>
                  <option value="junior">Junior (Under 5 years)</option>
                </select>
              </div>

              {/* Rating Filter */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                  <div className="flex items-center gap-2">
                    <Star size={14} />
                    Minimum Rating
                  </div>
                </label>
                <select
                  className="w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-opacity-30 text-sm"
                  style={{
                    backgroundColor: Colors.white,
                    borderColor: Colors.lightGray,
                    color: Colors.deepBlue
                  }}
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(e.target.value)}
                >
                  <option value="all">Any Rating</option>
                  <option value="4.5+">4.5+ Stars</option>
                  <option value="4.0+">4.0+ Stars</option>
                  <option value="3.5+">3.5+ Stars</option>
                </select>
              </div>

              {/* Availability Filter */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: Colors.deepBlue }}>
                  <div className="flex items-center gap-2">
                    <Clock size={14} />
                    Availability
                  </div>
                </label>
                <select
                  className="w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-opacity-30 text-sm"
                  style={{
                    backgroundColor: Colors.white,
                    borderColor: Colors.lightGray,
                    color: Colors.deepBlue
                  }}
                  value={availabilityFilter}
                  onChange={(e) => setAvailabilityFilter(e.target.value)}
                >
                  <option value="all">Any Availability</option>
                  <option value="available">Available This Week</option>
                </select>
              </div>
            </div>

            {/* Quick Filter Chips */}
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t" style={{ borderColor: Colors.lightGray }}>
              <button
                onClick={() => {
                  setSpecializationFilter("Civil Law");
                  setExperienceFilter("senior");
                  setRatingFilter("4.5+");
                }}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
                style={{
                  backgroundColor: specializationFilter === "Civil Law" ? 
                    Colors.lightTealShade : Colors.backgroundColor,
                  color: specializationFilter === "Civil Law" ? 
                    Colors.deepTeal : Colors.smokyGray,
                  border: `1px solid ${specializationFilter === "Civil Law" ? 
                    Colors.lightTeal : Colors.lightGray}`
                }}
              >
                ⚖️ Top Civil Lawyers
              </button>

              <button
                onClick={() => {
                  setSpecializationFilter("Criminal Law");
                  setExperienceFilter("senior");
                }}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
                style={{
                  backgroundColor: specializationFilter === "Criminal Law" ? 
                    "#FEF2F2" : Colors.backgroundColor,
                  color: specializationFilter === "Criminal Law" ? 
                    Colors.red : Colors.smokyGray,
                  border: `1px solid ${specializationFilter === "Criminal Law" ? 
                    "#FCA5A5" : Colors.lightGray}`
                }}
              >
                ⚖️ Criminal Defense
              </button>

              <button
                onClick={() => {
                  setSpecializationFilter("Family Law");
                  setRatingFilter("4.5+");
                }}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
                style={{
                  backgroundColor: specializationFilter === "Family Law" ? 
                    "#F0F9FF" : Colors.backgroundColor,
                  color: specializationFilter === "Family Law" ? 
                    "#0369A1" : Colors.smokyGray,
                  border: `1px solid ${specializationFilter === "Family Law" ? 
                    "#7DD3FC" : Colors.lightGray}`
                }}
              >
                👨‍👩‍👧‍👦 Family Law Experts
              </button>

              <button
                onClick={() => {
                  setExperienceFilter("junior");
                  setRatingFilter("4.0+");
                }}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
                style={{
                  backgroundColor: experienceFilter === "junior" ? 
                    Colors.backgroundColor : Colors.backgroundColor,
                  color: experienceFilter === "junior" ? 
                    Colors.deepBlue : Colors.smokyGray,
                  border: `1px solid ${Colors.lightGray}`
                }}
              >
                💰 Budget-Friendly
              </button>

              <button
                onClick={() => {
                  setSpecializationFilter("all");
                  setExperienceFilter("all");
                  setRatingFilter("all");
                  setAvailabilityFilter("all");
                }}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
                style={{
                  backgroundColor: Colors.backgroundColor,
                  color: Colors.deepBlue,
                  border: `1px solid ${Colors.lightGray}`
                }}
              >
                Clear All Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Favorites Section */}
      {favorites.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-3 flex items-center gap-2" style={{ color: Colors.deepBlue }}>
            <BookmarkCheck size={20} style={{ color: Colors.deepTeal }} />
            Your Favorited Advocates ({favorites.length})
          </h2>
          <div className="space-y-4">
            {filteredAdvocates
              .filter(adv => favorites.includes(adv.id))
              .map(advocate => (
                <AdvocateCard
                  key={advocate.id}
                  advocate={advocate}
                  isFavorite={true}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
          </div>
        </div>
      )}

      {/* All Advocates */}
      <div>
        <h2 className="text-xl font-bold mb-3" style={{ color: Colors.deepBlue }}>
          {favorites.length > 0 ? "All Available Advocates" : "Available Advocates"}
        </h2>
        
        {filteredAdvocates.length > 0 ? (
          <div className="space-y-6">
            {filteredAdvocates
              .filter(adv => !favorites.includes(adv.id) || favorites.length === 0)
              .map(advocate => (
                <AdvocateCard
                  key={advocate.id}
                  advocate={advocate}
                  isFavorite={favorites.includes(advocate.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border p-8 md:p-12 text-center"
            style={{ borderColor: Colors.lightGray }}>
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
                style={{ backgroundColor: Colors.backgroundColor }}>
                <Scale size={32} style={{ color: Colors.lightGray }} />
              </div>
              
              <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ color: Colors.deepBlue }}>
                No Advocates Found
              </h3>
              
              <p className="mb-6" style={{ color: Colors.smokyGray }}>
                {searchTerm || specializationFilter !== "all" || experienceFilter !== "all" || 
                 ratingFilter !== "all" || availabilityFilter !== "all"
                  ? "No advocates match your current filters. Try adjusting your search criteria."
                  : "No advocates are currently available. Please check back later."}
              </p>
              
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSpecializationFilter("all");
                  setExperienceFilter("all");
                  setRatingFilter("all");
                  setAvailabilityFilter("all");
                }}
                className="px-6 py-3 rounded-lg font-medium transition-colors"
                style={{
                  backgroundColor: Colors.deepTeal,
                  color: Colors.white
                }}
                onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.skyTeal}
                onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.deepTeal}
              >
                Reset All Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Help Section */}
      <div className="mt-8 p-4 rounded-xl border"
        style={{ 
          backgroundColor: Colors.lightTealShade,
          borderColor: Colors.lightTeal
        }}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <HelpCircle size={20} style={{ color: Colors.deepTeal, flexShrink: 0, marginTop: 2 }} />
            <div>
              <h4 className="font-semibold mb-1" style={{ color: Colors.deepTeal }}>
                Need Help Choosing?
              </h4>
              <p className="text-sm" style={{ color: Colors.smokyGray }}>
                Contact our Legal Assistance Desk for personalized recommendations based on your specific case.
                Call +251 11 123 4567 or email legal-help@court.et
              </p>
            </div>
          </div>
          
          <button className="px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors"
            style={{
              backgroundColor: Colors.deepTeal,
              color: Colors.white
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = Colors.skyTeal}
            onMouseOut={e => e.currentTarget.style.backgroundColor = Colors.deepTeal}>
            <div className="flex items-center gap-2">
              <MessageSquare size={16} />
              Get Personalized Help
            </div>
          </button>
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-6 pt-6 border-t text-center"
        style={{ borderColor: Colors.lightGray }}>
        <p className="text-xs" style={{ color: Colors.smokyGray }}>
          <span className="flex items-center justify-center gap-2">
            <Shield size={12} />
            All advocates are registered with the Ethiopian Bar Association. 
            Verification status is confirmed annually.
          </span>
        </p>
      </div>
    </div>
  );
};

// Add HelpCircle icon component
const HelpCircle = ({ size, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
  >
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
    <line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

export default ViewAdvocate;