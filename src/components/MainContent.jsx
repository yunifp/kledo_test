import { motion, AnimatePresence } from "framer-motion"

export default function MainContent({ province, regency, district }) {
  const itemAnim = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 }
  }

  if (!province) {
    return (
      <div className="text-center flex flex-col items-center justify-center px-4">
        <div className="w-20 h-20 md:w-24 md:h-24 bg-white border border-slate-100 shadow-xl shadow-slate-200/50 rounded-full flex items-center justify-center mb-6 md:mb-8">
          <svg className="w-8 h-8 md:w-10 md:h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v10.764a1 1 0 01-1.447.894L15 18M9 10l-4.553-2.276A1 1 0 003 8.618v10.764a1 1 0 001.447.894L9 18M9 10l6-3v10l-6 3v-10z"></path></svg>
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-400">Peta Wilayah Kosong</h2>
        <p className="text-slate-400 mt-2 text-xs md:text-sm max-w-xs">Buka menu filter untuk memilih provinsi dan melihat detail wilayah.</p>
      </div>
    )
  }

  return (
    <main className="flex flex-col items-center justify-center text-center gap-8 md:gap-12 px-4">
      <AnimatePresence mode="popLayout">
        {province && (
          <motion.div
            key={`prov-${province.id}`}
            variants={itemAnim}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
            className="flex flex-col items-center w-full"
          >
            <span className="px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] mb-3 md:mb-4">
              Provinsi
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-slate-900 via-slate-700 to-slate-800 leading-tight pb-2">
              {province.name}
            </h1>
          </motion.div>
        )}

        {regency && (
          <motion.div
            key={`reg-${regency.id}`}
            variants={itemAnim}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.5, delay: 0.1, type: "spring", bounce: 0.4 }}
            className="flex flex-col items-center w-full"
          >
            <div className="w-px h-6 md:h-10 bg-gradient-to-b from-slate-200 to-transparent mb-3 md:mb-4"></div>
            <span className="px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] mb-3 md:mb-4">
              Kota / Kabupaten
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-800 leading-tight pb-2">
              {regency.name}
            </h2>
          </motion.div>
        )}

        {district && (
          <motion.div
            key={`dist-${district.id}`}
            variants={itemAnim}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.5, delay: 0.2, type: "spring", bounce: 0.4 }}
            className="flex flex-col items-center w-full"
          >
            <div className="w-px h-6 md:h-10 bg-gradient-to-b from-slate-200 to-transparent mb-3 md:mb-4"></div>
            <span className="px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-teal-50 border border-teal-100 text-teal-600 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] mb-3 md:mb-4">
              Kecamatan
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-700 leading-tight pb-2">
              {district.name}
            </h3>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}