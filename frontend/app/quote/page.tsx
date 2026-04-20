"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

const API_URL = "http://localhost:3000";

interface Vendor {
  id: number;
  name: string;
  phone: string;
  city: string;
}

export default function QuotePage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    event_type: "wedding",
    guest_count: "",
    budget: "",
    city: "Kolkata",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "connecting" | "done" | "no-vendors"
  >("idle");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus("submitting");

    try {
      const payload = {
        name: form.name,
        phone: form.phone,
        event_type: form.event_type,
        guest_count: Number(form.guest_count),
        budget: form.budget ? Number(form.budget) : undefined,
        city: form.city,
      };

      // 1. Create lead
      const res = await fetch(`${API_URL}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to submit");

      // 2. Fetch vendors for this city
      const vendorsRes = await fetch(
        `${API_URL}/vendors?city=${encodeURIComponent(form.city)}`
      );
      const vendors: Vendor[] = await vendorsRes.json();

      if (vendors.length === 0) {
        setStatus("no-vendors");
        setLoading(false);
        return;
      }

      // 3. Build WhatsApp message
      setStatus("connecting");
      const budgetText = form.budget ? `₹${form.budget}` : "Not specified";
      const message = `Hi, I need ${form.event_type} service in ${form.city}. Guests: ${form.guest_count}, Budget: ${budgetText}`;
      const encodedMessage = encodeURIComponent(message);

      // 4. Open WhatsApp for each vendor (with small delay to avoid popup blocking)
      vendors.forEach((v, i) => {
        setTimeout(() => {
          window.open(
            `https://wa.me/${v.phone}?text=${encodedMessage}`,
            `_blank_${i}`
          );
        }, i * 600);
      });

      setStatus("done");
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
      setStatus("idle");
    } finally {
      setLoading(false);
    }
  }

  // ─── Status overlay ───
  if (status === "connecting" || status === "done") {
    return (
      <div className="container">
        <div className="form-page">
          <div className="status-card">
            <span className="status-icon">🚀</span>
            <h2>Connecting you to vendors...</h2>
            <p>
              WhatsApp tabs are opening for each vendor in your city. Please
              allow pop-ups if prompted.
            </p>
            <Link href="/">
              <button className="btn btn-secondary" style={{ marginTop: 20 }}>
                ← Back to Home
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (status === "no-vendors") {
    return (
      <div className="container">
        <div className="form-page">
          <div className="status-card">
            <span className="status-icon">😔</span>
            <h2>No vendors found</h2>
            <p>
              We don't have any active vendors in <strong>{form.city}</strong>{" "}
              yet. We've saved your request and will get back to you soon!
            </p>
            <Link href="/">
              <button className="btn btn-primary" style={{ marginTop: 20 }}>
                ← Back to Home
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ─── Form ───
  return (
    <div className="container">
      <div className="form-page">
        <div className="form-header">
          <Link href="/" className="back-link">
            ← Back to Home
          </Link>
          <h2>Get Your Instant Quote</h2>
          <p>Fill in the details and we'll connect you right away</p>
        </div>

        <form className="form-card" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="e.g. Rahul Sharma"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="e.g. 9876543210"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="event_type">Event Type</label>
            <select
              id="event_type"
              name="event_type"
              value={form.event_type}
              onChange={handleChange}
              required
            >
              <option value="wedding">Wedding</option>
              <option value="birthday">Birthday</option>
              <option value="puja">Puja</option>
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="guest_count">Guest Count</label>
              <input
                type="number"
                id="guest_count"
                name="guest_count"
                placeholder="e.g. 200"
                value={form.guest_count}
                onChange={handleChange}
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="budget">Budget (₹)</label>
              <input
                type="number"
                id="budget"
                name="budget"
                placeholder="Optional"
                value={form.budget}
                onChange={handleChange}
                min="0"
              />
              <span className="form-note">Leave blank if unsure</span>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              name="city"
              value={form.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-submit">
            <button
              type="submit"
              className="btn btn-primary"
              id="submit-quote-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner" />{" "}
                  {status === "submitting"
                    ? "Submitting..."
                    : "Finding vendors..."}
                </>
              ) : (
                "Submit & Connect on WhatsApp →"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
