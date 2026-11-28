import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiFacebook, FiSend, FiX, FiCheckCircle, FiAlertCircle, FiLoader } from 'react-icons/fi';
import { FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';

const contactEmail = 'lingadlourence06@gmail.com';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [bannerVisible, setBannerVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState({ title: '', image: '', desc: '' });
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    clearTimers();
    setStatus('sending');
    setStatusMessage('');
    setBannerVisible(false);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            template_params: {
              from_name: formData.name,
              reply_to: formData.email,
              user_email: formData.email,
              message: formData.message,
              to_name: 'John Lourence',
            },
          }),
        });

        if (!response.ok) {
          const errText = await response.text();
          console.error('EmailJS Error:', response.status, errText);
          throw new Error(`EmailJS error (${response.status}): ${errText}`);
        }
      } else {
        const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
            _subject: `Portfolio Message from ${formData.name}`,
            _captcha: 'false',
          }),
        });

        const result = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(result?.message || `Form submission failed with status ${response.status}`);
        }
        if (result && result.success === 'false') {
          if (result.message && result.message.toLowerCase().includes('activation')) {
            setStatus('error');
            setStatusMessage("Form activation required: Check lingadlourence06@gmail.com and click 'Activate Form' to enable messages.");
            setBannerVisible(true);
            return;
          }
          throw new Error(result.message || 'Form submission unverified.');
        }
      }

      setFormData({ name: '', email: '', message: '' });
      setStatus('success');
      setStatusMessage('Message sent successfully! Thank you for reaching out.');
      setBannerVisible(true);

      const fadeId = setTimeout(() => setBannerVisible(false), 5000);
      const resetId = setTimeout(() => {
        setStatus('idle');
        setStatusMessage('');
      }, 5500);
      timersRef.current.push(fadeId, resetId);
    } catch (err) {
      console.error('Contact Form Send Failed:', err);
      setStatus('error');
      const msg = err.message && !err.message.includes('fetch failed') && !err.message.includes('NetworkError')
        ? err.message
        : `Sorry, the message could not be sent. Please email ${contactEmail} directly.`;
      setStatusMessage(msg);
      setBannerVisible(true);
    }
  };

  const openQrModal = (title, image, desc) => {
    setModalData({ title, image, desc });
    setModalOpen(true);
  };

  return (
    <section id="contact" className="py-24 theme-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 flex flex-col justify-start text-center lg:text-left items-center lg:items-start">
            <div className="flex items-center justify-center lg:justify-start gap-3.5 mb-3">
              <img
                src="/head.png"
                alt="Lorenzo"
                className="w-12 h-12 sm:w-14 sm:h-14 object-cover p-0.5"
              />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 block">
                Get in Touch
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold theme-heading leading-tight mb-4">
              Let's <span className="text-sky-600 dark:text-sky-400">Connect</span>
            </h2>

            <p className="theme-copy leading-relaxed text-sm sm:text-base mb-8 max-w-lg lg:max-w-none">
              Have a question, project idea, or opportunity in mind? I'd love to hear from you! Feel free to reach out for collaborations, professional opportunities, or just to connect.
            </p>
            <div className="space-y-3 mb-8 w-fit mx-auto lg:mx-0 flex flex-col items-start">
              <div className="flex items-center gap-3 text-sm theme-copy">
                <div className="w-8 h-8 rounded-lg theme-card-muted border border-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <FiMail size={15} />
                </div>
                <a href={`mailto:${contactEmail}`} className="font-medium hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                  {contactEmail}
                </a>
              </div>

              <div className="flex items-center gap-3 text-sm theme-copy">
                <div className="w-8 h-8 rounded-lg theme-card-muted border border-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <FiPhone size={15} />
                </div>
                <a href="tel:+639513164112" className="font-medium hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                  +63 951 3164 112
                </a>
              </div>
            </div>
            <div className="w-full flex flex-col items-center lg:items-start">
              <span className="text-xs uppercase font-bold tracking-wider theme-heading block mb-3.5">
                Connect on my Social Platforms :
              </span>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href="https://www.linkedin.com/in/john-lourence-lingad-99305938b/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="w-10 h-10 rounded-full theme-card-muted border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 transition-all duration-200 hover:border-sky-500 hover:text-sky-600 dark:hover:border-sky-400 dark:hover:text-sky-400 hover:shadow-sm hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <FiLinkedin size={17} aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/Rorenxo"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="w-10 h-10 rounded-full theme-card-muted border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 transition-all duration-200 hover:border-sky-500 hover:text-sky-600 dark:hover:border-sky-400 dark:hover:text-sky-400 hover:shadow-sm hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <FiGithub size={17} aria-hidden="true" />
                </a>
                <a
                  href="https://www.facebook.com/lorenxo.lingad"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook profile"
                  className="w-10 h-10 rounded-full theme-card-muted border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 transition-all duration-200 hover:border-sky-500 hover:text-sky-600 dark:hover:border-sky-400 dark:hover:text-sky-400 hover:shadow-sm hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <FiFacebook size={17} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => openQrModal('Telegram QR Code', '/psd.png', 'Scan to chat on Telegram')}
                  className="w-10 h-10 rounded-full theme-card-muted border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 transition-all duration-200 hover:border-sky-500 hover:text-sky-600 dark:hover:border-sky-400 dark:hover:text-sky-400 hover:shadow-sm hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
                  aria-label="View Telegram QR code"
                >
                  <FaTelegramPlane size={17} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openQrModal('WhatsApp QR Code', '/wattsapp.jpg', 'Scan to chat on WhatsApp')}
                  className="w-10 h-10 rounded-full theme-card-muted border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 transition-all duration-200 hover:border-sky-500 hover:text-sky-600 dark:hover:border-sky-400 dark:hover:text-sky-400 hover:shadow-sm hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
                  aria-label="View WhatsApp QR code"
                >
                  <FaWhatsapp size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-2xl theme-card border shadow-lg space-y-5">
              <AnimatePresence mode="wait">
                {bannerVisible && statusMessage && (
                  <motion.div
                    key={status}
                    initial={{ opacity: 0, y: -10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium shadow-sm backdrop-blur-sm ${
                      status === 'success'
                        ? 'border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
                        : 'border-rose-500/25 bg-rose-50/70 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200'
                    }`}
                    role={status === 'error' ? 'alert' : 'status'}
                    aria-live="polite"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                          status === 'success'
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {status === 'success' ? (
                          <FiCheckCircle size={15} aria-hidden="true" />
                        ) : (
                          <FiAlertCircle size={15} aria-hidden="true" />
                        )}
                      </div>
                      <span className="leading-snug truncate sm:whitespace-normal">{statusMessage}</span>
                    </div>
                    <button
                      type="button"
                      onClick={dismissBanner}
                      aria-label="Dismiss notification"
                      className="shrink-0 rounded-lg p-1 text-current opacity-60 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      <FiX size={15} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold theme-copy uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full px-4 py-3.5 rounded-xl theme-field border transition-all duration-200 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold theme-copy uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your Email address"
                    required
                    className="w-full px-4 py-3.5 rounded-xl theme-field border transition-all duration-200 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold theme-copy uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message here..."
                    required
                    className="w-full px-4 py-3.5 rounded-xl theme-field border transition-all duration-200 resize-none focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-6 py-3.5 font-semibold text-white shadow-md transition-all duration-200 hover:from-sky-500 hover:to-blue-500 hover:shadow-lg active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-75 cursor-pointer"
              >
                {status === 'sending' ? (
                  <FiLoader className="text-lg animate-spin" aria-hidden="true" />
                ) : (
                  <FiSend className="text-lg" aria-hidden="true" />
                )}
                <span>{status === 'sending' ? 'Sending Message...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
          {modalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="qr-modal-title">
              <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity" onClick={() => setModalOpen(false)} />
              <div className="relative theme-card border rounded-2xl p-6 max-w-sm w-full shadow-2xl z-10 text-center animate-in fade-in zoom-in-95 duration-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="absolute top-4 right-4 rounded-lg theme-copy hover:bg-slate-500/10 p-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-pointer"
                  aria-label="Close QR"
                >
                  <FiX size={18} />
                </button>
                <h3 id="qr-modal-title" className="text-lg font-bold mb-1 theme-heading">{modalData.title}</h3>
                {modalData.desc && <p className="text-xs theme-subtle mb-4">{modalData.desc}</p>}
                <div className="p-3 bg-white rounded-xl shadow-inner inline-block">
                  <img src={modalData.image} alt={modalData.title} className="w-64 h-auto rounded-lg mx-auto object-contain" />
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};

export default Contact;
