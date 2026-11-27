const Button = ({ children, variant = 'primary', onClick, href, download, icon: Icon, className = '', disabled = false }) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950";
  const interactiveStyles = disabled
    ? "opacity-55 cursor-not-allowed"
    : "hover:shadow-xl active:scale-95";

  const variants = {
    primary: "bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 text-white border border-transparent",
    secondary: "theme-card-muted theme-heading border hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-300",
    outline: "border-2 border-sky-600 dark:border-sky-500 text-sky-700 dark:text-sky-300 hover:bg-sky-600 hover:text-white dark:hover:bg-sky-500 dark:hover:text-white",
  };

  const combinedClass = `${baseStyles} ${interactiveStyles} ${variants[variant]} ${className}`;

  if (href && !disabled) {
    const openNewTab = href.startsWith('http') || href.toLowerCase().endsWith('.pdf') || download;
    return (
      <a href={href} download={download} target={openNewTab ? "_blank" : "_self"} rel="noreferrer" className={combinedClass}>
        {Icon && <Icon className="mr-2 text-lg" />}
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} disabled={disabled} className={combinedClass}>
      {Icon && <Icon className="mr-2 text-lg" />}
      {children}
    </button>
  );
};

export default Button;
