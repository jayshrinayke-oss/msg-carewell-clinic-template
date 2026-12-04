import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p>We are here to help you with your healthcare needs.</p>

      <div className="contact-grid">
        <section>
          <h2>Get in Touch</h2>
          <p>📍 Address: CareWell Clinic, Bhopal, Madhya Pradesh</p>
          <p>📞 Phone: +91 9876543210</p>
          <p>✉️ Email: carewellclinic@example.com</p>
        </section>

        <section>
          <h2>Clinic Hours</h2>
          <p>Monday – Saturday: 9:00 AM – 6:00 PM</p>
          <p>Sunday: Closed</p>
          <p>Emergency support available 24/7.</p>
        </section>
      </div>
      <section className="contact-map">
  <h2>Find Our Clinic</h2>

  <iframe
    title="CareWell Clinic Location"
    src="https://www.google.com/maps?q=Bhopal,Madhya%20Pradesh&output=embed"
    width="100%"
    height="350"
    style={{ border: 0, borderRadius: "12px" }}
    loading="lazy"
    allowFullScreen
  ></iframe>
</section>
    </div>
  );
}

export default Contact;