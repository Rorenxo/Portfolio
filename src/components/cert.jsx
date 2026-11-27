import { FiExternalLink, FiAward } from 'react-icons/fi';
import Button from './button';

const CertificateCard = ({ title, issuer, date, description, image, credentialUrl }) => {
  const hasCredentialUrl = Boolean(credentialUrl && credentialUrl !== '#');

  return (
    <div className="rounded-2xl theme-card border overflow-hidden hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="px-6 pt-6 pb-4 theme-card-muted border-b border-[var(--theme-border)] flex items-center justify-between gap-3">
        {image ? (
          <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1.5 flex items-center justify-center shrink-0 shadow-sm">
            <img
              src={image}
              alt={`${issuer} logo`}
              className="w-full h-full object-contain"
            />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-xl theme-accent-bg border flex items-center justify-center text-xl shrink-0">
            <FiAward aria-hidden="true" />
          </div>
        )}
        <span className="inline-flex items-center gap-1.5 bg-sky-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          {issuer}
        </span>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-bold theme-heading mb-1">{title}</h3>
        <span className="text-xs font-medium theme-accent mb-3">{date}</span>
        <p className="theme-copy text-sm leading-relaxed mb-6 flex-grow">
          {description}
        </p>
        {hasCredentialUrl ? (
          <Button href={credentialUrl} variant="outline" icon={FiExternalLink} className="w-full text-xs py-2.5">
            View Certificate
          </Button>
        ) : (
          <Button disabled variant="outline" icon={FiAward} className="w-full text-xs py-2.5">
            Verification Link Unavailable
          </Button>
        )}
      </div>
    </div>
  );
};

export default CertificateCard;
