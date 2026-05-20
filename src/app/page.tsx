'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

// Falling hearts component
function FallingHearts() {
  const hearts = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 8 + Math.random() * 12,
    size: 12 + Math.random() * 24,
    opacity: 0.3 + Math.random() * 0.7,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart-fall absolute"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  )
}

// Rose petals component
function RosePetals() {
  const petals = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 15,
    duration: 10 + Math.random() * 15,
    size: 16 + Math.random() * 20,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="rose-petal absolute"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            fontSize: `${petal.size}px`,
          }}
        >
          🌸
        </div>
      ))}
    </div>
  )
}

// Sparkle effect
function Sparkles() {
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([])

  useEffect(() => {
    const interval = setInterval(() => {
      const newSparkle = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100,
      }
      setSparkles((prev) => [...prev.slice(-20), newSparkle])
    }, 500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            animation: 'sparkle 2s ease-in-out forwards',
          }}
        >
          ✨
        </div>
      ))}
    </div>
  )
}

// Music Player Component
function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const toggleMusic = useCallback(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play().catch(() => {
          // Autoplay blocked - user needs to interact first
        })
      }
      setIsPlaying(!isPlaying)
    }
  }, [isPlaying])

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio
        ref={audioRef}
        loop
        preload="none"
      >
        <source src="https://cdn.pixabay.com/audio/2024/11/01/audio_071ef1a310.mp3" type="audio/mpeg" />
      </audio>
      <button
        onClick={toggleMusic}
        className="group relative w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-rose-700 shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-pink-500/50 pulse-glow"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-400 to-rose-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {isPlaying ? (
          <div className="flex gap-1 items-end h-6 relative z-10">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-1 bg-white rounded-full music-bar"
                style={{
                  animationDelay: `${i * 0.15}s`,
                  animationDuration: `${0.5 + Math.random() * 0.5}s`,
                }}
              />
            ))}
          </div>
        ) : (
          <svg className="w-7 h-7 text-white relative z-10 ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-pink-300 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black/60 px-2 py-1 rounded">
          {isPlaying ? 'Pause' : 'Play Music'}
        </span>
      </button>
    </div>
  )
}

// Photo Gallery Component
function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const photos = [
    { src: '/foto2.jpg', caption: 'Momen terindah bersamamu, senyummu adalah duniaku 💕' },
    { src: '/foto4.jpg', caption: 'Setiap detik bersamamu adalah kenangan yang tak terlupakan 🌹' },
    { src: '/foto1.jpg', caption: 'Kamu adalah alasan di balik setiap senyumku ✨' },
    { src: '/foto5.jpg', caption: 'Di mataku, kamu adalah yang paling sempurna 💖' },
    { src: '/foto3.jpg', caption: 'Bersamamu, dunia terasa lebih indah dan bermakna 🌸' },
    { src: '/foto6.jpg', caption: 'Tawa mu adalah melodi terindah di hidupku 🎶' },
    { src: '/foto7.jpg', caption: 'Cintaku untukmu tumbuh lebih dalam setiap harinya 💗' },
    { src: '/foto8.jpg', caption: 'Selamat ulang tahun, sayangku! Kamu adalah hadiah terindah 🎂' },
  ]

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % photos.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, photos.length])

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      {/* Main Photo Display */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl romantic-border mb-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="absolute inset-0 transition-all duration-1000 ease-in-out"
              style={{
                opacity: index === activeIndex ? 1 : 0,
                transform: index === activeIndex ? 'scale(1)' : 'scale(1.05)',
              }}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="text-white text-lg md:text-xl font-light italic leading-relaxed">
                  &ldquo;{photo.caption}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => {
            setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length)
            setIsAutoPlaying(false)
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-all duration-300"
          aria-label="Previous photo"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => {
            setActiveIndex((prev) => (prev + 1) % photos.length)
            setIsAutoPlaying(false)
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-all duration-300"
          aria-label="Next photo"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Thumbnail Strip */}
      <div className="flex justify-center gap-3 flex-wrap">
        {photos.map((photo, index) => (
          <button
            key={index}
            onClick={() => {
              setActiveIndex(index)
              setIsAutoPlaying(false)
            }}
            className={`relative w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden transition-all duration-300 ${
              index === activeIndex
                ? 'ring-2 ring-pink-500 ring-offset-2 ring-offset-[#1a0a10] scale-110'
                : 'opacity-60 hover:opacity-100 hover:scale-105'
            }`}
            aria-label={`View photo ${index + 1}`}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  )
}

// Love Timeline Component
function LoveTimeline() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())

  const timelineItems = [
    {
      icon: '💫',
      title: 'Pertama Kali Bertemu',
      description: 'Saat pertama kali mata kita bertemu, aku tahu ada sesuatu yang istimewa. Detak jantungku berubah, dan dunia terasa lebih indah.',
    },
    {
      icon: '🦋',
      title: 'Kupu-Kupu di Perutku',
      description: 'Setiap kali aku melihatmu, ada kupu-kupu yang terbang di perutku. Kamu membuatku merasa hidup ini penuh warna dan keajaiban.',
    },
    {
      icon: '🌹',
      title: 'Mawar Cinta',
      description: 'Seperti mawar yang mekar di musim semi, cintaku untukmu tumbuh lebih indah setiap hari. Aku bersyukur memilikimu di hidupku.',
    },
    {
      icon: '🌙',
      title: 'Malam Yang Indah',
      description: 'Di bawah cahaya bulan, aku berjanji akan selalu menjagamu. Kamu adalah bintang paling terang di langit malamku.',
    },
    {
      icon: '🎂',
      title: 'Hari Spesialmu',
      description: 'Hari ini adalah hari yang paling istimewa, karena di hari ini, seseorang yang paling aku cintai lahir ke dunia ini. Selamat ulang tahun, sayang!',
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'))
            setVisibleItems((prev) => new Set(prev).add(index))
          }
        })
      },
      { threshold: 0.3 }
    )

    const elements = document.querySelectorAll('.timeline-item')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="max-w-2xl mx-auto">
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 md:left-10 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-500 via-rose-500 to-pink-800" />

        {timelineItems.map((item, index) => (
          <div
            key={index}
            className="timeline-item relative pl-20 md:pl-24 pb-12"
            data-index={index}
            style={{
              opacity: visibleItems.has(index) ? 1 : 0,
              transform: visibleItems.has(index) ? 'translateX(0)' : 'translateX(-30px)',
              transition: `all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 0.15}s`,
            }}
          >
            {/* Timeline dot */}
            <div className="absolute left-5 md:left-7 top-0 w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-pink-400 to-rose-600 flex items-center justify-center text-sm shadow-lg shadow-pink-500/30">
              {item.icon}
            </div>

            {/* Content */}
            <div className="letter-container rounded-xl p-5 md:p-6">
              <h3 className="text-pink-300 text-lg md:text-xl font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-pink-100/80 text-sm md:text-base leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Birthday Wish Card
function BirthdayWish() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="max-w-2xl mx-auto">
      <div
        className="letter-container rounded-2xl p-8 md:p-12 cursor-pointer transition-all duration-500 hover:shadow-pink-500/20 hover:shadow-2xl"
        onClick={() => setIsOpen(!isOpen)}
      >
        {!isOpen ? (
          <div className="text-center">
            <div className="text-6xl mb-6 beat-heart inline-block">💌</div>
            <h3 className="shimmer-text text-2xl md:text-3xl font-bold mb-4">
              Sentuh Untuk Membuka Surat Cinta
            </h3>
            <p className="text-pink-300/70 text-sm">
              Ada pesan spesial untukmu di dalam...
            </p>
          </div>
        ) : (
          <div className="text-center fade-in-up">
            <div className="text-5xl mb-6">💝</div>
            <h3 className="shimmer-text text-2xl md:text-3xl font-bold mb-6">
              Untuk Kamu Yang Paling Aku Cintai
            </h3>
            <div className="space-y-4 text-pink-100/90 leading-relaxed text-base md:text-lg">
              <p>
                Selamat ulang tahun, sayangku! 🎂
              </p>
              <p>
                Di hari istimewamu ini, aku ingin kamu tahu betapa berartinya kamu di hidupku.
                Kamu adalah alasan di balik senyumku setiap hari, kamu adalah kehangatan
                di setiap malamku, dan kamu adalah mimpi yang menjadi kenyataan.
              </p>
              <p>
                Setiap hari bersamamu terasa seperti hadiah. Tawa mu, senyum mu, dan
                cinta mu membuat duniaku lebih berwarna. Aku bersyukur bahwa di antara
                miliaran orang di dunia ini, aku menemukanmu.
              </p>
              <p>
                Di usia barumu ini, aku berharap semua impianmu terwujud, semua
                doamu terkabul, dan semua kebahagiaan menjadi milikmu. Aku akan
                selalu ada di sisimu, di saat suka maupun duka.
              </p>
              <p className="text-xl font-semibold text-pink-300 mt-6">
                Aku mencintaimu, hari ini, besok, dan selamanya. ❤️
              </p>
            </div>
            <div className="mt-8 flex justify-center gap-2">
              {['💕', '🎂', '🌹', '✨', '💗'].map((emoji, i) => (
                <span
                  key={i}
                  className="text-3xl"
                  style={{
                    animation: `float 2s ease-in-out infinite`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                >
                  {emoji}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Main Page Component
export default function Home() {
  const [showContent, setShowContent] = useState(false)
  const [showIntro, setShowIntro] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  const handleEnter = () => {
    setShowIntro(false)
  }

  if (showIntro) {
    return (
      <div className="min-h-screen bg-[#0d0511] flex items-center justify-center relative overflow-hidden">
        <FallingHearts />
        <div className="text-center px-6 fade-in-up relative z-20">
          <div className="mb-8 float-animation inline-block">
            <img
              src="/foto5.jpg"
              alt="Sayangku"
              className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover mx-auto pulse-glow"
            />
          </div>
          <h1 className="shimmer-text text-4xl md:text-6xl font-bold mb-4">
            Selamat Ulang Tahun
          </h1>
          <p className="text-pink-300/80 text-lg md:text-2xl mb-2 font-light">
            Untuk Seseorang Yang Spesial
          </p>
          <p className="text-pink-400/60 text-sm md:text-base mb-10 italic">
            Ada kejutan spesial menunggumu...
          </p>
          <button
            onClick={handleEnter}
            className="group relative px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white text-lg font-medium shadow-2xl shadow-pink-500/30 transition-all duration-500 hover:scale-105 hover:shadow-pink-500/50 hover:shadow-3xl pulse-glow"
          >
            <span className="relative z-10">Buka Kejutan 💝</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,45,123,0.15)_0%,transparent_70%)]" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0d0511] text-white relative">
      <FallingHearts />
      <RosePetals />
      <Sparkles />

      {/* Background effects */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,45,123,0.1)_0%,transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(194,24,91,0.08)_0%,transparent_50%)]" />

      <div className="relative z-20">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 text-center relative overflow-hidden">
          <div
            className="max-w-3xl mx-auto"
            style={{
              opacity: showContent ? 1 : 0,
              transform: showContent ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            }}
          >
            <div className="mb-8">
              <span className="text-7xl md:text-9xl beat-heart inline-block">🎂</span>
            </div>
            <h1 className="shimmer-text text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              Selamat<br />Ulang Tahun!
            </h1>
            <p className="text-pink-200/80 text-xl md:text-2xl lg:text-3xl font-light mb-4">
              Selamat ulang tahun, sayangku! 🎉
            </p>
            <p className="text-pink-300/60 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              Hari ini adalah hari terindah, karena di hari ini kamulah yang lahir
              ke dunia ini, membawa cinta dan kebahagiaan ke dalam hidupku.
            </p>
            <div className="mt-10 flex justify-center gap-3">
              {['🎈', '🎁', '🎂', '💝', '🎉'].map((emoji, i) => (
                <span
                  key={i}
                  className="text-4xl md:text-5xl"
                  style={{
                    animation: 'float 2.5s ease-in-out infinite',
                    animationDelay: `${i * 0.2}s`,
                  }}
                >
                  {emoji}
                </span>
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
            <span className="text-pink-400/50 text-sm">Scroll ke bawah</span>
            <svg className="w-6 h-6 text-pink-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>

        {/* Photo Gallery Section */}
        <section className="py-20 px-4 relative">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="shimmer-text text-3xl md:text-5xl font-bold mb-4">
                Momen Kita Bersama
              </h2>
              <p className="text-pink-300/60 text-base md:text-lg max-w-lg mx-auto">
                Setiap foto menyimpan kenangan indah yang tak akan pernah aku lupakan
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <span className="w-16 h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />
                <span className="text-pink-500">♡</span>
                <span className="w-16 h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />
              </div>
            </div>
            <PhotoGallery />
          </div>
        </section>

        {/* Love Timeline Section */}
        <section className="py-20 px-4 relative">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="shimmer-text text-3xl md:text-5xl font-bold mb-4">
                Cerita Cinta Kita
              </h2>
              <p className="text-pink-300/60 text-base md:text-lg max-w-lg mx-auto">
                Dari pertama bertemu hingga hari ini, setiap momen adalah keajaiban
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <span className="w-16 h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />
                <span className="text-pink-500">♡</span>
                <span className="w-16 h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />
              </div>
            </div>
            <LoveTimeline />
          </div>
        </section>

        {/* Birthday Wish Section */}
        <section className="py-20 px-4 relative">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="shimmer-text text-3xl md:text-5xl font-bold mb-4">
                Surat Cinta Untukmu
              </h2>
              <p className="text-pink-300/60 text-base md:text-lg max-w-lg mx-auto">
                Kata-kata dari lubuk hati yang paling dalam
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <span className="w-16 h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />
                <span className="text-pink-500">♡</span>
                <span className="w-16 h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />
              </div>
            </div>
            <BirthdayWish />
          </div>
        </section>

        {/* Birthday Wishes Cards */}
        <section className="py-20 px-4 relative">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="shimmer-text text-3xl md:text-5xl font-bold mb-4">
                Harapan Untukmu
              </h2>
              <p className="text-pink-300/60 text-base md:text-lg max-w-lg mx-auto">
                Semua doa dan harapan terbaik untukmu di hari istimewamu
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <span className="w-16 h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />
                <span className="text-pink-500">♡</span>
                <span className="w-16 h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { emoji: '🌟', title: 'Bahagia Selalu', desc: 'Semoga di usia barumu ini, kebahagiaan selalu menghampirimu di setiap langkah. Setiap hari dipenuhi tawa dan senyuman.' },
                { emoji: '💪', title: 'Sehat Selalu', desc: 'Semoga kesehatan selalu menyertaimu, agar kamu bisa mengejar semua impianmu dengan penuh semangat dan energi.' },
                { emoji: '🎓', title: 'Impian Terwujud', desc: 'Semoga semua impian dan cita-citamu terwujud satu per satu. Aku akan selalu mendukungmu di setiap langkahmu.' },
                { emoji: '💕', title: 'Cinta Abadi', desc: 'Semoga cinta kita semakin kuat dan indah setiap harinya. Aku berjanji akan selalu mencintaimu dengan sepenuh hati.' },
                { emoji: '🍀', title: 'Keberuntungan', desc: 'Semoga keberuntungan selalu berpihak padamu. Setiap usahamu mendatangkan hasil yang terbaik dan memuaskan.' },
                { emoji: '🌈', title: 'Hari Yang Indah', desc: 'Semoga setiap harimu dipenuhi warna-warni kebahagiaan. Tidak ada hari yang membosankan saat kamu ada di dalamnya.' },
              ].map((wish, i) => (
                <div
                  key={i}
                  className="letter-container rounded-xl p-6 photo-card cursor-default group"
                  style={{
                    animationDelay: `${i * 0.1}s`,
                  }}
                >
                  <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">
                    {wish.emoji}
                  </div>
                  <h3 className="text-pink-300 text-lg font-semibold mb-2">{wish.title}</h3>
                  <p className="text-pink-100/70 text-sm leading-relaxed">{wish.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final Section - Big Heart */}
        <section className="py-24 px-4 text-center relative overflow-hidden">
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <span className="text-8xl md:text-[10rem] beat-heart inline-block">❤️</span>
            </div>
            <h2 className="shimmer-text text-3xl md:text-5xl font-bold mb-6">
              Aku Mencintaimu
            </h2>
            <p className="text-pink-200/70 text-lg md:text-xl leading-relaxed mb-4">
              Terima kasih sudah menjadi bagian terindah dalam hidupku.
            </p>
            <p className="text-pink-300/60 text-base md:text-lg leading-relaxed">
              Selamat ulang tahun, cintaku! Semoga kita bisa terus bersama
              melewati setiap musim, setiap tawa, dan setiap air mata.
            </p>
            <div className="mt-10 flex justify-center flex-wrap gap-3">
              {['💕', '❤️', '💖', '💗', '💝', '💘', '💞', '💓'].map((emoji, i) => (
                <span
                  key={i}
                  className="text-2xl md:text-3xl"
                  style={{
                    animation: 'float 2s ease-in-out infinite',
                    animationDelay: `${i * 0.25}s`,
                  }}
                >
                  {emoji}
                </span>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-20 text-pink-400/30 text-sm">
            <p>Dibuat dengan penuh cinta ❤️</p>
          </div>
        </section>
      </div>

      <MusicPlayer />
    </div>
  )
}
