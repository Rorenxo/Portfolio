const Footer = () => {
  return (
    <footer className="theme-card-muted theme-copy py-12 border-t border-[var(--theme-border)]">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <a href="#home" className="text-2xl font-bold theme-heading tracking-tight">
            Lorenxo<span className="text-sky-500">.psd</span>
          </a>
          <p className="text-xs theme-subtle mt-1">
            BSIT Student • Graphic Designer • Aspiring Virtual Assistant • Web Developer • IT Support
          </p>
        </div>

        <div className="text-xs theme-subtle text-center md:text-right">
          <p>© {new Date().getFullYear()} Lorenxo. All Rights Reserved.</p>
          <p className="mt-0.5">Designed & Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
