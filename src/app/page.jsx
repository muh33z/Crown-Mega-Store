'use client'

import { useRef } from "react"
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import NewProducts from "@/components/NewProducts";
import styles from './home.module.css'

export default function HomePage() {
  const categoriesScrollRef = useRef(null)
  const featuresScrollRef = useRef(null)

  const scrollLeft = (ref) => {
    if (ref.current) {
      const scrollAmount = 200
      ref.current.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const scrollRight = (ref) => {
    if (ref.current) {
      const scrollAmount = 200
      ref.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      })
    }
  }
  return (
    <div className={styles.homepage}>
      <Hero />

      <FeaturedProducts />

      <NewProducts />

      
    </div>
  );
}

function CategoryCard({ name, icon, count, href }) {
  return (
    <a href={href} className={styles.categoryCard}>
      <span className={styles.categoryIcon}>{icon}</span>
      <h3 className={styles.categoryName}>{name}</h3>
      <p className={styles.categoryCount}>{count} Products</p>
    </a>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className={styles.featureCard}>
      <div className={styles.featureIcon}>{icon}</div>
      <h3 className={styles.featureTitle}>{title}</h3>
      <p className={styles.featureDescription}>{description}</p>
    </div>
  )
}
