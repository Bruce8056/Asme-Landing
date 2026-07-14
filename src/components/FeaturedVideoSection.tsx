import { motion } from 'framer-motion';

export default function FeaturedVideoSection() {
  return (
    <section className="bg-black px-6 pt-6 pb-20 md:pt-10 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="relative aspect-video overflow-hidden rounded-3xl"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <video
            className="h-full w-full object-cover"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4"
            muted
            autoPlay
            loop
            playsInline
            preload="auto"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
            <div className="liquid-glass max-w-md rounded-2xl p-5">
              <p className="text-xs uppercase tracking-widest text-white/50">Our Approach</p>
              <p className="mt-3 text-sm leading-6 text-white">
                We believe in the power of curiosity-driven exploration. Every project starts with a
                question, and every answer opens a new door to innovation.
              </p>
            </div>
            <motion.button
              type="button"
              className="liquid-glass shrink-0 rounded-full px-6 py-3 text-sm font-medium text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore more
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
