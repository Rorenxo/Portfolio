import { useState, useEffect, useRef } from 'react';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiFacebook, FiSend, FiX } from 'react-icons/fi';
import { FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';

const contactEmail = 'lingadlourence06@gmail.com';

const Contact = () => {
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [bannerVisible, setBannerVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState('/psd.png');
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const dismissBanner = () => {
    clearTimers();
    setBannerVisible(false);
    const id = setTimeout(() => {
      setStatus('idle');
      setStatusMessage('');
    }, 300);
    timersRef.current.push(id);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    clearTimers();
    setStatus('sending');
    setStatusMessage('');
    setBannerVisible(false);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Submission failed (${response.status})`);
      }

      form.reset();
      setStatus('success');
      setStatusMessage('Message sent successfully. Thank you for reaching out!');
      setBannerVisible(true);

      const fadeId = setTimeout(() => setBannerVisible(false), 5000);
      const resetId = setTimeout(() => {
        setStatus('idle');
        setStatusMessage('');
      }, 5500);
      timersRef.current.push(fadeId, resetId);
    } catch {
      setStatus('error');
      setStatusMessage(`Sorry, the message could not be sent. Please email ${contactEmail} directly instead.`);
      setBannerVisible(true);
    }
  };

  return (
    <section id="contact" className="py-20 theme-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold theme-heading mb-4">Get In Touch</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="theme-copy leading-relaxed">
            Interested in working together or discussing internship and entry-level opportunities? Feel free to reach out directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 max-w-5xl mx-auto">

          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl theme-card border shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl theme-accent-bg border flex items-center justify-center text-xl">
                <FiMail />
              </div>
              <div>
                <span className="text-xs theme-subtle block">Email Address</span>
                <a href={`mailto:${contactEmail}`} className="text-sm font-semibold theme-heading hover:text-sky-600 dark:hover:text-sky-400 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
                  {contactEmail}
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl theme-card border shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl theme-accent-bg border flex items-center justify-center text-xl">
                <FiPhone />
              </div>
              <div>
                <span className="text-xs theme-subtle block">Phone Number</span>
                <span className="text-sm font-semibold theme-heading">+63 951 3164 112</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl theme-card border shadow-sm">
              <span className="text-xs theme-subtle block mb-3">Connect on Social Platforms</span>
              <div className="flex flex-wrap gap-3">
                <a href="https://www.linkedin.com/in/john-lourence-lingad-99305938b/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="p-3 rounded-lg theme-card-muted border theme-heading hover:bg-sky-600 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
                  <FiLinkedin size={18} aria-hidden="true" />
                </a>
                <a href="https://github.com/Rorenxo" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="p-3 rounded-lg theme-card-muted border theme-heading hover:bg-sky-600 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
                  <FiGithub size={18} aria-hidden="true" />
                </a>
                <a href="https://www.facebook.com/lorenxo.lingad" target="_blank" rel="noreferrer" aria-label="Facebook profile" className="p-3 rounded-lg theme-card-muted border theme-heading hover:bg-sky-600 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
                  <FiFacebook size={18} aria-hidden="true" />
                </a>
                <button type="button" onClick={() => { setModalImage('/psd.png'); setModalOpen(true); }} className="p-3 rounded-lg theme-card-muted border theme-heading hover:bg-sky-600 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500" aria-label="View Telegram QR code">
                  <FaTelegramPlane size={18} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => { setModalImage('/wattsapp.jpg'); setModalOpen(true); }} className="p-3 rounded-lg theme-card-muted border theme-heading hover:bg-sky-600 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500" aria-label="View WhatsApp QR code">
                  <FaWhatsapp size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="p-8 rounded-2xl theme-card border shadow-md space-y-6">
              {statusMessage && (
                <div
                  className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-opacity duration-300 ${
                    bannerVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  } ${
                    status === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300'
                  }`}
                  role={status === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                >
                  <span>{statusMessage}</span>
                  <button
                    type="button"
                    onClick={dismissBanner}
                    aria-label="Dismiss notification"
                    className="shrink-0 rounded-md p-0.5 hover:bg-black/5 dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                  >
                    <FiX size={16} />
                  </button>
                </div>
              )}

              <input type="hidden" name="_subject" value="New portfolio message" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold theme-copy uppercase tracking-wider mb-2">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  required
                  className="w-full px-4 py-3 rounded-lg theme-field border focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold theme-copy uppercase tracking-wider mb-2">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-3 rounded-lg theme-field border focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold theme-copy uppercase tracking-wider mb-2">Message</label>
                <textarea
                  id="contact-message"
                  rows="4"
                  name="message"
                  placeholder="Type your message here..."
                  required
                  className="w-full px-4 py-3 rounded-lg theme-field border focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex w-full items-center justify-center rounded-lg border border-transparent bg-gradient-to-r from-sky-600 to-blue-700 px-6 py-3 font-medium text-white shadow-md transition-all duration-300 hover:from-sky-500 hover:to-blue-600 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 dark:focus:ring-offset-slate-950"
              >
                <FiSend className="mr-2 text-lg" />
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

            {/*  modal */}
            {modalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="qr-modal-title">
                <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
                <div className="relative theme-card border rounded-2xl p-6 max-w-sm w-full shadow-lg z-10">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="absolute top-3 right-3 rounded-md theme-copy hover:bg-sky-500/10 p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    aria-label="Close QR"
                  >
                    <FiX size={18} />
                  </button>
                  <h3 id="qr-modal-title" className="text-lg font-semibold mb-4 theme-heading">QR Code</h3>
                  <img src={modalImage} alt="Messaging QR code" className="w-full h-auto rounded-md" />
                </div>
              </div>
            )}

          </div>

      </div>
    </section>
  );
};

export default Contact;
