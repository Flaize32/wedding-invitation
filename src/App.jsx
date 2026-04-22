import { useState, useEffect } from "react";

function WeddingWebsite() {
  const [showIntro, setShowIntro] = useState(true);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    attending: "",
    guestCount: "1",
    dietaryRestrictions: "",
    songRequest: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [allResponses, setAllResponses] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("weddingRSVPs");
    if (saved) {
      setAllResponses(JSON.parse(saved));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.attending) {
      alert("Please fill in all required fields.");
      return;
    }

    const newResponse = {
      id: Date.now(),
      ...formData,
      submittedAt: new Date().toLocaleString(),
      guestCount: parseInt(formData.guestCount)
    };

    const updatedResponses = [...allResponses, newResponse];
    setAllResponses(updatedResponses);
    localStorage.setItem("weddingRSVPs", JSON.stringify(updatedResponses));
    setSubmitted(true);
    
    setTimeout(() => {
      setFormData({
        fullName: "",
        email: "",
        attending: "",
        guestCount: "1",
        dietaryRestrictions: "",
        songRequest: ""
      });
      setSubmitted(false);
    }, 3000);
  };

  const stats = {
    total: allResponses.length,
    attending: allResponses.filter(r => r.attending === "yes").length,
    totalGuests: allResponses.filter(r => r.attending === "yes").reduce((sum, r) => sum + r.guestCount, 0)
  };

  if (showIntro) {
    return <IntroScreen onEnter={() => setShowIntro(false)} />;
  }

  return (
    <div style={styles.app}>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <VowsSection />
        <ReceptionSection />
        <DressCodeSection />
        <RSVPSection 
          formData={formData}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
          submitted={submitted}
          stats={stats}
        />
      </main>
      <Footer />
    </div>
  );
}

// INTRO SCREEN
function IntroScreen({ onEnter }) {
  const [fadeIn, setFadeIn] = useState(false);
  const [pressKey, setPressKey] = useState(false);

  useEffect(() => {
    setTimeout(() => setFadeIn(true), 100);
    
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        onEnter();
      }
    };
    
    window.addEventListener("keypress", handleKeyPress);
    return () => window.removeEventListener("keypress", handleKeyPress);
  }, [onEnter]);

  return (
    <div style={styles.introContainer}>
      <div 
        style={{
          ...styles.introContent,
          opacity: fadeIn ? 1 : 0,
          transform: fadeIn ? "scale(1)" : "scale(0.95)"
        }}
      >
        <div style={styles.floralBorder}>
          <div style={styles.floralLeft}>❧</div>
          <div style={styles.floralRight}>❧</div>
        </div>
        
        <p style={styles.introSubtitle}>The pleasure of your company is requested</p>
        
        <h1 style={styles.introTitle}>
          Maria Consuelo Ramirez<br />
          <span style={styles.introAmp}>&</span><br />
          Jose Antonio Villanueva
        </h1>
        
        <div style={styles.divider}>
          <span style={styles.dividerLine}></span>
          <span style={styles.dividerIcon}>✦</span>
          <span style={styles.dividerLine}></span>
        </div>
        
        <p style={styles.introDate}>
          Saturday, June 15, 2025<br />
          4:00 in the afternoon
        </p>
        
        <button 
          onClick={onEnter}
          onMouseEnter={() => setPressKey(true)}
          onMouseLeave={() => setPressKey(false)}
          style={{
            ...styles.enterButton,
            transform: pressKey ? "scale(1.02)" : "scale(1)"
          }}
        >
          OPEN INVITATION
        </button>
        
        <p style={styles.hintText}>Press Enter to continue</p>
      </div>
    </div>
  );
}

// NAVIGATION
function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav style={{
      ...styles.nav,
      background: scrolled ? "rgba(18, 18, 18, 0.98)" : "rgba(18, 18, 18, 0.95)",
      boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.3)" : "none"
    }}>
      <div style={styles.navContainer}>
        <div style={styles.logo}>
          <span>R ✦ V</span>
        </div>
        
        <div style={styles.navLinks}>
          {["home", "vows", "reception", "attire", "rsvp"].map(item => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              style={styles.navLink}
            >
              {item === "home" ? "HOME" : 
               item === "vows" ? "THE VOWS" :
               item === "reception" ? "RECEPTION" :
               item === "attire" ? "ATTIRE" : "RSVP"}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

// HERO SECTION
function HeroSection() {
  return (
    <section id="home" style={styles.heroSection}>
      <div style={styles.heroOverlay}></div>
      <div style={styles.heroContent}>
        <div style={styles.heroBadge}>WEDDING INVITATION</div>
        <h1 style={styles.heroTitle}>
          Maria Consuelo & Jose Antonio
        </h1>
        <div style={styles.heroDivider}>
          <span style={styles.heroLine}></span>
          <span style={styles.heroStar}>✦</span>
          <span style={styles.heroLine}></span>
        </div>
        <p style={styles.heroSubtitle}>Are getting married</p>
        <p style={styles.heroDate}>June 15, 2025</p>
        <p style={styles.heroLocation}>Makati City, Philippines</p>
      </div>
    </section>
  );
}

// ABOUT SECTION
function AboutSection() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('about');
      if (element) {
        const position = element.getBoundingClientRect();
        if (position.top < window.innerHeight - 100) {
          setAnimate(true);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="about" style={styles.aboutSection}>
      <div style={{
        ...styles.aboutContent,
        opacity: animate ? 1 : 0,
        transform: animate ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.8s ease"
      }}>
        <div style={styles.aboutIcon}>❤</div>
        <h2 style={styles.aboutTitle}>About the Couple</h2>
        <div style={styles.sectionDivider}></div>
        <p style={styles.aboutText}>
          Maria Consuelo and Jose Antonio first met in college, bonding over their shared love for music and adventure. 
          After seven years of building memories, traveling the world, and growing together, they have decided to embark 
          on the greatest journey of all - marriage.
        </p>
        <p style={styles.aboutText}>
          Their love story is one of patience, understanding, and unwavering support. They look forward to celebrating 
          this special day with their beloved family and friends.
        </p>
      </div>
    </section>
  );
}

// VOWS SECTION with Map and Church Image
function VowsSection() {
  const [animate, setAnimate] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('vows');
      if (element) {
        const position = element.getBoundingClientRect();
        if (position.top < window.innerHeight - 100) {
          setAnimate(true);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="vows" style={styles.sectionContainer}>
      <div style={styles.sectionHeader}>
        <span style={styles.sectionNumber}>01</span>
        <h2 style={styles.sectionTitle}>THE SACRED VOWS</h2>
        <div style={styles.sectionDivider}></div>
        <p style={styles.sectionSubtitle}>Nuptial Mass and Ceremony</p>
      </div>

      <div style={styles.twoColumnGrid}>
        <div style={{
          ...styles.card,
          opacity: animate ? 1 : 0,
          transform: animate ? "translateX(0)" : "translateX(-30px)",
          transition: "all 0.6s ease"
        }}>
          <img 
            src="https://i0.wp.com/c2.staticflickr.com/6/5537/31265572702_09a2deaa2a_b.jpg?ssl=1"
            alt="Santuario de San Antonio"
            style={styles.venueImage}
            onError={(e) => {
              e.target.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Santuario_de_San_Antonio_%28Makati%29.jpg/1280px-Santuario_de_San_Antonio_%28Makati%29.jpg";
              setImageError(true);
            }}
          />
          <div style={styles.imageCaption}>Santuario de San Antonio, Forbes Park, Makati City</div>
        </div>

        <div style={{
          ...styles.card,
          opacity: animate ? 1 : 0,
          transform: animate ? "translateX(0)" : "translateX(30px)",
          transition: "all 0.6s ease 0.2s"
        }}>
          <h3>Wedding Ceremony</h3>
          <p style={styles.detailText}><strong>Date:</strong> Saturday, June 15, 2025</p>
          <p style={styles.detailText}><strong>Time:</strong> 4:00 in the afternoon</p>
          <p style={styles.detailText}><strong>Venue:</strong> Santuario de San Antonio</p>
          <p style={styles.detailText}>McKinley Road, Forbes Park</p>
          <p style={styles.detailText}>Makati City, Philippines</p>
          <a 
            href="https://www.google.com/maps/search/?api=1&query=Santuario+de+San+Antonio+Makati" 
            target="_blank" 
            rel="noopener noreferrer"
            style={styles.mapLink}
          >
            Open in Google Maps →
          </a>
        </div>
      </div>

      <div style={{
        ...styles.mapCard,
        opacity: animate ? 1 : 0,
        transform: animate ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.6s ease 0.4s"
      }}>
        <h3>Location Map</h3>
        <div style={styles.mapContainer}>
          <iframe
            title="Santuario de San Antonio Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.987654321!2d121.024!3d14.551!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c8f0e0f0f0f1%3A0x0!2sSantuario%20de%20San%20Antonio!5e0!3m2!1sen!2sph!4v1234567890"
            style={styles.mapIframe}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      <div style={{
        ...styles.card,
        opacity: animate ? 1 : 0,
        transform: animate ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.6s ease 0.6s"
      }}>
        <h3>Order of Service</h3>
        <div style={styles.orderList}>
          {[
            { time: "4:00 PM", event: "Prelude and Seating of Guests" },
            { time: "4:15 PM", event: "Processional" },
            { time: "4:30 PM", event: "Nuptial Mass" },
            { time: "5:15 PM", event: "Exchange of Vows" },
            { time: "5:30 PM", event: "Signing of Marriage Certificate" },
            { time: "5:45 PM", event: "Recessional" }
          ].map((item, idx) => (
            <div key={idx} style={styles.orderItem}>
              <span style={styles.orderTime}>{item.time}</span>
              <span>{item.event}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// RECEPTION SECTION with Venue Image
function ReceptionSection() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('reception');
      if (element) {
        const position = element.getBoundingClientRect();
        if (position.top < window.innerHeight - 100) {
          setAnimate(true);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="reception" style={styles.sectionContainer}>
      <div style={styles.sectionHeader}>
        <span style={styles.sectionNumber}>02</span>
        <h2 style={styles.sectionTitle}>THE RECEPTION</h2>
        <div style={styles.sectionDivider}></div>
        <p style={styles.sectionSubtitle}>Dinner and Dancing</p>
      </div>

      <div style={styles.twoColumnGrid}>
        <div style={{
          ...styles.card,
          opacity: animate ? 1 : 0,
          transform: animate ? "scale(1)" : "scale(0.95)",
          transition: "all 0.6s ease"
        }}>
          <img 
            src="https://i.pinimg.com/originals/36/b3/41/36b3414c838098d4eed317ecc2f47124.jpg"
            alt="The Peninsula Manila"
            style={styles.venueImage}
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800";
            }}
          />
          <div style={styles.imageCaption}>The Peninsula Manila - Rigodon Ballroom</div>
        </div>

        <div style={{
          ...styles.card,
          opacity: animate ? 1 : 0,
          transform: animate ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.6s ease 0.2s"
        }}>
          <h3>Wedding Reception</h3>
          <p style={styles.detailText}><strong>Time:</strong> 6:00 in the evening</p>
          <p style={styles.detailText}><strong>Venue:</strong> The Peninsula Manila</p>
          <p style={styles.detailText}><strong>Function Room:</strong> Rigodon Ballroom</p>
          <p style={styles.detailText}>Corner of Ayala Avenue and Makati Avenue</p>
          <p style={styles.detailText}>Makati City, Philippines</p>
          <a 
            href="https://www.google.com/maps/search/?api=1&query=The+Peninsula+Manila" 
            target="_blank" 
            rel="noopener noreferrer"
            style={styles.mapLink}
          >
            Open in Google Maps →
          </a>
        </div>
      </div>

      <div style={{
        ...styles.mapCard,
        opacity: animate ? 1 : 0,
        transform: animate ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.6s ease 0.4s"
      }}>
        <h3>Location Map</h3>
        <div style={styles.mapContainer}>
          <iframe
            title="The Peninsula Manila Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.987654321!2d121.024!3d14.551!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397c8f0e0f0f0f1%3A0x0!2sThe%20Peninsula%20Manila!5e0!3m2!1sen!2sph!4v1234567890"
            style={styles.mapIframe}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      <div style={{
        ...styles.card,
        opacity: animate ? 1 : 0,
        transform: animate ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.6s ease 0.6s"
      }}>
        <h3>Evening Program</h3>
        <div style={styles.scheduleTimeline}>
          {[
            { time: "6:00 PM", event: "Cocktail Hour", description: "Welcome drinks and hors d'oeuvres" },
            { time: "7:00 PM", event: "Grand Entrance", description: "Introduction of the newlyweds" },
            { time: "7:15 PM", event: "Blessing of the Meal", description: "Invocation" },
            { time: "7:30 PM", event: "Dinner Service", description: "Plated four-course meal" },
            { time: "8:30 PM", event: "Toasts and Speeches", description: "From family and friends" },
            { time: "9:00 PM", event: "First Dance", description: "Mr. and Mrs. Villanueva" },
            { time: "9:15 PM", event: "Father-Daughter Dance", description: "Maria and her father" },
            { time: "9:30 PM", event: "Dancing", description: "Live band performance" },
            { time: "10:30 PM", event: "Cake Cutting", description: "Traditional ceremony" },
            { time: "11:30 PM", event: "Final Dance", description: "Closing celebration" }
          ].map((item, idx) => (
            <div key={idx} style={styles.scheduleItem}>
              <div style={styles.scheduleTime}>{item.time}</div>
              <div style={styles.scheduleEvent}>
                <strong>{item.event}</strong>
                <span style={styles.scheduleDesc}>{item.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// DRESS CODE SECTION with Formal SVG Icons
function DressCodeSection() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('attire');
      if (element) {
        const position = element.getBoundingClientRect();
        if (position.top < window.innerHeight - 100) {
          setAnimate(true);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="attire" style={styles.sectionContainer}>
      <div style={styles.sectionHeader}>
        <span style={styles.sectionNumber}>03</span>
        <h2 style={styles.sectionTitle}>DRESS CODE</h2>
        <div style={styles.sectionDivider}></div>
        <p style={styles.sectionSubtitle}>Formal Attire Requested</p>
      </div>

      <div style={styles.dresscodeGrid}>
        <div style={{
          ...styles.dresscodeCard,
          opacity: animate ? 1 : 0,
          transform: animate ? "translateX(0)" : "translateX(-30px)",
          transition: "all 0.6s ease"
        }}>
          <div style={styles.dresscodeIconWrapper}>
            <svg style={styles.dresscodeIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7z" />
              <path d="M9 21h6" />
              <path d="M10 18h4" />
            </svg>
          </div>
          <h3>For Gentlemen</h3>
          <ul style={styles.dresscodeList}>
            <li>Tuxedo with bow tie or long tie</li>
            <li>Dark formal suit (navy, charcoal, or black)</li>
            <li>Dress shirt with cufflinks</li>
            <li>Formal leather dress shoes</li>
            <li>Barong Tagalog (formal Filipino attire) is welcome</li>
          </ul>
        </div>

        <div style={{
          ...styles.dresscodeCard,
          opacity: animate ? 1 : 0,
          transform: animate ? "translateX(0)" : "translateX(30px)",
          transition: "all 0.6s ease 0.2s"
        }}>
          <div style={styles.dresscodeIconWrapper}>
            <svg style={styles.dresscodeIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
              <path d="M17 3.5a4 4 0 0 1 3 6" />
              <path d="M4 3.5a4 4 0 0 0-3 6" />
            </svg>
          </div>
          <h3>For Ladies</h3>
          <ul style={styles.dresscodeList}>
            <li>Floor-length evening gown</li>
            <li>Formal cocktail dress</li>
            <li>Elegant heels or formal flats</li>
            <li>Formal Filipiniana dress is welcome</li>
            <li>Shawl or wrap for the evening breeze</li>
          </ul>
        </div>
      </div>

      <div style={{
        ...styles.noteCard,
        opacity: animate ? 1 : 0,
        transform: animate ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.6s ease 0.4s"
      }}>
        <p><strong>Please note:</strong> Kindly refrain from wearing white, cream, or ivory as these are reserved for the bride. Casual attire such as jeans, shorts, or sneakers are not permitted.</p>
      </div>
    </section>
  );
}

// RSVP SECTION
function RSVPSection({ formData, handleInputChange, handleSubmit, submitted, stats }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('rsvp');
      if (element) {
        const position = element.getBoundingClientRect();
        if (position.top < window.innerHeight - 100) {
          setAnimate(true);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="rsvp" style={styles.sectionContainer}>
      <div style={styles.sectionHeader}>
        <span style={styles.sectionNumber}>04</span>
        <h2 style={styles.sectionTitle}>RSVP</h2>
        <div style={styles.sectionDivider}></div>
        <p style={styles.sectionSubtitle}>Kindly respond by May 15, 2025</p>
      </div>

      <div style={styles.rsvpGrid}>
        <div style={{
          ...styles.rsvpFormCard,
          opacity: animate ? 1 : 0,
          transform: animate ? "translateX(0)" : "translateX(-30px)",
          transition: "all 0.6s ease"
        }}>
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  style={styles.formInput}
                  placeholder="Enter your full name"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  style={styles.formInput}
                  placeholder="your@email.com"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Will you be attending? *</label>
                <select
                  name="attending"
                  value={formData.attending}
                  onChange={handleInputChange}
                  required
                  style={styles.formSelect}
                >
                  <option value="">Select...</option>
                  <option value="yes">Yes, I will be there</option>
                  <option value="no">No, I cannot attend</option>
                </select>
              </div>

              {formData.attending === "yes" && (
                <>
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Number of Guests (including yourself)</label>
                    <input
                      type="number"
                      name="guestCount"
                      min="1"
                      max="5"
                      value={formData.guestCount}
                      onChange={handleInputChange}
                      style={styles.formInput}
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Dietary Restrictions</label>
                    <textarea
                      name="dietaryRestrictions"
                      value={formData.dietaryRestrictions}
                      onChange={handleInputChange}
                      rows="3"
                      style={styles.formTextarea}
                      placeholder="e.g., Vegetarian, Gluten-free, Allergies..."
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Song Request for Reception</label>
                    <input
                      type="text"
                      name="songRequest"
                      value={formData.songRequest}
                      onChange={handleInputChange}
                      style={styles.formInput}
                      placeholder="Any song you'd like to hear?"
                    />
                  </div>
                </>
              )}

              <button type="submit" style={styles.submitButton}>
                Submit RSVP
              </button>
            </form>
          ) : (
            <div style={styles.thankYouCard}>
              <div style={styles.thankYouIcon}>✓</div>
              <h3>Thank You!</h3>
              <p>Your response has been recorded. We look forward to celebrating with you!</p>
            </div>
          )}
        </div>

        <div style={{
          ...styles.statsCard,
          opacity: animate ? 1 : 0,
          transform: animate ? "translateX(0)" : "translateX(30px)",
          transition: "all 0.6s ease 0.2s"
        }}>
          <h3>RSVP Summary</h3>
          <div style={styles.statsGrid}>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>{stats.total}</span>
              <span>Total Responses</span>
            </div>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>{stats.attending}</span>
              <span>Attending</span>
            </div>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>{stats.totalGuests}</span>
              <span>Total Guests</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// FOOTER
function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        <div style={styles.footerDivider}>
          <span style={styles.footerLine}></span>
          <span style={styles.footerIcon}>✦</span>
          <span style={styles.footerLine}></span>
        </div>
        <p style={styles.footerNames}>Maria Consuelo & Jose Antonio</p>
        <p style={styles.footerDate}>June 15, 2025</p>
        <p style={styles.footerHashtag}>#RamirezVillanueva2025</p>
        <p style={styles.copyright}>© 2025 · A celebration of love and faith</p>
      </div>
    </footer>
  );
}

// STYLES
const styles = {
  app: {
    minHeight: "100vh",
    background: "#0a0a0a",
    fontFamily: "'Cormorant Garamond', 'Georgia', 'Times New Roman', serif",
    color: "#e0e0e0"
  },
  
  introContainer: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2000
  },
  
  introContent: {
    textAlign: "center",
    padding: "3rem",
    maxWidth: "700px",
    transition: "all 1s ease"
  },
  
  floralBorder: {
    position: "relative",
    marginBottom: "2rem"
  },
  
  floralLeft: {
    position: "absolute",
    left: "-50px",
    top: "-30px",
    fontSize: "2.5rem",
    color: "#D4AF37"
  },
  
  floralRight: {
    position: "absolute",
    right: "-50px",
    top: "-30px",
    fontSize: "2.5rem",
    color: "#D4AF37"
  },
  
  introSubtitle: {
    fontSize: "0.9rem",
    letterSpacing: "3px",
    color: "#D4AF37",
    textTransform: "uppercase",
    marginBottom: "2rem"
  },
  
  introTitle: {
    fontSize: "clamp(2rem, 5vw, 3.5rem)",
    color: "#FFFFFF",
    margin: "1rem 0",
    fontFamily: "'Playfair Display', serif",
    lineHeight: 1.3
  },
  
  introAmp: {
    fontSize: "clamp(1.5rem, 3vw, 2rem)"
  },
  
  divider: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    margin: "2rem 0"
  },
  
  dividerLine: {
    width: "60px",
    height: "1px",
    background: "#D4AF37"
  },
  
  dividerIcon: {
    color: "#D4AF37",
    fontSize: "0.8rem"
  },
  
  introDate: {
    fontSize: "1.1rem",
    color: "#D4AF37",
    letterSpacing: "1px",
    lineHeight: 1.6,
    marginBottom: "2rem"
  },
  
  enterButton: {
    background: "#D4AF37",
    color: "#0a0a0a",
    border: "none",
    padding: "1rem 2.5rem",
    fontSize: "0.9rem",
    fontWeight: "bold",
    letterSpacing: "4px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: "1rem",
    fontFamily: "'Cormorant Garamond', serif"
  },
  
  hintText: {
    color: "rgba(255,255,255,0.4)",
    fontSize: "0.75rem",
    marginTop: "1.5rem",
    letterSpacing: "1px"
  },
  
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    transition: "all 0.3s ease"
  },
  
  navContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "1rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap"
  },
  
  logo: {
    fontSize: "1.3rem",
    fontWeight: "normal",
    color: "#D4AF37",
    fontFamily: "'Playfair Display', serif",
    letterSpacing: "2px"
  },
  
  navLinks: {
    display: "flex",
    gap: "2.5rem",
    flexWrap: "wrap"
  },
  
  navLink: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "0.5rem 0",
    fontSize: "0.85rem",
    fontWeight: 500,
    letterSpacing: "2px",
    transition: "all 0.3s ease",
    fontFamily: "'Cormorant Garamond', serif",
    color: "#999"
  },
  
  heroSection: {
    position: "relative",
    height: "90vh",
    backgroundImage: "url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1600')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  
  heroOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6))"
  },
  
  heroContent: {
    position: "relative",
    textAlign: "center",
    color: "white",
    padding: "2rem"
  },
  
  heroBadge: {
    fontSize: "0.8rem",
    letterSpacing: "5px",
    marginBottom: "1.5rem"
  },
  
  heroTitle: {
    fontSize: "clamp(2rem, 6vw, 4rem)",
    fontFamily: "'Playfair Display', serif",
    marginBottom: "1rem"
  },
  
  heroDivider: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    margin: "1.5rem 0"
  },
  
  heroLine: {
    width: "50px",
    height: "1px",
    background: "#D4AF37"
  },
  
  heroStar: {
    color: "#D4AF37",
    fontSize: "0.8rem"
  },
  
  heroSubtitle: {
    fontSize: "1.2rem",
    marginBottom: "1rem"
  },
  
  heroDate: {
    fontSize: "1rem",
    marginBottom: "0.5rem"
  },
  
  heroLocation: {
    fontSize: "0.9rem",
    opacity: 0.9
  },
  
  aboutSection: {
    padding: "5rem 2rem",
    maxWidth: "900px",
    margin: "0 auto",
    textAlign: "center"
  },
  
  aboutContent: {
    transition: "all 0.8s ease"
  },
  
  aboutIcon: {
    fontSize: "2rem",
    color: "#D4AF37",
    marginBottom: "1rem"
  },
  
  aboutTitle: {
    fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
    fontFamily: "'Playfair Display', serif",
    marginBottom: "1rem",
    color: "#FFFFFF"
  },
  
  aboutText: {
    fontSize: "1rem",
    lineHeight: 1.8,
    color: "#ccc",
    marginBottom: "1.5rem"
  },
  
  sectionContainer: {
    padding: "5rem 2rem",
    maxWidth: "1200px",
    margin: "0 auto"
  },
  
  sectionHeader: {
    textAlign: "center",
    marginBottom: "3rem"
  },
  
  sectionNumber: {
    fontSize: "0.8rem",
    color: "#D4AF37",
    letterSpacing: "4px"
  },
  
  sectionTitle: {
    fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
    margin: "0.5rem 0",
    fontFamily: "'Playfair Display', serif",
    letterSpacing: "2px",
    color: "#FFFFFF"
  },
  
  sectionDivider: {
    width: "60px",
    height: "2px",
    background: "#D4AF37",
    margin: "1rem auto"
  },
  
  sectionSubtitle: {
    color: "#999",
    fontSize: "0.9rem",
    letterSpacing: "1px"
  },
  
  twoColumnGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "2rem",
    marginBottom: "2rem"
  },
  
  card: {
    background: "#1a1a1a",
    padding: "2rem",
    borderRadius: "8px",
    border: "1px solid #333",
    transition: "all 0.3s ease"
  },
  
  venueImage: {
    width: "100%",
    height: "300px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "0.5rem"
  },
  
  imageCaption: {
    textAlign: "center",
    fontSize: "0.85rem",
    color: "#999",
    marginTop: "0.5rem"
  },
  
  detailText: {
    margin: "0.5rem 0",
    color: "#ccc"
  },
  
  mapLink: {
    display: "inline-block",
    marginTop: "1rem",
    color: "#D4AF37",
    textDecoration: "none",
    fontSize: "0.85rem"
  },
  
  mapCard: {
    background: "#1a1a1a",
    padding: "2rem",
    borderRadius: "8px",
    border: "1px solid #333",
    marginBottom: "2rem"
  },
  
  mapContainer: {
    width: "100%",
    height: "350px",
    marginTop: "1rem"
  },
  
  mapIframe: {
    width: "100%",
    height: "100%",
    border: "0",
    borderRadius: "8px"
  },
  
  orderList: {
    marginTop: "1rem"
  },
  
  orderItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "0.75rem 0",
    borderBottom: "1px solid #333",
    fontSize: "0.9rem",
    color: "#ccc"
  },
  
  orderTime: {
    fontWeight: "bold",
    color: "#D4AF37",
    minWidth: "80px"
  },
  
  scheduleTimeline: {
    maxHeight: "400px",
    overflowY: "auto"
  },
  
  scheduleItem: {
    display: "flex",
    padding: "0.75rem",
    borderBottom: "1px solid #333"
  },
  
  scheduleTime: {
    width: "100px",
    fontWeight: "bold",
    color: "#D4AF37",
    fontSize: "0.85rem"
  },
  
  scheduleEvent: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    color: "#ccc"
  },
  
  scheduleDesc: {
    fontSize: "0.8rem",
    color: "#999",
    marginTop: "0.25rem"
  },
  
  dresscodeGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "2rem",
    marginBottom: "2rem"
  },
  
  dresscodeCard: {
    background: "#1a1a1a",
    padding: "2rem",
    borderRadius: "8px",
    border: "1px solid #333",
    textAlign: "center"
  },
  
  dresscodeIconWrapper: {
    marginBottom: "1rem",
    display: "flex",
    justifyContent: "center"
  },
  
  dresscodeIcon: {
    width: "60px",
    height: "60px",
    color: "#D4AF37"
  },
  
  dresscodeList: {
    listStyle: "none",
    padding: 0,
    textAlign: "left",
    marginTop: "1rem",
    color: "#ccc"
  },
  
  noteCard: {
    background: "#1a1a1a",
    padding: "1.5rem",
    borderRadius: "8px",
    border: "1px solid #333",
    textAlign: "center",
    borderLeft: "3px solid #D4AF37"
  },
  
  rsvpGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "2rem"
  },
  
  rsvpFormCard: {
    background: "#1a1a1a",
    padding: "2rem",
    borderRadius: "8px",
    border: "1px solid #333"
  },
  
  formGroup: {
    marginBottom: "1.5rem"
  },
  
  formLabel: {
    display: "block",
    marginBottom: "0.5rem",
    fontWeight: "bold",
    color: "#D4AF37"
  },
  
  formInput: {
    width: "100%",
    padding: "0.75rem",
    border: "1px solid #333",
    borderRadius: "4px",
    fontSize: "1rem",
    background: "#0a0a0a",
    color: "#e0e0e0"
  },
  
  formSelect: {
    width: "100%",
    padding: "0.75rem",
    border: "1px solid #333",
    borderRadius: "4px",
    fontSize: "1rem",
    background: "#0a0a0a",
    color: "#e0e0e0"
  },
  
  formTextarea: {
    width: "100%",
    padding: "0.75rem",
    border: "1px solid #333",
    borderRadius: "4px",
    fontSize: "1rem",
    background: "#0a0a0a",
    color: "#e0e0e0",
    resize: "vertical"
  },
  
  submitButton: {
    width: "100%",
    padding: "1rem",
    background: "#D4AF37",
    color: "#0a0a0a",
    border: "none",
    borderRadius: "4px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  
  thankYouCard: {
    textAlign: "center",
    padding: "2rem"
  },
  
  thankYouIcon: {
    fontSize: "3rem",
    color: "#D4AF37",
    marginBottom: "1rem"
  },
  
  statsCard: {
    background: "#1a1a1a",
    padding: "2rem",
    borderRadius: "8px",
    border: "1px solid #333",
    textAlign: "center"
  },
  
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "1rem",
    marginTop: "1rem"
  },
  
  statItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  
  statNumber: {
    fontSize: "2rem",
    fontWeight: "bold",
    color: "#D4AF37"
  },
  
  footer: {
    background: "#0a0a0a",
    padding: "3rem 2rem",
    textAlign: "center",
    borderTop: "1px solid #333"
  },
  
  footerContent: {
    maxWidth: "1200px",
    margin: "0 auto"
  },
  
  footerDivider: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    marginBottom: "1.5rem"
  },
  
  footerLine: {
    width: "40px",
    height: "1px",
    background: "#D4AF37"
  },
  
  footerIcon: {
    color: "#D4AF37",
    fontSize: "0.7rem"
  },
  
  footerNames: {
    fontSize: "1.1rem",
    letterSpacing: "2px",
    marginBottom: "0.5rem",
    fontFamily: "'Playfair Display', serif"
  },
  
  footerDate: {
    fontSize: "0.8rem",
    color: "#D4AF37",
    marginBottom: "0.5rem"
  },
  
  footerHashtag: {
    fontSize: "0.8rem",
    opacity: 0.7,
    marginBottom: "1rem"
  },
  
  copyright: {
    fontSize: "0.7rem",
    opacity: 0.5
  }
};

// Add hover effects
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  .navLink:hover {
    color: #D4AF37 !important;
  }
  
  .mapLink:hover {
    color: #ffffff !important;
  }
  
  .submitButton:hover {
    background: #c4a030;
    transform: translateY(-2px);
  }
  
  @media (max-width: 768px) {
    .navLinks {
      gap: 1rem;
    }
    .navLink {
      font-size: 0.7rem;
    }
    .twoColumnGrid, .dresscodeGrid, .rsvpGrid {
      grid-template-columns: 1fr;
    }
    .mapContainer {
      height: 250px;
    }
    .orderItem {
      flex-direction: column;
      gap: 0.25rem;
    }
    .scheduleItem {
      flex-direction: column;
    }
    .scheduleTime {
      margin-bottom: 0.25rem;
    }
  }
`;
document.head.appendChild(styleSheet);

export default WeddingWebsite;