'use client'

import Link from 'next/link'
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import styles from './Footer.module.css'


export default function Footer() {
    const handleWhatsAppClick = () => {
        window.open('https://wa.me/2348086086785', '_blank')
    }

    const handleLinkedinClick = () => {
        window.open('https://www.linkedin.com/company/mayz-studio/', '_blank')
    }

    const handleXClick = () => {
        window.open('https://x.com/themayzstudio', '_blank')
    }

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                {/* Main Footer Content */}
                <div className={styles.footerContent}>
                    {/* Brand Section */}
                    <div className={styles.brandSection}>
                        <div className={styles.logo}>
                            <h3>Crown Mega Store</h3>
                        </div>
                        <p className={styles.brandDescription}>
                            Your trusted partner for quality products at affordable prices. 
                            We bring you the best shopping experience with fast delivery and excellent customer service.
                        </p>
                        <div className={styles.socialLinks}>
                            <button 
                                className={`${styles.socialLink} ${styles.linkedin}`}
                                onClick={handleLinkedinClick}
                                title="Visit our LinkedIn"
                            >
                                <FaLinkedin size={20} />
                            </button>
                            <button 
                                className={`${styles.socialLink} ${styles.twitter}`}
                                onClick={handleXClick}
                                title="Follow us on X"
                            >
                                <FaXTwitter size={20} />
                            </button>
                            <button 
                                className={`${styles.socialLink} ${styles.whatsapp}`}
                                onClick={handleWhatsAppClick}
                                title="Chat with me on WhatsApp"
                            >
                                <FaWhatsapp size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.linksSection}>
                        <h4>Quick Links</h4>
                        <div className={styles.linksList}>
                            <Link href="/" className={styles.footerLink}>Home</Link>
                            <Link href="/products" className={styles.footerLink}>Products</Link>
                            <Link href="/contact" className={styles.footerLink}>Contact Us</Link>
                            <Link href="/cart" className={styles.footerLink}>Cart</Link>
                        </div>
                    </div>

                    {/* Customer Service */}
                    <div className={styles.linksSection}>
                        <h4>Customer Service</h4>
                        <div className={styles.linksList}>
                            <Link href="/account/orders" className={styles.footerLink}>Track Orders</Link>
                            <Link href="/contact" className={styles.footerLink}>Support</Link>
                            <a href="tel:+2348068402757" className={styles.footerLink}>Call Us</a>
                            <a href='https://mail.google.com/mail/?view=cm&fs=1&to=crownmegastore@gmail.com' target='_blank' className={styles.footerLink}>Email Us</a>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className={styles.contactSection}>
                        <h4>Get In Touch</h4>
                        <div className={styles.contactInfo}>
                            <div className={styles.contactItem}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                                </svg>
                                <span>+234 806 840 2757</span>
                            </div>
                            <div className={styles.contactItem}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                    <polyline points="22,6 12,13 2,6"/>
                                </svg>
                                <span>crownmegastore@gmail.com</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottomBar}>
                    <div className={styles.copyright}>
                        <p>&copy; {new Date().getFullYear()} Crown Mega Store. All rights reserved.</p>
                    </div>
                    <div className={styles.developer}>
                        <p>
                            Site by{' '}
                            <button 
                                className={styles.developerLink}
                                onClick={handleXClick}
                            >
                                Mayz Studio
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
