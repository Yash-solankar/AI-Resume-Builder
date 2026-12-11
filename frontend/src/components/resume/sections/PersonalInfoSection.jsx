'use client';
import { Mail, Phone, MapPin, Linkedin, Github, Link } from 'lucide-react';
import { 
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaLink, 
  FaCalendarAlt, FaFlag, FaIdCard, FaVenusMars, FaCar // Added common detail icons
} from 'react-icons/fa';
// --- Icon Map ---
// This map helps render icons. We can make this much bigger.
// The `iconStyle` setting will determine which set to use.
const iconMap = {
  email: FaEnvelope,
  phone: FaPhone,
  address: FaMapMarkerAlt,
  linkedin: FaLinkedin,
  github: FaGithub,
  calendar: FaCalendarAlt,
  flag: FaFlag,
  id: FaIdCard,
  gender: FaVenusMars,
  car: FaCar,
  default: FaLink, // Default for other links/details
};

const getIcon = (label) => {
  const lowerLabel = label.toLowerCase().trim();

  // Priority Matches (Links first)
  if (lowerLabel.includes('email')) return iconMap.email;
  if (lowerLabel.includes('phone') || lowerLabel.includes('mobile')) return iconMap.phone;
  if (lowerLabel.includes('address') || lowerLabel.includes('location')) return iconMap.address;
  if (lowerLabel.includes('linkedin')) return iconMap.linkedin;
  if (lowerLabel.includes('github')) return iconMap.github;

  // Common Detail Keywords
  if (lowerLabel.includes('birth') || lowerLabel.includes('dob')) return iconMap.calendar;
  if (lowerLabel.includes('national') || lowerLabel.includes('citizen')) return iconMap.flag;
  if (lowerLabel.includes('passport') || lowerLabel.includes(' id') || lowerLabel === 'id') return iconMap.id; // Added space for " id"
  if (lowerLabel.includes('gender') || lowerLabel.includes('pronoun')) return iconMap.gender;
  if (lowerLabel.includes('driving') || lowerLabel.includes('license') || lowerLabel.includes('driver')) return iconMap.car;

  // If it looks like a URL (for custom links like Website, Portfolio)
  // or if label is generic like 'website', 'portfolio' etc. use the default link
  if (lowerLabel.includes('http') || lowerLabel.includes('www.') || lowerLabel.includes('.') || 
      ['website', 'portfolio', 'link'].includes(lowerLabel)) {
    return iconMap.default;
  }

  // Fallback: No icon for other custom details unless matched above
  return null; 
};


// --- Contact Info Renderer ---
// This sub-component handles the complex layout for contact info
const ContactInfo = ({ content, settings, globalSettings }) => {
  const { email, phoneNumber, address, links = [], details = [] } = content;
  
  // Combine all contact items into one list
    const items = [];
    // Pass label directly to getIcon
    if (email) items.push({ id: 'email', label: 'Email', value: email, icon: getIcon('Email') });
    if (phoneNumber) items.push({ id: 'phone', label: 'Phone', value: phoneNumber, icon: getIcon('Phone') });
    if (address) items.push({ id: 'address', label: 'Location', value: address, icon: getIcon('Location') });

    links.forEach(link => {
        items.push({ id: link.id, label: link.label, value: link.url, isLink: true, icon: getIcon(link.label) });
    });

    details.forEach(detail => {
        items.push({ id: detail.id, label: detail.label, value: detail.value, isLink: false, icon: getIcon(detail.label) }); 
  });
  // --- Render Logic based on Arrangement Setting ---

  // 1. 'inline' (your "same line" setting)
  if (settings.arrangement === 'inline') {
    return (
      <div className={`flex flex-wrap gap-x-4 gap-y-1 text-slate-600 mt-2 ${
        settings.align === 'center' ? 'justify-center' : settings.align === 'right' ? 'justify-end' : 'justify-start'
      }`}
      style={{ fontSize: globalSettings.fontSize }} // --- FIX: Apply font size ---
      >
        {items.map((item, index) => (
          <ContactItem
            key={item.id}
            item={item}
            settings={settings}
            isLast={index === items.length - 1}
          />
        ))}
      </div>
    );
  }

  // 2. 'columns' (your "equally spaced" setting)
  if (settings.arrangement === 'columns') {
    return (
      <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-slate-600 mt-3"
        style={{ fontSize: globalSettings.fontSize }} // --- FIX: Apply font size ---
      >
        {items.map(item => (
          <ContactItem key={item.id} item={item} settings={settings} />
        ))}
      </div>
    );
  }
  
  return null; // Fallback
};

// --- Single Contact Item Renderer ---
const ContactItem = ({ item, settings, isLast = false }) => {
  const { arrangement, separator, columnIcon } = settings; 
  const showIcon = (arrangement === 'inline' && separator === 'icon') || (arrangement === 'columns' && columnIcon); 

  // Get the Icon component from the item
  const IconComponent = item.icon; 

  const content = (
    <span className="flex items-center gap-1.5">
      {/* Render the IconComponent if it exists */}
      {showIcon && IconComponent && <IconComponent className="text-slate-500" size={12} />} 
      <span>{item.isLink ? item.label : (showIcon && IconComponent ? item.value : `${item.label}: ${item.value}`)}</span>
    </span>
  );

  return (
    <div className="flex items-center">
      {item.isLink ? (
        <a href={item.value || '#'} target="_blank" rel="noopener noreferrer" className="hover:underline">
          {content}
        </a>
      ) : (
        content
      )}
      
      {/* Separator logic for 'inline' mode */}
      {arrangement === 'inline' && !isLast && separator !== 'icon' && (
        <span className="ml-4 text-slate-400">
          {separator === 'bar' && '|'}
          {separator === 'dot' && '•'}
        </span>
      )}
    </div>
  );
};


// --- Main Personal Info Component ---
export default function PersonalInfoSection({ content, settings, globalSettings }) {
  const { fullName, title, photo } = content;
  const { align, showPhoto, showSectionTitle, sectionTitle } = settings;

  // Determine layout classes
  let headerClasses = "pb-4 mb-6 border-b-2 border-slate-300";
  let containerClasses = "flex gap-6"; // Base container
  let photoContainerClasses = "flex-shrink-0";
  let textContainerClasses = "flex-1"; // Text takes remaining space
  
  if (align === 'center') {
    containerClasses += " flex-col items-center"; // Stack vertically, center items
    textContainerClasses += " text-center"; // Center text
    photoContainerClasses += " mb-4"; // Add margin below photo
  } else if (align === 'right') {
    containerClasses += " flex-row-reverse"; // Photo on left, text on right
    textContainerClasses += " text-right"; // Align text right
  } else {
    // Default: align === 'left'
    containerClasses += " flex-row"; // Photo on right, text on left
    textContainerClasses += " text-left"; // Align text left
  }

  // Define photo size (can be made a setting later)
  const photoSize = "w-24 h-24"; // e.g., 96px

  return (
    <>
      {showSectionTitle && (
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b-2 border-slate-300">
          {sectionTitle || 'Personal Info'}
        </h2>
      )}

      <header className={headerClasses}>
        <div className={containerClasses}>
          {/* Photo (Conditionally Rendered) */}
          {showPhoto && (
            <div className={photoContainerClasses}>
              {photo ? (
                <img 
                  src={photo} 
                  alt={fullName} 
                  className={`${photoSize} rounded-full object-cover`} 
                />
              ) : (
                <div className={`${photoSize} rounded-full bg-slate-200 flex items-center justify-center text-slate-500 text-xs`}>
                  Photo
                </div>
              )}
            </div>
          )}

          {/* Text Content */}
          <div className={textContainerClasses}>
            <h1 className="text-3xl font-bold text-slate-900">
              {fullName || "Your Name"}
            </h1>
            <p className="text-sm font-semibold text-slate-700 mt-1">
              {title || "Your Professional Title"}
            </p>
            {/* ContactInfo component handles its own internal alignment */}
            <ContactInfo content={content} settings={settings} globalSettings={globalSettings} /> 
          </div>
        </div>
      </header>
    </>
  );
}
