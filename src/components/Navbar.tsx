"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall } from "lucide-react";
import Image from "next/image";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check in case they refresh while scrolled
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const navLinks = [
    { label: "Início", path: "/" },
    { label: "Sobre Nós", path: "/sobre" },
    { label: "Serviços", path: "/servicos" },
    { label: "Blog", path: "/blog" },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : styles.absolute} ${
        mobileMenuOpen ? styles.menuOpen : ""
      }`}
    >
      <div className={styles.container}>
        {/* Brand Logo */}
        <Link href="/" className={styles.logo} onClick={handleLinkClick}>
          <Image
            src="/logo.png"
            alt="Voler Cloud"
            width={108}
            height={40}
            priority
            className={styles.logoImage}
          />
        </Link>

        {/* Desktop Links */}
        <ul className={styles.navLinks}>
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <li key={link.path}>
                <Link
                  href={link.path}
                  className={`${styles.link} ${isActive ? styles.active : ""}`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA Button */}
        <div className={styles.navCta}>
          <a
            href="https://wa.me/5511958033100?text=Olá, gostaria de falar com um especialista sobre soluções Google Cloud."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta"
            style={{ padding: "0.6rem 1.2rem", fontSize: "0.8rem" }}
          >
            <PhoneCall size={14} style={{ marginRight: "0.5rem" }} />
            Fale Conosco
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={styles.mobileMenuBtn}
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={styles.mobileDrawer}>
          <ul className={styles.mobileLinks}>
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className={`${styles.mobileLink} ${isActive ? styles.mobileActive : ""}`}
                    onClick={handleLinkClick}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className={styles.mobileCtaItem}>
              <a
                href="https://wa.me/5511958033100?text=Olá, gostaria de falar com um especialista sobre soluções Google Cloud."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta"
                onClick={handleLinkClick}
              >
                <PhoneCall size={16} style={{ marginRight: "0.5rem" }} />
                Fale Conosco
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
