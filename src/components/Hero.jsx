'use client'

import Link from 'next/link'
import styles from '../styles/hero.module.css'

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <h1 className={styles.title}>Welcome to Crown Mega Store</h1>
                <p className={styles.subtitle}>Discover Amazing Products at Unbeatable Prices</p>
                <Link href='/products' className={styles.cta}>
                    Shop Now
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                        <polyline points="12 5 19 12 12 19"/>
                    </svg>
                </Link>
            </div>
        </section>
    )
}