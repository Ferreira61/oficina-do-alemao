import React, { useEffect, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { FaWhatsapp, FaInstagram, FaFacebook, FaStar, FaCheckCircle, FaClock, FaPhone, FaTrophy, FaUsers, FaWind, FaMagic, FaShieldAlt, FaArrowUp, FaCut, FaCoffee } from 'react-icons/fa';
import { GiBeard, GiRazor, GiComb, GiHairStrands } from 'react-icons/gi';
import { MdLocationOn, MdEmail } from 'react-icons/md';

// Número de WhatsApp
const WHATSAPP_NUMBER = "5561982775498";

// Hook de animação ao rolar
const useScrollReveal = (ref, threshold = 0.2) => {
  const isInView = useInView(ref, { once: true, amount: threshold });
  const controls = useAnimation();
  React.useEffect(() => {
    if (isInView) controls.start("visible");
    else controls.start("hidden");
  }, [isInView, controls]);
  return { controls, isInView };
};

// Componente contador animado
const AnimatedCounter = ({ value, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });
  
  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);
  
  return <span ref={ref} className="stat-number text-4xl md:text-5xl font-bold text-amber-400">{count}{suffix}</span>;
};

// Navbar
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileMenuOpen(false);
    }
  };
  
  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.5 }} className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md py-3 border-b border-amber-500/30' : 'bg-black/80 backdrop-blur-sm py-5'} px-4 md:px-12`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="bg-amber-500/20 p-2 rounded-full group-hover:bg-amber-500/40 transition-all duration-300">
            <FaCut className="text-amber-400 text-xl" />
          </div>
          <span className="font-mont font-bold text-xl text-white tracking-tight">BARBEARIA<span className="text-amber-400"> CAPITAL</span></span>
        </div>
        
        <div className="hidden md:flex gap-8 text-gray-200 font-medium">
          {["Início", "Sobre", "Serviços", "Ambiente", "Depoimentos", "Contato"].map(item => {
            const id = item === "Início" ? "inicio" : item === "Ambiente" ? "ambiente" : item.toLowerCase();
            return (
              <button key={item} onClick={() => scrollTo(id)} className="hover:text-amber-400 transition text-sm uppercase tracking-wide relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 transition-all group-hover:w-full"></span>
              </button>
            );
          })}
        </div>
        
        <button onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Gostaria de agendar um horário.`, "_blank")} className="hidden md:flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-2 rounded-full text-black font-bold text-sm hover:scale-105 transition-all duration-300 shadow-lg">
          <FaWhatsapp /> Agendar
        </button>
        
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      
      {mobileMenuOpen && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md border-t border-amber-500/20 py-4 px-6 flex flex-col gap-4">
          {["Início", "Sobre", "Serviços", "Ambiente", "Depoimentos", "Contato"].map(item => {
            const id = item === "Início" ? "inicio" : item === "Ambiente" ? "ambiente" : item.toLowerCase();
            return (
              <button key={item} onClick={() => scrollTo(id)} className="text-gray-200 hover:text-amber-400 transition py-2 text-left">{item}</button>
            );
          })}
          <button onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Gostaria de agendar um horário.`, "_blank")} className="bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-2 rounded-full text-black font-bold text-sm flex items-center gap-2 justify-center">
            <FaWhatsapp /> Agendar
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
};

// Hero Section
const Hero = () => (
  <section id="inicio" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2070&auto=format" className="w-full h-full object-cover brightness-[0.35] scale-110" alt="Barbearia moderna" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
    </div>
    <div className="relative z-10 max-w-7xl mx-auto px-6 text-left md:px-12">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <div className="flex items-center gap-2 mb-4">
          <div className="h-px w-12 bg-amber-400"></div>
          <span className="text-amber-400 font-mont text-sm uppercase tracking-wider">Excelência desde 2021</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-mont font-extrabold text-white leading-tight max-w-4xl">Corte, estilo e <span className="text-amber-400">confiança</span> em um só lugar.</h1>
        <p className="text-gray-200 text-lg md:text-xl mt-6 max-w-2xl leading-relaxed">A Barbearia Capital entrega uma experiência moderna para homens que valorizam sua imagem. Ambiente premium, profissionais referência em Brasília.</p>
        <div className="flex flex-wrap gap-5 mt-10">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Quero saber mais sobre os serviços.`, "_blank")} className="bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold px-8 py-4 rounded-full flex items-center gap-2 text-lg shadow-xl hover:shadow-2xl transition-all duration-300">
            <FaWhatsapp size={20} /> Falar no WhatsApp
          </motion.button>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: "smooth" })} className="border-2 border-white/40 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 hover:border-amber-400 transition-all duration-300 backdrop-blur-sm">
            <FaCut className="inline mr-2" /> Ver Serviços
          </motion.button>
        </div>
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="animate-bounce text-white/60">
            <FaArrowUp className="rotate-180 text-2xl" />
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

// Sobre Section
const Sobre = () => {
  const ref = React.useRef(null);
  const { controls } = useScrollReveal(ref);
  
  return (
    <section id="sobre" className="py-24 px-4 md:px-12 bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.6 }} className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-amber-400 font-mont uppercase tracking-wider text-sm">Nossa história</span>
            <h2 className="text-4xl md:text-5xl font-mont font-bold text-white mt-2">Mais que uma barbearia, uma <span className="text-amber-400">experiência</span></h2>
            <div className="w-20 h-1 bg-amber-400 mt-5 mb-6"></div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">Na Barbearia Capital, unimos tradição e modernidade para oferecer um atendimento único. Cada cliente recebe cuidado personalizado, toalhas quentes, bebida especial e profissionais obcecados por detalhes.</p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              {["Atendimento Diferenciado", "Ambiente Confortável", "Profissionais Experientes", "100% Higienizado"].map((item, idx) => (
                <motion.div key={item} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }} className="flex items-center gap-2 text-gray-200 group cursor-pointer">
                  <div className="bg-amber-500/20 p-1 rounded-full group-hover:bg-amber-500/40 transition">
                    <FaCheckCircle className="text-amber-400 text-sm" />
                  </div>
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <motion.img whileHover={{ scale: 1.05 }} src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&h=700&fit=crop" className="rounded-2xl shadow-2xl h-80 w-full object-cover transition-all duration-500" alt="Corte moderno" />
            <motion.img whileHover={{ scale: 1.05 }} src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&h=700&fit=crop" className="rounded-2xl shadow-2xl mt-8 h-72 w-full object-cover transition-all duration-500" alt="Barba feita" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Estatísticas
const Estatisticas = () => {
  const ref = React.useRef(null);
  const { controls } = useScrollReveal(ref, 0.3);
  const stats = [
    { value: 3850, label: "Clientes Felizes", suffix: "+", icon: FaUsers }, 
    { value: 4, label: "Anos de Expertise", suffix: "+", icon: FaTrophy }, 
    { value: 98, label: "Satisfação", suffix: "%", icon: FaStar }, 
    { value: 12500, label: "Cortes Realizados", suffix: "+", icon: FaCut }
  ];
  
  return (
    <section className="py-20 bg-gradient-to-b from-black to-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, idx) => (
            <motion.div key={idx} whileHover={{ y: -5 }} className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <div className="bg-gradient-to-br p-3 rounded-full inline-flex mb-4">
                <stat.icon className="text-amber-400 text-4xl" />
              </div>
              <div className="text-5xl font-bold text-amber-400"><AnimatedCounter value={stat.value} suffix={stat.suffix} /></div>
              <p className="text-gray-300 font-medium mt-3 text-sm uppercase tracking-wide">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Serviços
const Servicos = () => {
  const services = [
    { name: "Corte Executivo", icon: FaCut, desc: "Técnicas modernas e acabamento impecável.", price: "R$ 45", time: "40 min", popular: true },
    { name: "Barba Premium", icon: GiBeard, desc: "Modelagem, toalha quente e produtos importados.", price: "R$ 35", time: "30 min", popular: false },
    { name: "Completo", icon: GiRazor, desc: "Corte + Barba + Hidratação + Bebida especial.", price: "R$ 90", time: "90 min", popular: true },
    { name: "Acabamento Navalha", icon: GiRazor, desc: "Acabamento preciso na navalha.", price: "R$ 25", time: "20 min", popular: false },
    { name: "Pigmentação", icon: GiHairStrands, desc: "Cabelos e barba com aspecto jovem.", price: "R$ 60", time: "50 min", popular: false },
    { name: "Hidratação", icon: GiComb, desc: "Tratamento profundo para cabelos.", price: "R$ 50", time: "45 min", popular: false }
  ];
  
  const handleAgendar = (serviceName) => {
    const message = `Olá! Gostaria de agendar um(a) ${serviceName} na Barbearia Capital. Poderia me informar os horários disponíveis?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };
  
  const ref = React.useRef(null);
  const { controls } = useScrollReveal(ref);
  
  return (
    <section id="servicos" className="py-24 px-4 md:px-12 bg-black relative">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div ref={ref} initial="hidden" animate={controls} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="text-center mb-16">
          <span className="text-amber-400 font-mont uppercase tracking-wider text-sm">O que oferecemos</span>
          <h2 className="text-4xl md:text-5xl font-mont font-bold text-white mt-2">Serviços <span className="text-amber-400">Premium</span></h2>
          <div className="w-24 h-1 bg-amber-400 mx-auto mt-4"></div>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ y: -8 }} className="relative bg-gradient-to-br from-neutral-900 to-neutral-950 rounded-2xl p-6 text-center border border-white/10 hover:border-amber-500/50 transition-all duration-300 cursor-pointer group">
              {s.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-amber-600 text-black text-xs font-bold px-3 py-1 rounded-full">Mais Pedido</div>
              )}
              <div className="bg-amber-500/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-500/20 transition-all duration-300">
                <s.icon className="text-amber-400 text-4xl group-hover:scale-110 transition" />
              </div>
              <h3 className="text-xl font-bold text-white">{s.name}</h3>
              <p className="text-gray-400 text-sm mt-2">{s.desc}</p>
              <div className="flex justify-center gap-4 mt-4">
                <span className="text-amber-400 font-bold text-2xl">{s.price}</span>
                <span className="text-gray-500 text-sm flex items-center"><FaClock className="mr-1" /> {s.time}</span>
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => handleAgendar(s.name)} className="mt-4 w-full bg-white/5 hover:bg-gradient-to-r hover:from-amber-500 hover:to-amber-600 text-white hover:text-black py-2 rounded-full transition-all duration-300 border border-white/10 hover:border-transparent">
                Agendar {s.name}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Ambiente
const Ambiente = () => {
  const images = [
    "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&h=800&fit=crop"
  ];
  
  return (
    <section id="ambiente" className="py-24 px-4 md:px-12 bg-gradient-to-b from-zinc-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-amber-400 uppercase tracking-wider text-sm">Conheça nosso espaço</span>
          <h2 className="text-4xl md:text-5xl font-mont font-bold text-white mt-2">Nosso <span className="text-amber-400">Ambiente</span></h2>
          <div className="w-24 h-1 bg-amber-400 mx-auto mt-4"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">Um espaço pensado para seu conforto e bem-estar, com design moderno e aconchegante.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.1 }} className="group overflow-hidden rounded-2xl aspect-square cursor-pointer relative shadow-2xl">
              <img src={img} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" alt={`Ambiente ${idx + 1}`} loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end justify-center pb-6">
                <span className="text-white text-sm uppercase tracking-wider font-semibold">Espaço Capital</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Diferenciais
const Diferenciais = () => {
  const diffs = [
    { icon: FaTrophy, text: "Atendimento Personalizado", desc: "Cada cliente é único e tratado com exclusividade" },
    { icon: FaUsers, text: "Profissionais Qualificados", desc: "Equipe treinada e especializada" },
    { icon: FaWind, text: "Ambiente Climatizado", desc: "Conforto total durante todo o atendimento" },
    { icon: FaMagic, text: "Produtos de Qualidade", desc: "Marcas premium e importadas" },
    { icon: FaShieldAlt, text: "Ferramentas Higienizadas", desc: "Esterilização rigorosa de todos os equipamentos" },
    { icon: FaCoffee, text: "Bebida Especial", desc: "Café, água ou whisky enquanto espera" }
  ];
  
  return (
    <section className="py-20 bg-black px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-mont font-bold text-white mb-4">Por que a Capital é <span className="text-amber-400">referência</span>?</h2>
          <div className="w-24 h-1 bg-amber-400 mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {diffs.map((d, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ y: -5 }} className="bg-gradient-to-br from-white/5 to-white/0 rounded-xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <div className="bg-gradient-to-br p-3 rounded-full inline-flex mb-4">
                <d.icon className="text-amber-400 text-4xl" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{d.text}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Depoimentos
const Depoimentos = () => {
  const reviews = [
    { name: "Rafael Menezes", rating: 5, text: "Ambiente sensacional e profissionais muito atenciosos. O melhor corte que já fiz em Brasília.", img: "https://randomuser.me/api/portraits/men/32.jpg", date: "2 semanas atrás" },
    { name: "Bruno Lima", rating: 5, text: "Atendimento impecável, desde a recepção até o acabamento. A Barbearia Capital é outro nível.", img: "https://randomuser.me/api/portraits/men/45.jpg", date: "1 mês atrás" },
    { name: "Thiago Castro", rating: 5, text: "Barbearia moderna, higiênica e com ótimo preço. Fiquei impressionado com a qualidade.", img: "https://randomuser.me/api/portraits/men/75.jpg", date: "3 semanas atrás" }
  ];
  
  return (
    <section id="depoimentos" className="py-24 px-4 md:px-12 bg-gradient-to-b from-zinc-950 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-amber-400 uppercase tracking-wider text-sm">Avaliações Reais</span>
          <h2 className="text-4xl md:text-5xl font-mont font-bold text-white mt-2">O que nossos <span className="text-amber-400">clientes</span> dizem</h2>
          <div className="w-24 h-1 bg-amber-400 mx-auto mt-4"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} className="bg-gradient-to-br from-neutral-900 to-neutral-950 rounded-2xl p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <div className="flex gap-1 mb-4">
                {Array(r.rating).fill().map((_, i) => <FaStar key={i} className="text-amber-400 fill-amber-400" />)}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">"{r.text}"</p>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/10">
                <img src={r.img} className="w-12 h-12 rounded-full object-cover" alt={r.name} />
                <div>
                  <h4 className="font-bold text-white">{r.name}</h4>
                  <p className="text-amber-400 text-xs">✓ Cliente Verificado • {r.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Localização
const Localizacao = () => {
  return (
    <section id="contato" className="py-20 px-4 md:px-12 bg-black border-y border-white/10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-mont font-bold text-white mb-6">📍 <span className="text-amber-400">Localização</span> Privilegiada</h2>
          <div className="space-y-5 text-gray-200">
            <div className="flex items-start gap-3 group">
              <div className="bg-amber-500/20 p-2 rounded-full group-hover:bg-amber-500/40 transition">
                <MdLocationOn className="text-amber-400 text-xl" />
              </div>
              <div>
                <p className="font-semibold text-white">SHIS QI 11, Bloco B</p>
                <p className="text-gray-400 text-sm">Lago Sul - Brasília/DF | CEP: 71625-110</p>
              </div>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="bg-amber-500/20 p-2 rounded-full group-hover:bg-amber-500/40 transition">
                <FaPhone className="text-amber-400" />
              </div>
              <div>
                <p className="font-semibold text-white">(61) 98277-5498</p>
              </div>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="bg-amber-500/20 p-2 rounded-full group-hover:bg-amber-500/40 transition">
                <FaWhatsapp className="text-amber-400" />
              </div>
              <div>
                <p className="font-semibold text-white">(61) 98277-5498</p>
              </div>
            </div>
            <div className="flex items-start gap-3 group">
              <div className="bg-amber-500/20 p-2 rounded-full group-hover:bg-amber-500/40 transition">
                <FaClock className="text-amber-400" />
              </div>
              <div>
                <p className="font-semibold text-white">Horário de Funcionamento</p>
                <p className="text-gray-400 text-sm">Terça a Sábado: 09h às 20h</p>
                <p className="text-gray-400 text-sm">Domingo: 10h às 16h</p>
                <p className="text-red-400 text-sm">Segunda: Fechado</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 mt-8">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => window.open("https://www.google.com/maps/search/?api=1&query=SHIS+QI+11+Brasilia", "_blank")} className="bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 rounded-full text-black font-bold flex items-center gap-2 shadow-lg">
              <MdLocationOn /> Como Chegar
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank")} className="border border-amber-500/50 px-6 py-3 rounded-full text-amber-400 font-bold hover:bg-amber-600/20 transition-all duration-300 flex items-center gap-2">
              <FaWhatsapp /> WhatsApp
            </motion.button>
          </div>
        </div>
        <div className="bg-neutral-800 rounded-2xl overflow-hidden h-96 shadow-xl">
          <iframe 
            className="w-full h-full"
            title="Mapa Barbearia Capital"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3839.125!2d-47.882!3d-15.793!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935a3a2e5a2e5a2e%3A0x2e5a2e5a2e5a2e5a!2sAsa%20Sul!5e0!3m2!1spt!2sbr!4v1700000000000!5m2!1spt!2sbr"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

// CTA Final
const CTAFinal = () => (
  <section className="py-28 px-4 md:px-12 bg-gradient-to-r from-amber-900/20 via-black to-black text-center relative overflow-hidden">
    <div className="relative z-10 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h2 className="text-4xl md:text-5xl font-mont font-bold text-white mb-5">Pronto para <span className="text-amber-400">renovar</span> seu visual?</h2>
        <p className="text-gray-300 text-xl mb-8">Agende seu horário agora mesmo e descubra porque a Barbearia Capital é referência em atendimento masculino no Distrito Federal.</p>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Gostaria de agendar um horário na Barbearia Capital.`, "_blank")} className="bg-gradient-to-r from-amber-500 to-amber-600 text-black text-xl px-10 py-5 rounded-full font-bold flex items-center gap-3 mx-auto shadow-2xl hover:shadow-amber-500/50 transition-all duration-300">
          <FaWhatsapp size={26} /> Chamar no WhatsApp
        </motion.button>
      </motion.div>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer className="bg-black border-t border-white/10 py-12 px-4 md:px-12">
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="bg-amber-500/20 p-2 rounded-full">
            <FaCut className="text-amber-400 text-xl" />
          </div>
          <span className="font-mont font-bold text-xl text-white">BARBEARIA<span className="text-amber-400"> CAPITAL</span></span>
        </div>
        <p className="text-gray-400 leading-relaxed text-sm">Estilo, tradição e excelência em cada detalhe. Sua imagem em boas mãos.</p>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4 flex items-center gap-2"><FaClock className="text-amber-400" /> Horário</h4>
        <ul className="space-y-2 text-gray-400 text-sm">
          <li>Terça a Sábado: 09h - 20h</li>
          <li>Domingo: 10h - 16h</li>
          <li className="text-red-400">Segunda: Fechado</li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4 flex items-center gap-2"><FaPhone className="text-amber-400" /> Contato</h4>
        <ul className="space-y-2 text-gray-400 text-sm">
          <li>📞 (61) 98277-5498</li>
          <li>💬 (61) 98277-5498</li>
          <li>✉️ contato@barbeariacapital.com</li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Redes Sociais</h4>
        <div className="flex gap-3 mb-4">
          <motion.a whileHover={{ y: -3 }} href="#" className="bg-white/10 p-3 rounded-full hover:bg-gradient-to-r hover:from-amber-500 hover:to-amber-600 transition-all duration-300"><FaInstagram size={18} className="text-white" /></motion.a>
          <motion.a whileHover={{ y: -3 }} href="#" className="bg-white/10 p-3 rounded-full hover:bg-gradient-to-r hover:from-amber-500 hover:to-amber-600 transition-all duration-300"><FaFacebook size={18} className="text-white" /></motion.a>
          <motion.a whileHover={{ y: -3 }} href="#" className="bg-white/10 p-3 rounded-full hover:bg-gradient-to-r hover:from-amber-500 hover:to-amber-600 transition-all duration-300"><FaWhatsapp size={18} className="text-white" /></motion.a>
        </div>
        <p className="text-gray-500 text-xs">© 2025 Barbearia Capital<br />Todos os direitos reservados.</p>
      </div>
    </div>
  </footer>
);

// Floating Buttons
const FloatingButtons = () => (
  <>
    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }} className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-green-500 to-green-600 rounded-full p-4 shadow-xl hover:scale-110 transition-all duration-300 cursor-pointer" onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank")}>
      <FaWhatsapp className="text-white text-2xl" />
    </motion.div>
    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.7 }} className="fixed bottom-6 left-6 z-50 bg-neutral-800 rounded-full p-3 shadow-xl hover:bg-gradient-to-r hover:from-amber-500 hover:to-amber-600 transition-all duration-300 cursor-pointer border border-amber-500/50" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <FaArrowUp className="text-amber-400 text-xl hover:text-black transition" />
    </motion.div>
  </>
);

// App Principal
function App() {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@300;400;500;600;700;800&family=Montserrat:wght@400;500;600;700;800;900&display=swap');
      .font-mont { font-family: 'Montserrat', sans-serif; }
      .stat-number { font-feature-settings: "tnum"; font-variant-numeric: tabular-nums; }
      @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(10px); }
      }
      .animate-bounce { animation: bounce 1s infinite; }
      html { scroll-behavior: smooth; }
      body { overflow-x: hidden; background-color: black; }
    `;
    document.head.appendChild(style);
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Sobre />
      <Estatisticas />
      <Servicos />
      <Ambiente />
      <Diferenciais />
      <Depoimentos />
      <Localizacao />
      <CTAFinal />
      <Footer />
      <FloatingButtons />
    </>
  );
}

export default App;