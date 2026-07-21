import { FiExternalLink, FiAward } from 'react-icons/fi';
import Button from './button';

const CertificateCard = ({ title, issuer, date, description, image, credentialUrl }) => {
  return (
    <div className="rounded-2xl theme-card border overflow-hidden hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative h-48 theme-card-muted overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute top-3 right-3 bg-sky-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
          <FiAward /> {issuer}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-bold theme-heading mb-1">{title}</h3>
        <span className="text-xs font-medium theme-accent mb-3">{date}</span>
        <p className="theme-copy text-sm leading-relaxed mb-6 flex-grow">
          {description}
        </p>
        <Button href={credentialUrl} variant="outline" icon={FiExternalLink} className="w-full text-xs py-2.5">
          Verify Credential
        </Button>
      </div>
    </div>
  );
};

export default CertificateCard;
