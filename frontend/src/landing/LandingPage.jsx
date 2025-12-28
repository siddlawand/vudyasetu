import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../landing/Navbar";
import "./LandingPage.css";

import donorFinancial from "../assets/features/donor_financial_aid.jpg";
import hero from "../assets/hero.jpg";

import child1 from "../assets/children/child1.jpg";
import child2 from "../assets/children/child2.jpg";
import child3 from "../assets/children/child3.jpg";

import student from "../assets/children/student.png";
import parent from "../assets/children/parent.png";
import rularstu from "../assets/children/rularstu.png";
import indiaMap from "../assets/children/india-map.png";
import donorBg from "../assets/children/donor-bg.png";


import { FaSearch, FaChevronDown } from "react-icons/fa";

/* ================= FAQ ================= */

const faqCategories = ["All", "Students", "Donors", "Platform"];

const faqData = [
  { category: "Students", q: "Who can apply for student support?", a: "Students from low-income backgrounds with required documents." },
  { category: "Students", q: "How long does verification take?", a: "Verification takes 24–48 hours." },
  { category: "Donors", q: "How do donors support students?", a: "Donors browse verified student profiles and support securely." },
  { category: "Donors", q: "Is support transparent?", a: "Yes. Donors track usage through dashboards." },
  { category: "Platform", q: "Is Vidyasetu free?", a: "Yes, free for all students." },
  { category: "Platform", q: "Is information verified?", a: "Every profile undergoes full verification." }
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredFaq = faqData.filter(
    (item) =>
      (activeCategory === "All" || item.category === activeCategory) &&
      item.q.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="faq-wrapper fade-up">
      <h2 className="faq-title">Frequently Asked Questions</h2>

      <div className="faq-search">
        <FaSearch />
        <input
          type="text"
          placeholder="Search questions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="faq-filters">
        {faqCategories.map((cat, i) => (
          <button
            key={i}
            className={activeCategory === cat ? "active" : ""}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="faq-container">
        {filteredFaq.map((item, index) => (
          <div key={index} className="faq-item">
            <div
              className="faq-question"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <span>{item.q}</span>
              <FaChevronDown />
            </div>
            {openIndex === index && <div className="faq-answer">{item.a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ================= MAIN PAGE ================= */

export default function LandingPage() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("home");

  const goStudentLogin = () => navigate("/login?role=student");
  const goDonorLogin = () => navigate("/login?role=donor");
  const goStudentSignup = () => navigate("/signup?role=student");

  useEffect(() => {
    document.querySelectorAll(".fade-up").forEach(el => el.classList.add("show"));
  }, [activeSection]);

  return (
    <>
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* HOME / HERO */}
      {activeSection === "home" && (
        <>
          <section className="home-hero">
            
            {/* Floating shapes */}
            <span className="shape dot"></span>
            <span className="shape dot small"></span>
            <span className="shape triangle"></span>
            <span className="shape triangle small"></span>

            <div className="home-container">

              {/* LEFT CONTENT */}
              <div className="home-text fade-left">
                <h1>
                  Every Student Deserves <br />
                  <span>Hope at VidyaSetu</span>
                </h1>

                <p>
                  We believe no student should give up on education due to financial
                  hardship. VidyaSetu connects deserving students with donors who
                  believe in their dreams.
                </p>

                <button className="home-btn" onClick={goStudentLogin}>
                  Explore Opportunities
                </button>
              </div>

              {/* RIGHT IMAGE */}
              <div className="home-image fade-right">
                <div className="image-circle">
                  <img src={child1} alt="Students learning together" />
                </div>
              </div>

            </div>
          </section>

          {/* INFO IMAGE CARDS */}
          <section className="info-cards fade-up">
            <div className="info-card">
              <img src={student} alt="Education challenges" />
              <div className="info-overlay">
                <h3>Education Should Not Stop</h3>
                <p>
                  Thousands of talented students in India struggle to continue 
                  their education due to financial difficulties. 
                  VidyaSetu ensures that no student's 
                  future is limited by circumstances.
                </p>
              </div>
            </div>

            <div className="info-card">
              <img src={parent} alt="Early support" />
              <div className="info-overlay">
                <h3>Early Support Creates Lasting Impact</h3>
                <p>
                  Early financial assistance helps students stay in school, focus on learning, and build confidence for a better future
                </p>
              </div>
            </div>

            <div className="info-card">
              <img src={rularstu} alt="Early support" />
              <div className="info-overlay">
                <h3>Families Need a Trusted Bridge</h3>
                <p>
                  Parents want the best for their children. VidyaSetu connects families with verified donors through a transparent and secure platform.
                </p>
              </div>
            </div>

            <div className="info-card">
              <img src={student} alt="Early support" />
              <div className="info-overlay">
                <h3>Reaching Every Corner of India</h3>
                <p>
                  From cities to villages, VidyaSetu supports students from underserved communities by connecting them with genuine educational support
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ABOUT */}
      {/* ================= ABOUT US ================= */}
{activeSection === "about" && (
  <>
    {/* ABOUT HERO IMAGE */}
    <section className="about-hero fade-up">
      <img
        src={child3}
        alt="About VidyaSetu"
        className="about-hero-img"
      />
      <div className="about-hero-overlay">
        <h1>About VidyaSetu</h1>
      </div>
    </section>

    {/* ABOUT CONTENT + MAP */}
    <section className="about-wrapper fade-up">
      <div className="about-container">

        {/* LEFT : TEXT CONTENT */}
        <div className="about-text">
          <h2>Bridging Education & Opportunity</h2>

          <p>
            VidyaSetu means <strong>“Bridge of Knowledge.”</strong> It was created
            to ensure that no student loses an educational opportunity due to
            financial constraints or lack of access to timely support.
          </p>

          <p>
            Like a community of hope, VidyaSetu connects deserving students with
            compassionate donors who believe in the transformative power of
            education.
          </p>

          <p>
            Our platform emphasizes transparency, trust, and measurable impact,
            allowing donors to see the real difference they make while students
            focus on achieving their dreams without barriers.
          </p>
        </div>

        {/* RIGHT : INDIA MAP */}
        <div className="about-map">
          <img
            src={indiaMap}
            alt="India map with Mumbai highlighted"
            className="india-map-img"
          />

          {/* MAP PIN */}
          <span className="map-pin">Mumbai</span>
        </div>

      </div>
    </section>
  </>
)}
      {/* SERVICES */}
      {activeSection === "services" && (
        <section className="services-wrapper fade-up">
          <div className="services-header">
            <h2>Our Services</h2>
            <p>
              VidyaSetu builds a transparent and trustworthy bridge between
              students who need support and donors who want to make a real impact.
            </p>
          </div>

          <div className="services-grid">

            {/* STUDENT SUPPORT */}
            <div className="service-card">
              <img src={child1} alt="Student support" />
              <h3>Student Support</h3>
              <p>
                We help deserving students continue their education by connecting
                them with verified scholarships and compassionate donors.
              </p>
              <ul>
                <li>✔ Verified student profiles</li>
                <li>✔ Scholarship & financial aid discovery</li>
                <li>✔ Guided and simple application process</li>
              </ul>
            </div>

            {/* DONOR TRANSPARENCY */}
            <div className="service-card">
              <img src={donorFinancial} alt="Donor transparency" />
              <h3>Donor Transparency</h3>
              <p>
                Donors can confidently support students while tracking how their
                contributions create real educational impact.
              </p>
              <ul>
                <li>✔ Verified student information</li>
                <li>✔ Transparent fund usage</li>
                <li>✔ Impact and progress updates</li>
              </ul>
            </div>

            {/* SECURE PLATFORM */}
            <div className="service-card">
              <img src={child2} alt="Secure platform" />
              <h3>Secure & Trusted Platform</h3>
              <p>
                VidyaSetu ensures safety, trust, and accountability through strong
                verification and secure data handling.
              </p>
              <ul>
                <li>✔ Document verification</li>
                <li>✔ Secure data protection</li>
                <li>✔ Ethical and trusted processes</li>
              </ul>
            </div>

          </div>
        </section>
      )}

      {/* IMPACT */}
      {activeSection === "impact" && (
        <section className="impact-wrapper fade-up">
          <h2>Our Impact</h2>
          <p>2,500+ Students • ₹3.5Cr+ Support • 1,200+ Donors</p>
        </section>
      )}

      {/* STUDENTS */}
{activeSection === "students" && (
  <section className="student-wrapper fade-up">

    {/* Floating background shapes */}
    <span className="shape dot"></span>
    <span className="shape dot small"></span>
    <span className="shape triangle"></span>

    <div className="student-container">

      {/* LEFT CONTENT */}
      <div className="student-text fade-left">
        <h2>For Students</h2>
        <p className="student-sub">
          Because your education should never stop due to financial barriers.
        </p>

        <h3>Your Dreams Matter</h3>
        <p>
          Education has the power to transform lives, families, and communities.
          Yet many talented students are forced to pause their studies due to
          financial challenges beyond their control.
        </p>

        <p>
          VidyaSetu connects deserving students with verified scholarships,
          donors, and NGOs — ensuring transparent, secure, and meaningful
          educational support.
        </p>

        {/* FEATURE LIST */}
        <div className="student-features">
          <div className="s-item">✔ Verified scholarships & financial aid</div>
          <div className="s-item">✔ Simple and guided application process</div>
          <div className="s-item">✔ Safe, transparent, and trusted platform</div>
          <div className="s-item">✔ Support beyond just financial help</div>
        </div>

        <button
          className="student-btn"
          onClick={() => navigate("/login?role=student")}
        >
          Start Your Journey
        </button>
      </div>

      {/* RIGHT IMAGE */}
      <div className="student-image fade-right">
        <div className="image-card">
          <img src={child1} alt="Students learning together" />
        </div>
      </div>

    </div>

    {/* STUDENT STATS */}
    <div className="student-stats fade-up">
      <div>
        <h4>100%</h4>
        <p>Verified Support</p>
      </div>
      <div>
        <h4>Easy</h4>
        <p>Application Process</p>
      </div>
      <div>
        <h4>Trusted</h4>
        <p>Scholarships & Donors</p>
      </div>
    </div>

  </section>
)}
  
      {/* DONORS */}
{activeSection === "donors" && (
  <section
  className="donor-wrapper fade-up"
  style={{
    backgroundImage: `
      linear-gradient(
        rgba(247, 251, 255, 0.78),
        rgba(238, 244, 255, 0.78)
      ),
      url(${donorBg})
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  }}
>

    {/* ================= HEADER ================= */}
    <div className="donor-header">
      <h2>For Donors</h2>
      <p>
        VidyaSetu empowers individuals, NGOs, and organizations to support
        verified students across India through transparent and meaningful
        educational assistance.
      </p>
    </div>

    {/* ================= MAIN CONTENT ================= */}
    <div className="donor-content">

      {/* LEFT TEXT */}
      <div className="donor-text fade-left">
        <h3>Be the Bridge to Education</h3>

        <p>
          Across India, thousands of talented students are forced to pause
          or discontinue their education due to financial hardship.
          VidyaSetu connects donors directly with verified student needs,
          ensuring that support reaches the right place at the right time.
        </p>

        <ul className="donor-features">
          <li>✔ Verified student profiles and documents</li>
          <li>✔ Purpose-driven education support</li>
          <li>✔ Transparent fund utilization</li>
          <li>✔ Academic progress and impact tracking</li>
        </ul>

        <button className="donor-btn" onClick={goDonorLogin}>
          Support a Student
        </button>
      </div>

      {/* RIGHT IMAGE */}
      <div className="donor-image fade-right">
        <img src={donorFinancial} alt="Donor supporting education" />
      </div>

    </div>

    {/* ================= STUDENT STORIES ================= */}
    <div className="story-section fade-up">
      <h3>Student Stories</h3>
      <p className="story-sub">
        Real students. Real challenges. Real impact made possible by donors.
      </p>

      <div className="story-grid">

        <div className="story-card">
          <img src={child1} alt="Ramesh student" />
          <h4>Ramesh – Class 11</h4>
          <p>
            A bright student from rural Maharashtra struggling to afford
            exam fees and textbooks.
          </p>
          <span>Needs: Exam fees & books</span>
        </div>

        <div className="story-card">
          <img src={child2} alt="Priya student" />
          <h4>Priya – B.Sc Student</h4>
          <p>
            A first-generation learner determined to complete her degree
            despite limited family income.
          </p>
          <span>Needs: Semester fees</span>
        </div>

        <div className="story-card">
          <img src={child3} alt="Akash student" />
          <h4>Akash – Diploma Student</h4>
          <p>
            Passionate about engineering but lacks access to essential
            digital learning resources.
          </p>
          <span>Needs: Laptop & internet</span>
        </div>

      </div>
    </div>

    {/* ================= IMPACT TIMELINE ================= */}
    <div className="timeline-section fade-up">
      <h3>Your Impact Journey</h3>
      <p className="timeline-sub">
        From verification to graduation — see how your support makes a
        lasting difference.
      </p>

      <div className="timeline">

        <div className="timeline-step completed">
          <span>✔</span>
          <p>Student Verified</p>
        </div>

        <div className="timeline-step completed">
          <span>✔</span>
          <p>Funds Allocated</p>
        </div>

        <div className="timeline-step active">
          <span>⏳</span>
          <p>Education Support</p>
        </div>

        <div className="timeline-step">
          <span>🎓</span>
          <p>Academic Progress</p>
        </div>

        <div className="timeline-step">
          <span>⭐</span>
          <p>Milestone Achieved</p>
        </div>

      </div>
    </div>

  </section>
)}



     {/* APPLY */}
{activeSection === "apply" && (
  <section className="apply-wrapper fade-up">

    {/* floating shapes */}
    <span className="apply-dot"></span>
    <span className="apply-triangle"></span>

    <div className="apply-layout">

      {/* LEFT SIDE */}
      <div className="apply-left">
        <h2>
          Apply for <span>Educational<br />Support</span>
        </h2>

        <p className="apply-desc">
          VidyaSetu helps deserving students across India continue their
          education through verified scholarships and compassionate donors.
        </p>

        <ul className="apply-list">
          <li>✔ 100% Free & Secure Application</li>
          <li>✔ Verified Scholarships & Donors</li>
          <li>✔ Open for School, College & Higher Education</li>
          <li>✔ Support for Rural & Low-Income Students</li>
        </ul>

        {/* STEPS */}
        <div className="apply-steps">
          <div className="apply-step">
            <span>1</span>
            <p>Submit Application</p>
          </div>
          <div className="apply-step">
            <span>2</span>
            <p>Profile Verification</p>
          </div>
          <div className="apply-step">
            <span>3</span>
            <p>Get Education Support</p>
          </div>
        </div>

        <button className="apply-btn" onClick={goStudentSignup}>
          Apply in 5 Minutes
        </button>

        <small className="apply-note">
          * No application fees • Transparent process • Trusted platform
        </small>
      </div>

      {/* RIGHT IMAGE */}
      <div className="apply-right">
        <img src={child1} alt="Students learning together" />
      </div>

    </div>
  </section>
)}

      {/* FAQ */}
      {activeSection === "faq" && <FAQSection />}
      
    </>
  );
}