import Link from "next/link";
import { Mail, Phone, MapPin, PhoneCall } from "lucide-react";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Company Brief & Logo */}
          <div className={styles.about}>
            <Link href="/" className={styles.logo}>
              <Image
                src="/logo.png"
                alt="Voler Cloud"
                width={108}
                height={40}
                className={styles.logoImage}
              />
            </Link>
            <p className={styles.briefText}>
              Somos o seu parceiro especialista Google Cloud. Ajudamos sua empresa a migrar, otimizar e inovar usando a melhor tecnologia de nuvem e inteligência artificial do mercado.
            </p>
            <div className={styles.socials}>
              <a
                href="https://www.linkedin.com/company/voler-cloud"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a
                href="https://www.instagram.com/volercloud/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.linksSection}>
            <h4 className={styles.sectionTitle}>Navegação</h4>
            <ul className={styles.links}>
              <li>
                <Link href="/">Início</Link>
              </li>
              <li>
                <Link href="/sobre">Sobre Nós</Link>
              </li>
              <li>
                <Link href="/servicos">Serviços</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div className={styles.linksSection}>
            <h4 className={styles.sectionTitle}>Soluções</h4>
            <ul className={styles.links}>
              <li>
                <Link href="/servicos#google-cloud">Google Cloud (GCP)</Link>
              </li>
              <li>
                <Link href="/servicos#google-workspace">Google Workspace</Link>
              </li>
              <li>
                <Link href="/servicos#gemini-enterprise">Gemini Enterprise</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className={styles.contact}>
            <h4 className={styles.sectionTitle}>Contato & Suporte</h4>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <MapPin className={styles.contactIcon} size={18} />
                <span>Av. Brigadeiro Faria Lima, São Paulo - SP</span>
              </li>
              <li className={styles.contactItem}>
                <Phone className={styles.contactIcon} size={18} />
                <a
                  href="https://wa.me/5511958033100?text=Olá, gostaria de saber mais sobre as soluções da Voler Cloud."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +55 (11) 95803-3100 (WhatsApp)
                </a>
              </li>
              <li className={styles.contactItem}>
                <Mail className={styles.contactIcon} size={18} />
                <a href="mailto:contato@volercloud.com">contato@volercloud.com</a>
              </li>
            </ul>
            <div className={styles.ctaWrapper}>
              <a
                href="https://wa.me/5511958033100?text=Olá, gostaria de falar com um especialista sobre soluções Google Cloud."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta"
                style={{ width: "100%", padding: "0.75rem 1rem", fontSize: "0.85rem" }}
              >
                <PhoneCall size={16} style={{ marginRight: "0.5rem" }} />
                Fale Conosco
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <div className={styles.legalInfo}>
            <span>CNPJ: 61.260.572/0001-02</span>
            <span className={styles.separator}>|</span>
            <span>Voler Cloud Ltda.</span>
          </div>
          <p className={styles.copyright}>
            &copy; {currentYear} Voler Cloud. Todos os direitos reservados. Parceiro Google Cloud.
          </p>
        </div>
      </div>
    </footer>
  );
}
