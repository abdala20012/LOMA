import { motion } from 'framer-motion'
import './HeroSection.css'

export default function HeroSection() {
  return (
    <section className="hero-section">
      <motion.div
        className="badge-pill"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <span className="badge-sparkle">✦</span>
        <span>بحبك</span>
        <span className="badge-heart">♥</span>
      </motion.div>

      <motion.h1
        className="hero-name"
        initial={{ opacity: 0, scale: 0.5, filter: 'blur(20px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.4, delay: 0.5, ease: 'easeOut' }}
      >
        سلمى
      </motion.h1>

      <motion.div
        className="hero-date"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        18 / 4
      </motion.div>

      <motion.div
        className="hero-divider"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <span>♥</span>
      </motion.div>

      <motion.p
        className="hero-quote"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.8 }}
      >
        مبدئياً كدة أنا جبتك هنا وعملتلك الويب سايت ده مخصوص ليكي<br />
        عشان أعبرلك عن حبي ليكي بطريقة مختلفة شوية <span className="inline-heart">♥</span><br /><br />
        وبما إني بقالي كتير مش بقولك كلام حلو، وعلاقتنا الفترة دي طابعها الجد أكتر<br />
        والانشغال بالحاجات اللي عاوزين نعملها والتجهيزات، واحنا مضغوطين وتعبانين،<br />
        وبالتالي بنتخانق كتير، فحبيت أجدد العلاقة وأقولك شوية مشاعر من أيام البدايات ♥<br /><br />
        وعاوزك تسمعي الكلام اللي هنا ده بقلبك وعقلك ♥
      </motion.p>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.5 }}
      >
        <span>اكتشف قصتنا</span>
        <div className="scroll-arrow">↓</div>
      </motion.div>
    </section>
  )
}
