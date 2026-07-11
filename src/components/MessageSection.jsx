import { motion } from 'framer-motion'
import './MessageSection.css'

export default function MessageSection() {
  return (
    <section className="message-section">
      <motion.div
        className="message-wrapper"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="ring-glow-wrapper">
          <div className="ring-glow">
            <span className="ring-heart">♥</span>
          </div>
        </div>

        <h2 className="message-title">
          <span className="signature">سلمى,</span>
        </h2>

        <motion.p
          className="message-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          سلمى أنا بحبك، وهفضل طول عمري أحبك مهما حصل ومهما اختلفنا،
          هتفضلي انتي أغلى حد عندي.. مراتي وبنتي وصاحبتي وشريكة حياتي
          ورفيقة عمري وحبيبتي وكل دنيتي وحبيبتي اللي مليش غيرها.<br /><br />
          عارف إني ساعات بتعصب، وساعات برضو بعمل حاجات تضايق،
          بس والله مفيش مرة أبداً بيكون قصدي أضايقك، وحقك عليا لو في
          أي مرة عملت أي حاجة زعلتك.. أنا كل الدنيا تهون عندي، بس ميهونش عليا زعلك.
        </motion.p>

        <motion.div
          className="message-signature-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />

        <motion.p
          className="message-from"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
        >
          بحبك مووووووت ♥ — من اللي بيحبك أكتر من نفسه
        </motion.p>
      </motion.div>
    </section>
  )
}
