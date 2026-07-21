import { useState, useEffect } from 'react';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiFacebook, FiSend } from 'react-icons/fi';
import { FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';

const contactEmail = 'lingadlourence06@gmail.com';

const Contact = () => {
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [bannerVisible, setBannerVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState('/psd.png');

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('sending');
    setStatusMessage('');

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
        throw new Error('Message failed to send.');
      }

      form.reset();
      setStatus('success');
      setStatusMessage('Message sent successfully. Thank you for reaching out!');
      setBannerVisible(true);

      // auto-hide banner with fade after 3s
      setTimeout(() => setBannerVisible(false), 3000);
      setTimeout(() => {
        setStatus('idle');
        setStatusMessage('');
      }, 3500);
    } catch {
      setStatus('error');
      setStatusMessage('Sorry, the message was not sent. Please email me directly instead.');
    }
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Get In Touch</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Interested in working together or discussing potential opportunities? Feel free to reach out directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center text-xl">
                <FiMail />
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Email Address</span>
                <a href={`mailto:${contactEmail}`} className="text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-sky-600">
                  {contactEmail}
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center text-xl">
                <FiPhone />
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Phone Number</span>
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">+63 951 3164 112</span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-sm">
              <span className="text-xs text-slate-400 block mb-3">Connect on Social Platforms</span>
              <div className="flex flex-row-5 gap-8">
                <a href="https://www.linkedin.com/in/john-lourence-lingad-99305938b/" target="_blank" rel="noreferrer" className="p-3 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-sky-600 hover:text-white transition-colors">
                  <FiLinkedin size={18} />
                </a>
                <a href="https://github.com/Rorenxo" target="_blank" rel="noreferrer" className="p-3 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-sky-600 hover:text-white transition-colors">
                  <FiGithub size={18} />
                </a>
                <a href="https://www.facebook.com/lorenxo.lingad" target="_blank" rel="noreferrer" className="p-3 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-sky-600 hover:text-white transition-colors">
                  <FiFacebook size={18} />
                </a>
                <button type="button" onClick={() => { setModalImage('/psd.png'); setModalOpen(true); }} className="p-3 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-sky-600 hover:text-white transition-colors" aria-label="Telegram">
                  <FaTelegramPlane size={18} />
                </button>
                <button type="button" onClick={() => { setModalImage('/wattsapp.jpg'); setModalOpen(true); }} className="p-3 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-sky-600 hover:text-white transition-colors" aria-label="WhatsApp">
                  <FaWhatsapp size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-md space-y-6">
              {statusMessage && (
                <div
                  className={`rounded-xl border px-4 py-3 text-sm font-medium transition-opacity duration-500 ${
                    bannerVisible ? 'opacity-100' : 'opacity-0'
                  } ${
                    status === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300'
                  }`}
                  role="status"
                >
                  {statusMessage}
                </div>
              )}

              <input type="hidden" name="_subject" value="New portfolio message" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Your Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Your Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Message</label>
                <textarea
                  rows="4"
                  name="message"
                  placeholder="Type your message here..."
                  required
                  className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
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

            {/* Telegram QR modal */}
            {modalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center">
                <div className="absolute inset-0 bg-black/50" onClick={() => setModalOpen(false)} />
                <div className="relative bg-white dark:bg-slate-800 rounded-lg p-6 max-w-sm w-full shadow-lg z-10">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="absolute top-3 right-3 rounded-md text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 p-1"
                    aria-label="Close QR"
                  >
                    ×
                  </button>
                  <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">QR Code</h3>
                  <img src={modalImage} alt="QR code" className="w-full h-auto rounded-md" />
                </div>
              </div>
            )}

          </div>

      </div>
    </section>
  );
};

export default Contact;
