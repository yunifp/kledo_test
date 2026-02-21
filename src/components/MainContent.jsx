import { motion } from "framer-motion"

export default function MainContent({ province, regency, district }) {
  const textAnim = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <main className="space-y-20">
      {province && (
        <motion.div
          variants={textAnim}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6 }}
        >
          <p className="uppercase tracking-[0.3em] text-indigo-500 text-xs mb-3">
            Provinsi
          </p>
          <h1 className="text-6xl font-extrabold tracking-tight">
            {province.name}
          </h1>
        </motion.div>
      )}

      {regency && (
        <motion.div
          variants={textAnim}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="uppercase tracking-[0.3em] text-indigo-500 text-xs mb-3">
            Kota / Kabupaten
          </p>
          <h2 className="text-5xl font-bold tracking-tight">
            {regency.name}
          </h2>
        </motion.div>
      )}

      {district && (
        <motion.div
          variants={textAnim}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="uppercase tracking-[0.3em] text-indigo-500 text-xs mb-3">
            Kecamatan
          </p>
          <h3 className="text-4xl font-semibold tracking-tight">
            {district.name}
          </h3>
        </motion.div>
      )}
    </main>
  )
}