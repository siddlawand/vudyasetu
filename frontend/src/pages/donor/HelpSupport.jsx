import React, { useEffect, useMemo, useState } from "react";
import {
  FiSearch,
  FiChevronDown,
  FiChevronUp,
  FiPaperclip,
  FiPlusCircle,
  FiX,
} from "react-icons/fi";
import ".//HelpSupport.css"; // SAME CSS AS STUDENT

const STORAGE_KEY = "vidyasetu_donor_requests_v1";

const DONOR_FAQS = [
  {
    id: 1,
    q: "How can I get a tax receipt for my donation?",
    a: "Submit a receipt request with donation reference. Receipt is emailed within 3 working days.",
  },
  {
    id: 2,
    q: "My donation does not appear in the dashboard.",
    a: "Attach payment proof (UTR/screenshot). Our team will verify and update.",
  },
  {
    id: 3,
    q: "Can I request a refund?",
    a: "Refunds are allowed only for duplicate or failed transactions after verification.",
  },
  {
    id: 4,
    q: "How can I apply for CSR partnership?",
    a: "Choose CSR / Partnership in the request form and our team will contact you.",
  },
];

export default function HelpSupportDonor() {
  const [query, setQuery] = useState("");
  const [openFaq, setOpenFaq] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [drawerTicket, setDrawerTicket] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    donationRef: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setTickets(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  }, [tickets]);

  const filteredFaqs = useMemo(() => {
    if (!query) return DONOR_FAQS;
    return DONOR_FAQS.filter(
      (f) =>
        f.q.toLowerCase().includes(query.toLowerCase()) ||
        f.a.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    setSuccess("");

    if (!validate()) return;

    const newTicket = {
      id: "DNR-" + Date.now().toString().slice(-6),
      ...form,
      status: "Open",
      createdAt: new Date().toISOString(),
    };

    setTickets([newTicket, ...tickets]);
    setForm({
      name: "",
      email: "",
      donationRef: "",
      subject: "",
      message: "",
    });
    setErrors({});
    setSuccess("Your request has been submitted successfully.");
  }

  return (
    <div className="hs-wrapper improved centered">
      <main className="hs-main">
        <header className="hs-header">
          <h2 className="hs-page-title">Donor Help & Support</h2>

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

        <section className="hs-grid">
          {/* FAQs */}
          <div className="faqs-column">
            <h3>Top FAQs for Donors</h3>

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
                placeholder="Donation Reference (optional)"
                value={form.donationRef}
                onChange={(e) =>
                  setForm({ ...form, donationRef: e.target.value })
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
                <FiPaperclip /> Attach proof
                <input type="file" hidden />
              </label>

              <button className="btn primary">
                <FiPlusCircle /> Submit Request
              </button>

              {success && <div className="success">{success}</div>}
            </form>

            {/* EXACTLY LIKE STUDENT */}
            <div className="tickets-list-card">
              <h4>My Submitted Requests</h4>

              {tickets.length === 0 ? (
                <div className="muted">No requests submitted yet.</div>
              ) : (
                tickets.map((t) => (
                  <button
                    key={t.id}
                    className="ticket-link"
                    onClick={() => setDrawerTicket(t)}
                  >
                    <div className="t-sub">{t.subject}</div>
                    <div className="meta small muted">
                      {t.id} • {t.status}
                    </div>
                  </button>
                ))
              )}
            </div>

            <div className="contact-short">
              <div>Helpline: +91 11 2222 3333</div>
              <div>Email: donorsupport@vidyasetu.gov.in</div>
            </div>
          </aside>
        </section>
      </main>

      {/* Drawer */}
      {drawerTicket && (
        <div className="drawer">
          <div className="drawer-inner">
            <header className="drawer-header">
              <h3>{drawerTicket.subject}</h3>
              <button onClick={() => setDrawerTicket(null)}>
                <FiX />
              </button>
            </header>

            <p>{drawerTicket.message}</p>
          </div>
          <div
            className="drawer-backdrop"
            onClick={() => setDrawerTicket(null)}
          />
        </div>
      )}
    </div>
  );
}
