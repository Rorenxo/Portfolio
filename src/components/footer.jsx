const Footer = () => {
  return (
    <footer className="theme-card-muted theme-copy py-12 border-t border-[var(--theme-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
        <div>
          <a href="#home" className="text-2xl font-bold theme-heading tracking-tight rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
            Lorenzo<span className="theme-accent">.dev</span>
          </a>
          <p className="text-xs theme-subtle mt-1">
            BS Information Technology Student • Web Developer • UI/UX Designer • Graphic Designer
          </p>
        </div>

        <div className="text-xs theme-subtle text-center md:text-right">
          <p>© {new Date().getFullYear()} John Lourence T. Lingad. All Rights Reserved.</p>
          <p className="mt-0.5">Designed &amp; Built with React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
