import { useState } from 'react';
import { 
  Camera, 
  ShieldCheck, 
  Wrench, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Menu, 
  X, 
  ArrowRight,
  MonitorCheck,
  Zap,
  Clock,
  Star,
  Image as ImageIcon,
  Quote
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PRODUCTS = [
  {
    name: "Paket Hemat 2 Kamera Analog",
    price: "Rp 1.950.000",
    features: [
      "2 Kamera Indoor/Outdoor 2MP",
      "DVR 4 Channel Hybrid",
      "Harddisk 500GB",
      "Kabel RG59 + Power 20m",
      "Gratis Jasa Pasang",
      "Setting Online HP"
    ],
    popular: false
  },
  {
    name: "Paket Standard 4 Kamera",
    price: "Rp 3.250.000",
    features: [
      "4 Kamera Indoor/Outdoor 2MP",
      "DVR 4 Channel Hybrid",
      "Harddisk 1TB",
      "Kabel RG59 + Power 40m",
      "Gratis Jasa Pasang",
      "Setting Online HP"
    ],
    popular: true
  },
  {
    name: "Paket Bisnis 8 Kamera",
    price: "Rp 6.500.000",
    features: [
      "8 Kamera Indoor/Outdoor 2MP",
      "DVR 8 Channel Hybrid",
      "Harddisk 2TB",
      "Kabel RG59 + Power 80m",
      "Gratis Jasa Pasang",
      "Setting Online HP"
    ],
    popular: false
  }
];

const SERVICES = [
  {
    title: "Pemasangan CCTV",
    description: "Instalasi CCTV profesional untuk rumah, ruko, kantor, dan gudang dengan kerapihan kabel terjamin.",
    icon: <img src="https://scontent-cgk1-1.xx.fbcdn.net/v/t39.30808-6/678235111_2335672830256309_3932097239937046751_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGkGVrhJKbfYT2-rW2vL6aO5py4jyEV0lHmnLiPIRXSURm4Po9eDI38GKdTz0pd89zk7YO1C4MhHbjTOQdtf_ch&_nc_ohc=UJAnUEoR1oUQ7kNvwFWyUb2&_nc_oc=AdpZxswn8dGnc408CeeaRI84aU8DWEHNdkw2IDrKNmz77BWfS-ldylH-dsbFViL9ICc&_nc_zt=23&_nc_ht=scontent-cgk1-1.xx&_nc_gid=eIYPqveQPxxMPq-HLRbUxQ&_nc_ss=7a3a8&oh=00_Af1XOnYlYgNwGn7KHvq6libHNl3dgBEJQDO-RqQjrXBNcg&oe=69EC40E0" className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" alt="Logo" />
  },
  {
    title: "Service & Perbaikan",
    description: "Perbaikan CCTV mati, gambar buram, DVR error, hingga setting online ke smartphone Anda.",
    icon: <Wrench className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Maintenance Rutin",
    description: "Layanan perawatan berkala agar sistem keamanan Anda tetap berfungsi maksimal 24/7.",
    icon: <ShieldCheck className="w-8 h-8 text-blue-600" />
  }
];

const GALLERY = [
  { url: "https://picsum.photos/seed/cctv-work1/600/400", title: "Pemasangan di Ruko Depok" },
  { url: "https://picsum.photos/seed/cctv-work2/600/400", title: "Instalasi Rumah Tinggal Cimanggis" },
  { url: "https://picsum.photos/seed/cctv-work3/600/400", title: "Setting Online Office Cibubur" },
  { url: "https://picsum.photos/seed/cctv-work4/600/400", title: "Kerapihan Kabel Instalasi" },
  { url: "https://picsum.photos/seed/cctv-work5/600/400", title: "CCTV Outdoor Weatherproof" },
  { url: "https://picsum.photos/seed/cctv-work6/600/400", title: "Project Area Gudang" },
];

const TESTIMONIALS = [
  {
    name: "Bpk. Andi",
    location: "Cimanggis",
    text: "Sangat puas dengan hasilnya. Kabel rapi sekali, teknisinya ramah dan sabar jelasin cara setting ke HP saya. Rekomendasi banget!",
    rating: 5
  },
  {
    name: "Ibu Maya",
    location: "Cibubur",
    text: "CCTV-nya jernih banget biarpun malam hari. Masangnya juga cepat, sehari beres. Terima kasih Grand Line CCTV!",
    rating: 5
  },
  {
    name: "Toko Berkah",
    location: "Depok",
    text: "Layanan purna jualnya oke. Pas ada kendala setting, langsung dibantu lewat WA sampai tuntas. Mantap.",
    rating: 5
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const whatsappNumber = "6281382999568";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Halo%20Grand%20Line%20CCTV,%20saya%20tertarik%20dengan%20jasa%20pemasangan/service%20CCTV.`;

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 overflow-x-hidden">
      {/* Header/Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="bg-sky-500 overflow-hidden rounded-lg">
                <img src="https://scontent-cgk1-1.xx.fbcdn.net/v/t39.30808-6/678235111_2335672830256309_3932097239937046751_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGkGVrhJKbfYT2-rW2vL6aO5py4jyEV0lHmnLiPIRXSURm4Po9eDI38GKdTz0pd89zk7YO1C4MhHbjTOQdtf_ch&_nc_ohc=UJAnUEoR1oUQ7kNvwFWyUb2&_nc_oc=AdpZxswn8dGnc408CeeaRI84aU8DWEHNdkw2IDrKNmz77BWfS-ldylH-dsbFViL9ICc&_nc_zt=23&_nc_ht=scontent-cgk1-1.xx&_nc_gid=eIYPqveQPxxMPq-HLRbUxQ&_nc_ss=7a3a8&oh=00_Af1XOnYlYgNwGn7KHvq6libHNl3dgBEJQDO-RqQjrXBNcg&oe=69EC40E0" className="w-10 h-10 object-cover" referrerPolicy="no-referrer" alt="Grand Line CCTV Logo" />
              </div>
              <span className="font-display text-xl sm:text-2xl tracking-tighter text-sky-400 accent-glow">
                GRAND LINE <span className="text-white">CCTV</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8 font-medium text-sm transition-all uppercase tracking-widest">
              <a href="#beranda" className="text-sky-400">Beranda</a>
              <a href="#layanan" className="hover:text-sky-400 transition-colors">Layanan</a>
              <a href="#produk" className="hover:text-sky-400 transition-colors">Produk</a>
              <a href="#galeri" className="hover:text-sky-400 transition-colors">Galeri</a>
              <a href="#testimoni" className="hover:text-sky-400 transition-colors">Testimoni</a>
              <a href="#kontak" className="hover:text-sky-400 transition-colors">Kontak</a>
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-sky-500 text-white px-6 py-2.5 rounded-full hover:bg-sky-400 transition-all shadow-lg shadow-sky-900/40 active:scale-95"
              >
                Hubungi Kami
              </a>
            </div>

            {/* Mobile Nav Toggle */}
            <button 
              className="md:hidden p-2 text-slate-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass border-t border-slate-800 overflow-hidden"
            >
              <div className="flex flex-col p-4 gap-4 pb-8">
                <a href="#beranda" onClick={() => setIsMenuOpen(false)} className="py-2 text-lg font-medium text-slate-100">Beranda</a>
                <a href="#layanan" onClick={() => setIsMenuOpen(false)} className="py-2 text-lg font-medium text-slate-100">Layanan</a>
                <a href="#produk" onClick={() => setIsMenuOpen(false)} className="py-2 text-lg font-medium text-slate-100">Produk</a>
                <a href="#galeri" onClick={() => setIsMenuOpen(false)} className="py-2 text-lg font-medium text-slate-100">Galeri</a>
                <a href="#testimoni" onClick={() => setIsMenuOpen(false)} className="py-2 text-lg font-medium text-slate-100">Testimoni</a>
                <a href="#kontak" onClick={() => setIsMenuOpen(false)} className="py-2 text-lg font-medium text-slate-100">Kontak</a>
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-sky-500 text-white text-center py-3 rounded-xl font-bold"
                >
                  WhatsApp Sekarang
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="beranda" className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.1),transparent)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-900/50 text-sky-400 text-sm font-bold mb-6 border border-sky-400/20">
                <ShieldCheck className="w-4 h-4" />
                Trusted Security Expert in Cimanggis & Depok
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                Solusi Keamanan <span className="text-sky-400 accent-glow">Cerdas & Terpercaya</span>
              </h1>
              <p className="text-lg text-slate-400 mb-8 leading-relaxed italic">
                "Kami mengutamakan kualitas instalasi dan purna jual terbaik. Sejak 2014, Grand Line CCTV telah menjadi mitra keamanan ribuan rumah dan bisnis di wilayah Cimanggis, Depok, dan Cibubur. Kepercayaan Anda adalah prioritas kami."
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#produk"
                  className="inline-flex items-center justify-center gap-2 bg-sky-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-sky-400 transition-all shadow-xl shadow-sky-900/40 active:scale-95"
                >
                  Lihat Harga Paket
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-slate-900 text-slate-300 border border-slate-700 px-8 py-4 rounded-xl font-bold text-lg hover:border-sky-400 hover:text-sky-400 transition-all shadow-sm active:scale-95"
                >
                  Konsultasi Gratis
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-sky-500/10 rounded-full blur-3xl opacity-50" />
              <img 
                src="https://scontent-cgk1-1.xx.fbcdn.net/v/t39.30808-6/678235111_2335672830256309_3932097239937046751_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGkGVrhJKbfYT2-rW2vL6aO5py4jyEV0lHmnLiPIRXSURm4Po9eDI38GKdTz0pd89zk7YO1C4MhHbjTOQdtf_ch&_nc_ohc=UJAnUEoR1oUQ7kNvwFWyUb2&_nc_oc=AdpZxswn8dGnc408CeeaRI84aU8DWEHNdkw2IDrKNmz77BWfS-ldylH-dsbFViL9ICc&_nc_zt=23&_nc_ht=scontent-cgk1-1.xx&_nc_gid=eIYPqveQPxxMPq-HLRbUxQ&_nc_ss=7a3a8&oh=00_Af1XOnYlYgNwGn7KHvq6libHNl3dgBEJQDO-RqQjrXBNcg&oe=69EC40E0" 
                alt="Grand Line CCTV Installation" 
                className="relative rounded-3xl shadow-2xl border-4 border-slate-800 object-cover aspect-video lg:aspect-square"
                referrerPolicy="no-referrer"
              />
              {/* Floating badges */}
              <div className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl hidden sm:flex items-center gap-3">
                <div className="bg-sky-900/50 p-2 rounded-lg">
                  <MonitorCheck className="w-6 h-6 text-sky-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400 font-medium tracking-tight">Monitoring</div>
                  <div className="font-bold text-white uppercase text-xs">24/7 Smartphone</div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-sky-500 text-white p-6 rounded-2xl shadow-xl hidden sm:block">
                <Zap className="w-8 h-8 mb-2" />
                <div className="font-bold text-xl text-center leading-tight">Fast<br/>Installation</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro Article */}
      <section className="py-20 bg-slate-950 border-y border-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 accent-glow tracking-tight uppercase">Grand Line CCTV</h2>
            <div className="prose prose-invert prose-sky prose-lg mx-auto text-slate-400 text-left">
              <p>
                Di era modern saat ini, keamanan merupakan kebutuhan utama bagi kita semua. 
                Grand Line CCTV memahami betapa pentingnya rasa tenang saat Anda meninggalkan rumah atau saat Anda menjalankan usaha. 
                Itulah mengapa kami tidak hanya sekadar menjual alat, melainkan memberikan <strong className="text-sky-400">sistem keamanan yang terintegrasi dan terpercaya.</strong>
              </p>
              <div className="glass p-6 my-8 italic font-medium text-slate-300 border-l-4 border-sky-400">
                "Kami mengutamakan kualitas instalasi dan purna jual terbaik. Sejak 2014, Grand Line CCTV telah menjadi mitra keamanan ribuan rumah dan bisnis di wilayah Cimanggis, Depok, dan Cibubur. Kepercayaan Anda adalah prioritas kami."
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="layanan" className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 accent-glow uppercase tracking-tighter">Layanan Unggulan Kami</h2>
            <p className="text-lg text-slate-400">Solusi lengkap untuk kebutuhan sistem keamanan digital Anda.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-3xl group hover:border-sky-400/50 transition-all"
              >
                <div className="bg-sky-900/40 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-sky-400/20 group-hover:scale-110 transition-transform">
                  {/* Manually overriding icon color if possible, or keeping as is if it uses the text color correctly */}
                  <div className="text-sky-400">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-sky-400 transition-colors uppercase tracking-tight">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed font-light">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Products */}
      <section id="produk" className="py-20 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 uppercase tracking-tighter accent-glow">Paket Pemasangan CCTV</h2>
            <p className="text-lg text-sky-500 uppercase tracking-widest font-bold">Terima Beres & Garansi Resmi</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {PRODUCTS.map((prod, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className={`relative glass rounded-3xl p-8 border-2 transition-all ${prod.popular ? 'border-sky-500 ring-4 ring-sky-500/10 scale-105 z-10' : 'border-slate-800'}`}
              >
                {prod.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sky-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg shadow-sky-900/50">
                    Paling Populer
                  </div>
                )}
                <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-tight">{prod.name}</h3>
                <div className="text-3xl font-extrabold text-sky-400 mb-6 accent-glow">{prod.price}</div>
                <ul className="space-y-4 mb-8">
                  {prod.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-400 text-sm font-light">
                      <CheckCircle2 className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a 
                  href={`${whatsappUrl}%20Paket%20${prod.name}`}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-full block text-center py-4 rounded-xl font-bold transition-all active:scale-95 uppercase tracking-widest text-sm ${prod.popular ? 'bg-sky-500 text-white hover:bg-sky-400 shadow-lg shadow-sky-900/50' : 'bg-slate-800 text-slate-100 hover:bg-slate-700'}`}
                >
                  Pesan Sekarang
                </a>
              </motion.div>
            ))}
          </div>
          <p className="text-center mt-12 text-slate-500 text-sm font-light italic">
            *Harga dapat berubah sewaktu-waktu sesuai dengan penambahan material atau lokasi. <br/>
            Ingin paket custom? Chat kami sekarang!
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeri" className="py-24 bg-slate-950 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6 uppercase tracking-tighter accent-glow">Galeri Hasil Kerja</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">Dokumentasi hasil pemasangan CCTV kami yang rapi dan profesional di berbagai lokasi.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative rounded-3xl overflow-hidden glass aspect-[3/2] border-slate-800"
              >
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <div className="flex items-center gap-2 text-sky-400 font-bold mb-1">
                    <ImageIcon className="w-4 h-4" />
                    <span className="text-xs uppercase tracking-widest">Portfolio</span>
                  </div>
                  <p className="text-white font-bold text-lg">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimoni" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6 uppercase tracking-tighter accent-glow">Kepuasan Pelanggan</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">Apa kata mereka yang telah menggunakan jasa Grand Line CCTV.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testi, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 rounded-3xl relative"
              >
                <Quote className="absolute top-6 right-8 w-12 h-12 text-sky-500/10" />
                <div className="flex gap-1 mb-6">
                  {[...Array(testi.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-sky-400 text-sky-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-8 leading-relaxed italic text-lg font-light tracking-wide">"{testi.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="bg-sky-900/40 w-12 h-12 rounded-full flex items-center justify-center font-bold text-sky-400 border border-sky-400/20">
                    {testi.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm uppercase tracking-widest">{testi.name}</h4>
                    <p className="text-slate-500 text-xs font-medium uppercase tracking-tighter">{testi.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Areas */}
      <section className="py-20 bg-sky-950 relative overflow-hidden border-y border-sky-400/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="bg-sky-400/20 w-20 h-20 rounded-3xl flex items-center justify-center mb-8 mx-auto border border-sky-400/30">
              <MapPin className="w-10 h-10 text-sky-400 accent-glow" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-8 tracking-tighter uppercase accent-glow">Area Layanan Kami</h2>
            <p className="text-sky-300/80 mb-10 max-w-2xl mx-auto font-medium">Cover wilayah Cimanggis, Depok, Cibubur dan sekitarnya dengan teknisi standby siap survei lokasi.</p>
            <div className="flex flex-wrap justify-center gap-4 text-xs font-bold uppercase tracking-widest">
              {["Cisalak", "Pekapuran", "Tugu", "Gas Alam", "Curug", "Harjamukti"].map((area) => (
                <span key={area} className="glass px-6 py-3 rounded-xl text-white border-sky-400/10 hover:border-sky-400 transition-colors">
                  {area}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact & Map Placeholder */}
      <section id="kontak" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-5xl font-bold text-white mb-10 tracking-tight uppercase accent-glow leading-tight">Hubungi Kami <br/> Sekarang</h2>
              
              <div className="space-y-8">
                <div className="flex gap-6 items-start">
                  <div className="bg-sky-900/40 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border border-sky-400/20 shadow-lg shadow-sky-900/20">
                    <MapPin className="text-sky-400 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sky-400 text-xs uppercase tracking-widest mb-2">Showroom Kami</h4>
                    <p className="text-slate-300 leading-relaxed font-light">
                      Kp. Rumbut Jl Garuda 2b RT 08 RW 01, Pasir Gunung Selatan, <br/>
                      Cimanggis, Depok.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="bg-sky-900/40 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border border-sky-400/20 shadow-lg shadow-sky-900/20">
                    <Phone className="text-sky-400 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sky-400 text-xs uppercase tracking-widest mb-2">Telepon / WhatsApp</h4>
                    <p className="text-white text-2xl font-bold tracking-tight">0813-8299-9568</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="bg-sky-900/40 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border border-sky-400/20 shadow-lg shadow-sky-900/20">
                    <Clock className="text-sky-400 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sky-400 text-xs uppercase tracking-widest mb-2">Layanan Operasional</h4>
                    <p className="text-slate-300 font-light italic">Senin - Minggu: 08.00 - 20.00 WIB</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-green-600 text-white px-10 py-5 rounded-full font-bold text-xl inline-flex items-center gap-4 hover:bg-green-500 transition-all shadow-xl shadow-green-900/30 hover:-translate-y-1"
                >
                  <Phone className="w-6 h-6 fill-white" />
                  WhatsApp Fast Respon
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl overflow-hidden min-h-[450px] flex items-center justify-center relative border-slate-700 shadow-2xl"
            >
              {/* Map Placeholder with Dark Overlay */}
              <div className="absolute inset-0 bg-slate-950/40 z-10" />
              <div className="relative z-20 text-center p-8">
                <div className="bg-sky-500/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 border border-sky-400/20">
                  <MapPin className="w-12 h-12 text-sky-400 accent-glow" />
                </div>
                <p className="text-lg text-white font-bold tracking-tight uppercase mb-2">Peta Lokasi Workshop</p>
                <p className="text-slate-400 font-light mb-8 italic">Pasir Gunung Selatan, Cimanggis, Depok</p>
                <a 
                  href="https://www.google.com/maps/search/Kp.+Rumbut+Jl+Garuda+2b+rt+08+rw+01+Pasir+Gunung+Selatan+cimanggis-depok"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-sky-500/10 text-sky-400 px-8 py-3 rounded-xl border border-sky-400/30 font-bold hover:bg-sky-400 hover:text-white transition-all uppercase tracking-widest text-xs"
                >
                  Buka Di Google Maps
                </a>
              </div>
              <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
                <svg width="100%" height="100%">
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/50 border-t border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-white/5 pb-16 mb-12">
            <div className="flex items-center gap-3">
              <div className="bg-sky-500 overflow-hidden rounded-lg">
                <img src="https://scontent-cgk1-1.xx.fbcdn.net/v/t39.30808-6/678235111_2335672830256309_3932097239937046751_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGkGVrhJKbfYT2-rW2vL6aO5py4jyEV0lHmnLiPIRXSURm4Po9eDI38GKdTz0pd89zk7YO1C4MhHbjTOQdtf_ch&_nc_ohc=UJAnUEoR1oUQ7kNvwFWyUb2&_nc_oc=AdpZxswn8dGnc408CeeaRI84aU8DWEHNdkw2IDrKNmz77BWfS-ldylH-dsbFViL9ICc&_nc_zt=23&_nc_ht=scontent-cgk1-1.xx&_nc_gid=eIYPqveQPxxMPq-HLRbUxQ&_nc_ss=7a3a8&oh=00_Af1XOnYlYgNwGn7KHvq6libHNl3dgBEJQDO-RqQjrXBNcg&oe=69EC40E0" className="w-12 h-12 object-cover" referrerPolicy="no-referrer" alt="Logo" />
              </div>
              <span className="font-display text-2xl tracking-tighter accent-glow">
                GRAND LINE <span className="text-white">CCTV</span>
              </span>
            </div>
            <div className="flex gap-10 text-slate-400 text-xs font-bold uppercase tracking-widest transition-colors">
              <a href="#beranda" className="hover:text-sky-400 transition-colors">Beranda</a>
              <a href="#layanan" className="hover:text-sky-400 transition-colors">Layanan</a>
              <a href="#produk" className="hover:text-sky-400 transition-colors">Produk</a>
              <a href="#galeri" className="hover:text-sky-400 transition-colors">Galeri</a>
              <a href="#testimoni" className="hover:text-sky-400 transition-colors">Testimoni</a>
              <a href="#kontak" className="hover:text-sky-400 transition-colors">Kontak</a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs font-light uppercase tracking-widest">
            <p>© 2026 Grand Line CCTV. Profesional Security System.</p>
            <div className="flex gap-8">
              <span>Cimanggis • Depok • Cibubur</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WA Button (Fixed) */}
      <motion.a 
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        className="fixed bottom-6 right-6 z-[100] bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all group"
      >
        <Phone className="w-8 h-8 fill-white" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-slate-900 px-4 py-2 rounded-xl shadow-xl font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-100">
          Tanya Kami (Fast Respon)
        </span>
      </motion.a>
    </div>
  );
}
