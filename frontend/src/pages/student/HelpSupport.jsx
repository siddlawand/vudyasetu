import React, { useEffect, useMemo, useState } from "react";
import {
  FiSearch,
  FiChevronDown,
  FiChevronUp,
  FiPaperclip,
} from "react-icons/fi";
import "./HelpSupport.css";

const STORAGE_KEY = "vidyasetu_student_tickets_v1";

const STUDENT_FAQS = [
  {
    id: 1,
    q: "How do I check which scholarships I'm eligible for?",
    a: "Login and go to All Available Schemes. Apply filters like course, category, income and year.",
  },
  {
    id: 2,
    q: "What documents should I upload?",
    a: "Aadhaar card, income certificate, caste certificate (if applicable), fee receipt and marksheets.",
  },
  {
    id: 3,
    q: "Application status shows Partial. What does it mean?",
    a: "Some documents are missing or incorrect. Edit the application and re-upload before deadline.",
  },
  {
    id: 4,
    q: "Why was my application rejected?",
    a: "Due to eligibility mismatch, invalid documents or late submission.",
  },
];

export default function HelpSupportStudent() {
  const [query, setQuery] = useState("");
  const [openFaq, setOpenFaq] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    applicationId: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setTickets(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  }, [tickets]);

  const filteredFaqs = useMemo(() => {
    if (!query) return STUDENT_FAQS;
    return STUDENT_FAQS.filter(
      (f) =>
        f.q.toLowerCase().includes(query.toLowerCase()) ||
        f.a.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  function validateForm() {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!form.email.trim()) err.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      err.email = "Enter valid email address";
    if (!form.subject.trim()) err.subject = "Subject is required";
    if (!form.message.trim()) err.message = "Message is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    setSuccess("");

    if (!validateForm()) return;

    const newTicket = {
      id: "STU-" + Date.now().toString().slice(-6),
      ...form,
      status: "Open",
      createdAt: new Date().toISOString(),
    };

    setTickets([newTicket, ...tickets]);
    setForm({
      name: "",
      email: "",
      applicationId: "",
      subject: "",
      message: "",
    });
    setErrors({});
    setSuccess("Your request has been submitted successfully.");
  }

  return (
    <div className="hs-wrapper">
      <div className="hs-main">
        <header className="hs-header">
          <h2 className="hs-page-title">Student Help & Support</h2>

          <div className="header-actions">
            <div className="search-wrap">
              <FiSearch />
              <input
                placeholder="Search FAQs"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button className="btn ghost" onClick={() => setQuery("")}>
              Clear
            </button>
          </div>
        </header>

        <div className="hs-grid">
          {/* FAQs */}
          <div className="faqs-column">
            <h3>Top FAQs</h3>
            {filteredFaqs.map((f) => (
              <div key={f.id} className="faq-item">
                <button
                  className="faq-q"
                  onClick={() => setOpenFaq(openFaq === f.id ? null : f.id)}
                >
                  {f.q}
                  {openFaq === f.id ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                {openFaq === f.id && <div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>

          {/* Contact Support */}
          <aside className="ticket-column">
            <h4>Contact Support</h4>

            <form className="ticket-form" onSubmit={submit} noValidate>
              <input
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && <div className="error">{errors.name}</div>}

              <input
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <div className="error">{errors.email}</div>}

              <input
                placeholder="Application ID (optional)"
                value={form.applicationId}
                onChange={(e) =>
                  setForm({ ...form, applicationId: e.target.value })
                }
              />

              <input
                placeholder="Subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
              {errors.subject && <div className="error">{errors.subject}</div>}

              <textarea
                placeholder="Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              {errors.message && <div className="error">{errors.message}</div>}

              <label className="attach-btn">
                <FiPaperclip /> Attach Document
                <input type="file" hidden />
              </label>

              <button className="btn primary">Submit</button>
              {success && <div className="success">{success}</div>}
            </form>

            {/* VIEW SENT REQUESTS */}
            <div className="sent-requests">
              <h4>My Submitted Requests</h4>

              {tickets.length === 0 && (
                <div className="muted">No requests submitted yet.</div>
              )}

              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="ticket-row"
                  onClick={() => setSelectedTicket(t)}
                >
                  <div className="ticket-subject">{t.subject}</div>
                  <div className="ticket-meta">
                    {new Date(t.createdAt).toLocaleDateString()} | {t.status}
                  </div>
                </div>
              ))}
            </div>

            {/* MESSAGE VIEW */}
            {selectedTicket && (
              <div className="ticket-details">
                <h4>Submitted Message</h4>
                <p><b>Subject:</b> {selectedTicket.subject}</p>
                <p><b>Message:</b></p>
                <div className="message-box">{selectedTicket.message}</div>
              </div>
            )}

            <div className="contact-short">
              <div>Helpline: +91 11 2222 3333</div>
              <div>Email: studentsupport@vidyasetu.gov.in</div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
