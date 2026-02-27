// src/portal/Portal.jsx
import React, { useState } from 'react';
import './portal.css';


const Portal = () => {
  const [selectedPortal, setSelectedPortal] = useState(null);
  const [showCompanySignup, setShowCompanySignup] = useState(false);
  const [showSeekerSignup, setShowSeekerSignup] = useState(false);
  const [showCompanyDashboard, setShowCompanyDashboard] = useState(false);
  const [showSeekerDashboard, setShowSeekerDashboard] = useState(false);
  const [companyData, setCompanyData] = useState({});
  const [seekerData, setSeekerData] = useState({});

  // Company Portal Handlers
  const handleCompanySelect = () => {
    setSelectedPortal('company');
    setShowCompanySignup(true);
  };
  

// In your state/handlers:
const [showLogin, setShowLogin] = useState(false);

const handleLoginSubmit = ({ email, password, portalType, rememberMe }) => {
  // your auth logic here
};

// In your JSX:
{showLogin && (
  <LoginForm
    onSubmit={handleLoginSubmit}
    onBack={handleBackToPortals}
    onForgotPassword={() => console.log('forgot password')}
  />
)}

  const handleCompanySignupSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const companyInfo = {
      companyName: formData.get('companyName'),
      email: formData.get('email'),
      industry: formData.get('industry'),
      companySize: formData.get('companySize'),
      location: formData.get('location'),
      website: formData.get('website'),
      phone: formData.get('phone'),
    };
    
    setCompanyData(companyInfo);
    setShowCompanySignup(false);
    setShowCompanyDashboard(true);
  };

  // Seeker Portal Handlers
  const handleSeekerSelect = () => {
    setSelectedPortal('seeker');
    setShowSeekerSignup(true);
  };

  const handleSeekerSignupSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const seekerType = formData.get('seekerType');
    
    const seekerInfo = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      email: formData.get('email'),
      seekerType: seekerType,
      location: formData.get('location'),
      phone: formData.get('phone'),
      // Common fields
      skills: formData.get('skills'),
      experience: formData.get('experience'),
      education: formData.get('education'),
      // Job seeker specific
      currentJobTitle: seekerType === 'job' ? formData.get('currentJobTitle') : null,
      yearsOfExperience: seekerType === 'job' ? formData.get('yearsOfExperience') : null,
      expectedSalary: seekerType === 'job' ? formData.get('expectedSalary') : null,
      // Intern specific
      degree: seekerType === 'intern' ? formData.get('degree') : null,
      fieldOfStudy: seekerType === 'intern' ? formData.get('fieldOfStudy') : null,
      graduationYear: seekerType === 'intern' ? formData.get('graduationYear') : null,
      internshipDuration: seekerType === 'intern' ? formData.get('internshipDuration') : null,
    };
    
    setSeekerData(seekerInfo);
    setShowSeekerSignup(false);
    setShowSeekerDashboard(true);
  };

  const handleBackToPortals = () => {
    setSelectedPortal(null);
    setShowCompanySignup(false);
    setShowSeekerSignup(false);
    setShowCompanyDashboard(false);
    setShowSeekerDashboard(false);
  };

  // Company Dashboard Component
  const CompanyDashboard = () => (
    <div className="dashboard company-dashboard">
      <div className="dashboard-header">
        <button className="back-button" onClick={handleBackToPortals}>
          ← Back to Portals
        </button>
        <h1>🏢 Company Portal</h1>
        <p>Welcome, {companyData.companyName}!</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <span className="stat-icon">📋</span>
          <h3>Active Jobs</h3>
          <p className="stat-number">0</p>
          <button className="stat-action">Post New Job</button>
        </div>
        <div className="stat-card">
          <span className="stat-icon">👥</span>
          <h3>Total Applicants</h3>
          <p className="stat-number">0</p>
          <button className="stat-action">View All</button>
        </div>
        <div className="stat-card">
          <span className="stat-icon">⏳</span>
          <h3>Pending Reviews</h3>
          <p className="stat-number">0</p>
          <button className="stat-action">Review Now</button>
        </div>
        <div className="stat-card">
          <span className="stat-icon">✅</span>
          <h3>Interviews Scheduled</h3>
          <p className="stat-number">0</p>
          <button className="stat-action">Schedule</button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="company-profile-section">
          <h2>Company Profile</h2>
          <div className="profile-info">
            <div className="info-row">
              <span className="info-label">Company Name:</span>
              <span className="info-value">{companyData.companyName}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Industry:</span>
              <span className="info-value">{companyData.industry}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Company Size:</span>
              <span className="info-value">{companyData.companySize}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Location:</span>
              <span className="info-value">{companyData.location}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Website:</span>
              <span className="info-value">
                <a href={companyData.website} target="_blank" rel="noopener noreferrer">
                  {companyData.website}
                </a>
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Email:</span>
              <span className="info-value">{companyData.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Phone:</span>
              <span className="info-value">{companyData.phone}</span>
            </div>
          </div>
          <button className="edit-profile-btn">✏️ Edit Profile</button>
        </div>

        <div className="recent-applications">
          <h2>Recent Applications</h2>
          <div className="empty-state">
            <p>No applications yet</p>
            <p className="empty-subtext">Post your first job to start receiving applications</p>
            <button className="post-job-btn">+ Post a Job</button>
          </div>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <button className="quick-action-btn">
              <span className="action-icon">📝</span>
              Post Internship
            </button>
            <button className="quick-action-btn">
              <span className="action-icon">💼</span>
              Post Full-time Job
            </button>
            <button className="quick-action-btn">
              <span className="action-icon">🔍</span>
              Search Candidates
            </button>
            <button className="quick-action-btn">
              <span className="action-icon">📊</span>
              View Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Seeker Dashboard Component
  const SeekerDashboard = () => (
    <div className="dashboard seeker-dashboard">
      <div className="dashboard-header">
        <button className="back-button" onClick={handleBackToPortals}>
          ← Back to Portals
        </button>
        <h1>
          {seekerData.seekerType === 'intern' ? '🎓 Intern Portal' : '💼 Job Seeker Portal'}
        </h1>
        <p>Welcome back, {seekerData.firstName} {seekerData.lastName}!</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <span className="stat-icon"></span>
          <h3>Applications</h3>
          <p className="stat-number">0</p>
          <button className="stat-action">Track Status</button>
        </div>
        <div className="stat-card">
          <span className="stat-icon"></span>
          <h3>Saved Jobs</h3>
          <p className="stat-number">0</p>
          <button className="stat-action">View Saved</button>
        </div>
        <div className="stat-card">
          <span className="stat-icon"></span>
          <h3>Profile Views</h3>
          <p className="stat-number">0</p>
          <button className="stat-action">Boost Profile</button>
        </div>
        <div className="stat-card">
          <span className="stat-icon"></span>
          <h3>Interviews</h3>
          <p className="stat-number">0</p>
          <button className="stat-action">Schedule</button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="seeker-profile-section">
          <h2>Professional Profile</h2>
          <div className="profile-header">
            <div className="profile-avatar">
              {seekerData.seekerType === 'intern' ? '🎓' : '💼'}
            </div>
            <div className="profile-title">
              <h3>{seekerData.firstName} {seekerData.lastName}</h3>
              <p className="seeker-type">
                {seekerData.seekerType === 'intern' ? 'Intern Candidate' : 'Job Seeker'}
              </p>
            </div>
          </div>

          <div className="profile-info">
            <div className="info-section">
              <h4>Contact Information</h4>
              <div className="info-row">
                <span className="info-label">📧 Email:</span>
                <span className="info-value">{seekerData.email}</span>
              </div>
              <div className="info-row">
                <span className="info-label">📱 Phone:</span>
                <span className="info-value">{seekerData.phone}</span>
              </div>
              <div className="info-row">
                <span className="info-label"> Location:</span>
                <span className="info-value">{seekerData.location}</span>
              </div>
            </div>

            <div className="info-section">
              <h4>Professional Summary</h4>
              <div className="info-row">
                <span className="info-label"> Skills:</span>
                <span className="info-value skills-tags">
                  {seekerData.skills?.split(',').map((skill, index) => (
                    <span key={index} className="skill-tag">{skill.trim()}</span>
                  ))}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label"> Education:</span>
                <span className="info-value">{seekerData.education}</span>
              </div>
              <div className="info-row">
                <span className="info-label"> Experience:</span>
                <span className="info-value">{seekerData.experience}</span>
              </div>
            </div>

            {seekerData.seekerType === 'job' && (
              <div className="info-section">
                <h4>Job Preferences</h4>
                <div className="info-row">
                  <span className="info-label"> Current/Past Title:</span>
                  <span className="info-value">{seekerData.currentJobTitle}</span>
                </div>
                <div className="info-row">
                  <span className="info-label"> Years Experience:</span>
                  <span className="info-value">{seekerData.yearsOfExperience}</span>
                </div>
                <div className="info-row">
                  <span className="info-label"> Expected Salary:</span>
                  <span className="info-value">{seekerData.expectedSalary}</span>
                </div>
              </div>
            )}

            {seekerData.seekerType === 'intern' && (
              <div className="info-section">
                <h4>Internship Preferences</h4>
                <div className="info-row">
                  <span className="info-label">🎓 Degree:</span>
                  <span className="info-value">{seekerData.degree}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Field of Study:</span>
                  <span className="info-value">{seekerData.fieldOfStudy}</span>
                </div>
                <div className="info-row">
                  <span className="info-label"> Graduation Year:</span>
                  <span className="info-value">{seekerData.graduationYear}</span>
                </div>
                <div className="info-row">
                  <span className="info-label"> Internship Duration:</span>
                  <span className="info-value">{seekerData.internshipDuration}</span>
                </div>
              </div>
            )}
          </div>
          
          <button className="edit-profile-btn">Edit Profile</button>
        </div>

        <div className="job-recommendations">
          <h2>Recommended Opportunities</h2>
          <div className="empty-state">
            <p>No recommendations yet</p>
            <p className="empty-subtext">Complete your profile to get personalized job recommendations</p>
            <button className="browse-jobs-btn"> Browse Opportunities</button>
          </div>
        </div>

        <div className="application-tips">
          <h2>Application Tips</h2>
          <div className="tips-grid">
            <div className="tip-card">
              <span className="tip-icon"></span>
              <h4>Complete Your Profile</h4>
              <p>Add more details to increase visibility</p>
            </div>
            <div className="tip-card">
              <span className="tip-icon"></span>
              <h4>Upload Resume</h4>
              <p>Make your application stand out</p>
            </div>
            <div className="tip-card">
              <span className="tip-icon"></span>
              <h4>Set Preferences</h4>
              <p>Get matched with the right opportunities</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Company Signup Form
  const CompanySignupForm = () => (
    <div className="signup-container">
      <div className="signup-header">
        <button className="back-button" onClick={handleBackToPortals}>
          ← Back
        </button>
        <h2> Register Your Company</h2>
        <p>Start hiring the best talent today</p>
      </div>

      <form className="signup-form" onSubmit={handleCompanySignupSubmit}>
        <div className="form-section">
          <h3>Company Information</h3>
          
          <div className="form-group">
            <label>Company Name *</label>
            <input 
              type="text" 
              name="companyName" 
              placeholder="e.g., Tech Corp Inc."
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group half-width">
              <label>Industry *</label>
              <select name="industry" required>
                <option value="">Select Industry</option>
                <option value="technology">Technology</option>
                <option value="healthcare">Healthcare</option>
                <option value="finance">Finance</option>
                <option value="education">Education</option>
                <option value="retail">Retail</option>
                <option value="manufacturing">Manufacturing</option>
                <option value="consulting">Consulting</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group half-width">
              <label>Company Size *</label>
              <select name="companySize" required>
                <option value="">Select Size</option>
                <option value="1-10">1-10 employees</option>
                <option value="11-50">11-50 employees</option>
                <option value="51-200">51-200 employees</option>
                <option value="201-500">201-500 employees</option>
                <option value="501-1000">501-1000 employees</option>
                <option value="1000+">1000+ employees</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Company Location *</label>
            <input 
              type="text" 
              name="location" 
              placeholder="City, Country"
              required
            />
          </div>

          <div className="form-group">
            <label>Company Website</label>
            <input 
              type="url" 
              name="website" 
              placeholder="https://www.yourcompany.com"
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Contact Information</h3>
          
          <div className="form-group">
            <label>Business Email *</label>
            <input 
              type="email" 
              name="email" 
              placeholder="contact@yourcompany.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number *</label>
            <input 
              type="tel" 
              name="phone" 
              placeholder="+1 234 567 8900"
              required
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Create Password</h3>
          
          <div className="form-group">
            <label>Password *</label>
            <input 
              type="password" 
              name="password" 
              placeholder="Create a strong password"
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password *</label>
            <input 
              type="password" 
              name="confirmPassword" 
              placeholder="Confirm your password"
              required
            />
          </div>
        </div>

        <div className="form-group terms">
          <label className="checkbox-label">
            <input type="checkbox" required />
            <span>I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a></span>
          </label>
        </div>

        <button type="submit" className="submit-button">
          Create Company Account
        </button>

        <p className="login-link">
          Already have a company account? <a href="#login">Sign in</a>
        </p>
      </form>
    </div>
  );

  // Seeker Signup Form
  const SeekerSignupForm = () => {
    const [seekerType, setSeekerType] = useState('job');

    return (
      <div className="signup-container">
        <div className="signup-header">
          <button className="back-button" onClick={handleBackToPortals}>
            ← Back
          </button>
          <h2>Create Your Professional Profile</h2>
          <p>Join thousands of professionals finding their dream opportunities</p>
        </div>

        <form className="signup-form" onSubmit={handleSeekerSignupSubmit}>
          <div className="form-section">
            <h3>Account Type</h3>
            <div className="seeker-type-selector">
              <label className={`seeker-type-card ${seekerType === 'job' ? 'active' : ''}`}>
                <input 
                  type="radio" 
                  name="seekerType" 
                  value="job" 
                  checked={seekerType === 'job'}
                  onChange={(e) => setSeekerType(e.target.value)}
                  required
                />
                <span className="type-icon"></span>
                <span className="type-title">Job Seeker</span>
                <span className="type-desc">Looking for full-time/part-time employment</span>
              </label>
              
              <label className={`seeker-type-card ${seekerType === 'intern' ? 'active' : ''}`}>
                <input 
                  type="radio" 
                  name="seekerType" 
                  value="intern" 
                  checked={seekerType === 'intern'}
                  onChange={(e) => setSeekerType(e.target.value)}
                  required
                />
                <span className="type-icon">🎓</span>
                <span className="type-title">Intern</span>
                <span className="type-desc">Looking for internship opportunities</span>
              </label>
            </div>
          </div>

          <div className="form-section">
            <h3>Personal Information</h3>
            
            <div className="form-row">
              <div className="form-group half-width">
                <label>First Name *</label>
                <input 
                  type="text" 
                  name="firstName" 
                  placeholder="John"
                  required
                />
              </div>

              <div className="form-group half-width">
                <label>Last Name *</label>
                <input 
                  type="text" 
                  name="lastName" 
                  placeholder="Doe"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label>Email *</label>
                <input 
                  type="email" 
                  name="email" 
                  placeholder="john.doe@example.com"
                  required
                />
              </div>

              <div className="form-group half-width">
                <label>Phone *</label>
                <input 
                  type="tel" 
                  name="phone" 
                  placeholder="+1 234 567 8900"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Location *</label>
              <input 
                type="text" 
                name="location" 
                placeholder="City, Country"
                required
              />
            </div>
          </div>

          <div className="form-section">
            <h3>Professional Information</h3>
            
            <div className="form-group">
              <label>Skills *</label>
              <input 
                type="text" 
                name="skills" 
                placeholder="e.g., JavaScript, Project Management, Graphic Design (comma separated)"
                required
              />
            </div>

            <div className="form-group">
              <label>Education *</label>
              <input 
                type="text" 
                name="education" 
                placeholder="e.g., Bachelor's in Computer Science, MBA"
                required
              />
            </div>

            <div className="form-group">
              <label>Experience *</label>
              <textarea 
                name="experience" 
                placeholder="Briefly describe your professional experience..."
                rows="3"
                required
              ></textarea>
            </div>

            {seekerType === 'job' && (
              <>
                <div className="form-group">
                  <label>Current/Most Recent Job Title</label>
                  <input 
                    type="text" 
                    name="currentJobTitle" 
                    placeholder="e.g., Software Engineer, Marketing Manager"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group half-width">
                    <label>Years of Experience *</label>
                    <select name="yearsOfExperience" required>
                      <option value="">Select years</option>
                      <option value="0-1">Less than 1 year</option>
                      <option value="1-3">1-3 years</option>
                      <option value="3-5">3-5 years</option>
                      <option value="5-8">5-8 years</option>
                      <option value="8-12">8-12 years</option>
                      <option value="12+">12+ years</option>
                    </select>
                  </div>

                  <div className="form-group half-width">
                    <label>Expected Salary *</label>
                    <select name="expectedSalary" required>
                      <option value="">Select range</option>
                      <option value="<30k">Under 30k</option>
                      <option value="30-50k">30k - 500k</option>
                     
                    </select>
                  </div>
                </div>
              </>
            )}

            {seekerType === 'intern' && (
              <>
                <div className="form-row">
                  <div className="form-group half-width">
                    <label>Degree *</label>
                    <select name="degree" required>
                      <option value="">Select degree</option>
                      <option value="highschool">High School</option>
                      <option value="associate">Associate Degree</option>
                      <option value="bachelor">Bachelor's Degree</option>
                      <option value="master">Master's Degree</option>
                      <option value="phd">PhD</option>
                      <option value="diploma">Diploma/Certificate</option>
                    </select>
                  </div>

                  <div className="form-group half-width">
                    <label>Field of Study *</label>
                    <input 
                      type="text" 
                      name="fieldOfStudy" 
                      placeholder="e.g., Computer Science"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group half-width">
                    <label>Graduation Year *</label>
                    <select name="graduationYear" required>
                      <option value="">Select year</option>
                      <option value="2024">2024</option>
                      <option value="2025">2025</option>
                      <option value="2026">2026</option>
                      <option value="2027">2027</option>
                      <option value="2028">2028</option>
                    </select>
                  </div>

                  <div className="form-group half-width">
                    <label>Internship Duration *</label>
                    <select name="internshipDuration" required>
                      <option value="">Select duration</option>
                      <option value="summer">Summer (2-3 months)</option>
                      <option value="semester">Semester (4-6 months)</option>
                      <option value="year">Year-long</option>
                      <option value="part-time">Part-time during school</option>
                    </select>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="form-section">
            <h3>Create Password</h3>
            
            <div className="form-row">
              <div className="form-group half-width">
                <label>Password *</label>
                <input 
                  type="password" 
                  name="password" 
                  placeholder="Create a password"
                  required
                />
              </div>

              <div className="form-group half-width">
                <label>Confirm Password *</label>
                <input 
                  type="password" 
                  name="confirmPassword" 
                  placeholder="Confirm password"
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-group terms">
            <label className="checkbox-label">
              <input type="checkbox" required />
              <span>I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a></span>
            </label>
          </div>

          <button type="submit" className="submit-button">
            Create Professional Profile
          </button>

          <p className="login-link">
            Already have an account? <a href="#login">Sign in</a>
          </p>
        </form>
      </div>
    );
  };

  // Main Portal Selection View
  if (!selectedPortal && !showCompanySignup && !showSeekerSignup && !showCompanyDashboard && !showSeekerDashboard) {
    return (
      <div className="portal-selector">
        <div className="portal-header">
          <h1>Welcome to Bridge Portal</h1>
          <p>Choose your path to get started</p>
        </div>

        <div className="portal-cards">
          <div className="portal-card company-card" onClick={handleCompanySelect}>
            <div className="portal-icon"></div>
            <h2>Company Portal</h2>
            <p className="portal-description">
              Post jobs, find talent, and manage your hiring process all in one place
            </p>
            <ul className="portal-features">
              <li>✓ Post job & internship opportunities</li>
              <li>✓ Review applications</li>
              <li>✓ Schedule interviews</li>
              <li>✓ Access candidate database</li>
            </ul>
            <button className="portal-btn company-btn">
              Register as Company
            </button>
          </div>

          <div className="portal-card seeker-card" onClick={handleSeekerSelect}>
            <div className="portal-icon"></div>
            <h2>Job & Intern Seeker</h2>
            <p className="portal-description">
              Find your next opportunity, apply to jobs, and grow your career
            </p>
            <ul className="portal-features">
              <li>✓ Browse thousands of jobs</li>
              <li>✓ Apply with one click</li>
              <li>✓ Track applications</li>
              <li>✓ Get personalized recommendations</li>
            </ul>
            <button className="portal-btn seeker-btn">
              Create Professional Profile
            </button>
          </div>
        </div>

        <div className="portal-footer">
          <p>Already have an account? <a href="#login">Sign in</a></p>
        </div>
      </div>
    );
  }
  

  return (
    <>
      {showCompanySignup && <CompanySignupForm />}
      {showSeekerSignup && <SeekerSignupForm />}
      {showCompanyDashboard && <CompanyDashboard />}
      {showSeekerDashboard && <SeekerDashboard />}
    </>
  );
};

export default Portal;