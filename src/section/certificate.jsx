import CertificateCard from '../components/cert';
import { certificates } from '../data/certificate';

const Certificates = () => {
  return (
    <section id="certificates" className="py-20 theme-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold theme-heading mb-4">Certificates &amp; Credentials</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="theme-copy leading-relaxed">
            Verified certifications validating technical expertise in Computer Systems Servicing, Cybersecurity fundamentals, and Cisco Network Infrastructure.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8" target="_blank" rel="noreferrer">
          {certificates.map((cert) => (
            <CertificateCard key={cert.id} {...cert} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certificates;
