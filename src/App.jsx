import React, { useEffect, useState } from 'react';
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaInstagram, FaFacebook, FaStar, FaClock, FaPhone, FaUsers, FaWrench, FaShieldAlt, FaArrowUp, FaCar, FaOilCan, FaBatteryFull, FaFan, FaCogs, FaTools, FaCheck, FaArrowRight, FaQuoteLeft, FaMapMarkerAlt, FaTachometerAlt, FaFilter, FaChevronRight, FaUserCheck, FaMedal, FaAward, FaBolt, FaChevronLeft, FaTimes, FaMinus } from 'react-icons/fa';
import { MdLocationOn, MdEmail } from 'react-icons/md';

const WHATSAPP_NUMBER = "5561982775498";

// Header
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return (
    <div className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/98 backdrop-blur-md shadow-lg py-3' : 'bg-white/95 backdrop-blur-sm py-5'} px-5`}>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="w-9 h-9 bg-red-600 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all group-hover:scale-105">
            <FaWrench className="text-white text-sm" />
          </div>
          <span className="font-black text-lg text-gray-800">
            OFICINA DO<span className="text-red-600"> ALEMÃO</span>
          </span>
        </div>
        
        <button className="text-gray-800" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes size={22} /> : <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>}
        </button>
      </div>
      
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-red-100 py-4 px-5 flex flex-col gap-4">
            <a href="#home" className="text-gray-800 hover:text-red-600 transition py-2 font-medium">Início</a>
            <a href="#servicos" className="text-gray-600 hover:text-red-600 transition py-2">Serviços</a>
            <a href="#sobre" className="text-gray-600 hover:text-red-600 transition py-2">Sobre</a>
            <a href="#depoimentos" className="text-gray-600 hover:text-red-600 transition py-2">Depoimentos</a>
            <a href="#contato" className="text-gray-600 hover:text-red-600 transition py-2">Contato</a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" className="bg-red-600 text-white px-4 py-2 rounded-full text-center font-semibold shadow-md hover:shadow-lg transition">Diagnóstico Grátis</a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Hero
const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-gray-100 to-gray-200">
    <div className="absolute inset-0 z-0 opacity-5">
      <img src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=2070&auto=format" className="w-full h-full object-cover" />
    </div>
    
    <div className="relative z-10 w-full px-5 py-12">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full mb-6 shadow-md">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <span className="text-xs font-bold uppercase tracking-wider">+15 anos de excelência</span>
        </div>
        
        <h1 className="text-5xl font-black text-gray-800 leading-tight">
          Diagnóstico <span className="text-red-600">preciso</span>
        </h1>
        <p className="text-gray-600 text-lg mt-4 leading-relaxed">Tecnologia de ponta, mão de obra especializada e garantia em todos os serviços.</p>
        
        <div className="flex flex-col gap-3 mt-8">
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition shadow-lg hover:shadow-xl text-lg">
            <FaWhatsapp size={20} /> Agendar Diagnóstico
          </a>
          <a href="#servicos" className="border-2 border-red-600 text-red-600 bg-white py-4 rounded-xl font-bold hover:bg-red-50 transition text-center">
            Conhecer serviços
          </a>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mt-10 pt-6 border-t border-gray-300">
          <div className="text-center group cursor-pointer"><span className="text-red-600 font-black text-2xl group-hover:scale-110 inline-block transition">15+</span><p className="text-gray-500 text-xs mt-1">Anos de mercado</p></div>
          <div className="text-center group cursor-pointer"><span className="text-red-600 font-black text-2xl group-hover:scale-110 inline-block transition">5.2k+</span><p className="text-gray-500 text-xs mt-1">Veículos reparados</p></div>
          <div className="text-center group cursor-pointer"><span className="text-red-600 font-black text-2xl group-hover:scale-110 inline-block transition">98%</span><p className="text-gray-500 text-xs mt-1">Clientes satisfeitos</p></div>
        </div>
      </motion.div>
    </div>
    
    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 animate-bounce text-red-400">
      <FaChevronRight className="rotate-90 text-xl" />
    </div>
  </section>
);

// Serviços com botão "Ver mais" e "Mostrar menos"
const Servicos = () => {
  const mainServices = [
    { name: "Diagnóstico Eletrônico", icon: FaCogs, desc: "Scanner profissional para identificar falhas.", price: "R$ 80", time: "30 min", popular: true },
    { name: "Troca de Óleo", icon: FaOilCan, desc: "Óleo sintético de alta performance.", price: "R$ 120", time: "40 min", popular: false },
    { name: "Sistema de Freios", icon: FaTools, desc: "Pastilhas, discos e fluido de freio.", price: "R$ 250", time: "2h", popular: true },
    { name: "Suspensão", icon: FaCar, desc: "Amortecedores e alinhamento de precisão.", price: "R$ 350", time: "3h", popular: false },
    { name: "Ar Condicionado", icon: FaFan, desc: "Limpeza, recarga e manutenção.", price: "R$ 150", time: "1h", popular: false },
    { name: "Revisão Preventiva", icon: FaBatteryFull, desc: "Checklist completo de 50 itens.", price: "R$ 200", time: "2h", popular: true }
  ];
  
  const moreServices = [
    { name: "Injeção Eletrônica", icon: FaBolt, desc: "Limpeza e regulagem do sistema.", price: "R$ 180", time: "1h30", popular: false },
    { name: "Troca de Correia Dentada", icon: FaTachometerAlt, desc: "Com garantia de 1 ano.", price: "R$ 400", time: "3h", popular: false },
    { name: "Alinhamento e Balanceamento", icon: FaCar, desc: "Para maior segurança e economia.", price: "R$ 90", time: "40 min", popular: false },
    { name: "Embreagem", icon: FaTools, desc: "Troca completa do kit.", price: "R$ 450", time: "4h", popular: false },
    { name: "Radiador", icon: FaFan, desc: "Limpeza e substituição.", price: "R$ 220", time: "2h", popular: false },
    { name: "Escapamento", icon: FaCar, desc: "Reparo e substituição.", price: "R$ 180", time: "1h30", popular: false }
  ];
  
  const [showMore, setShowMore] = useState(false);
  const allServices = showMore ? [...mainServices, ...moreServices] : mainServices;
  
  return (
    <section id="servicos" className="py-20 px-5" style={{ backgroundColor: '#e8e8e8' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-red-600 font-bold uppercase tracking-wider text-xs">Nossos serviços</span>
          <h2 className="text-3xl font-black text-gray-800 mt-2">Soluções <span className="text-red-600">completas</span> para seu veículo</h2>
          <div className="w-16 h-1 bg-red-600 mx-auto mt-3"></div>
          <p className="text-gray-500 text-sm mt-3">Serviços realizados com equipamentos de última geração</p>
        </div>
        
        <AnimatePresence>
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {allServices.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} layout className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-red-200 group">
                <div className="flex items-start gap-3">
                  <div className="bg-red-50 w-14 h-14 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-red-100 transition-all group-hover:scale-105">
                    <s.icon className="text-red-600 text-2xl" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-bold text-gray-800">{s.name}</h3>
                      {s.popular && <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full">MAIS PEDIDO</span>}
                    </div>
                    <p className="text-gray-500 text-xs mt-1 leading-relaxed">{s.desc}</p>
                    <div className="flex justify-between items-center mt-3 pt-2">
                      <span className="text-red-600 font-black text-xl">{s.price}</span>
                      <span className="text-gray-400 text-xs flex items-center"><FaClock className="mr-1 text-xs" /> {s.time}</span>
                    </div>
                  </div>
                </div>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Quero agendar ${s.name}`} target="_blank" className="mt-4 w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-red-600 text-gray-700 hover:text-white py-2.5 rounded-xl transition-all text-sm font-semibold group-hover:shadow-md">
                  Agendar <FaArrowRight size={12} className="group-hover:translate-x-1 transition" />
                </a>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
        
        <div className="text-center mt-10">
          <button onClick={() => setShowMore(!showMore)} className="inline-flex items-center gap-2 border-2 border-red-600 text-red-600 bg-white px-8 py-3 rounded-xl font-bold hover:bg-red-600 hover:text-white transition-all shadow-md hover:shadow-lg">
            {showMore ? <><FaMinus size={14} /> Mostrar menos serviços</> : <><FaChevronRight size={14} /> Ver mais serviços</>}
          </button>
        </div>
      </div>
    </section>
  );
};

// Números
const Numeros = () => {
  const stats = [
    { value: 15, label: "Anos de mercado", suffix: "+", icon: FaMedal },
    { value: 98, label: "Satisfação", suffix: "%", icon: FaUserCheck },
    { value: 5.2, label: "Mil clientes", suffix: "k", icon: FaAward }
  ];
  
  return (
    <section className="py-14 px-5 bg-red-600">
      <div className="max-w-7xl mx-auto flex justify-around items-center flex-wrap gap-8">
        {stats.map((stat, i) => (
          <motion.div key={i} whileHover={{ y: -5 }} className="text-center group cursor-pointer">
            <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-white/30 transition-all group-hover:scale-110">
              <stat.icon className="text-white text-2xl" />
            </div>
            <div className="text-4xl font-black text-white">{stat.value}{stat.suffix}</div>
            <p className="text-white/80 text-sm mt-1 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// Sobre
const Sobre = () => {
  return (
    <section id="sobre" className="py-20 px-5" style={{ backgroundColor: '#e8e8e8' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-red-600 font-bold uppercase tracking-wider text-xs">Nossa história</span>
          <h2 className="text-3xl font-black text-gray-800 mt-2">Excelência que <span className="text-red-600">vem de longe</span></h2>
          <div className="w-16 h-1 bg-red-600 mx-auto mt-3"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-32 h-32 border-2 border-red-200 rounded-2xl"></div>
            <img src="https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=600&h=500&fit=crop" className="rounded-2xl shadow-xl w-full h-64 object-cover relative z-10" alt="Mecânico" />
            <div className="absolute -bottom-5 -right-5 bg-red-600 text-white p-4 rounded-2xl shadow-xl z-20">
              <span className="text-2xl font-black">15+</span>
              <p className="text-xs">anos</p>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <p className="text-gray-600 leading-relaxed text-base">Fundada em 2010, a Oficina do Alemão se consolidou como referência em Águas Claras. Utilizamos equipamentos de última geração e peças originais para garantir a segurança do seu veículo.</p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              <div className="flex items-center gap-2 text-gray-600 text-sm"><div className="bg-red-100 w-5 h-5 rounded-full flex items-center justify-center"><FaCheck className="text-red-500 text-xs" /></div> Diagnóstico avançado</div>
              <div className="flex items-center gap-2 text-gray-600 text-sm"><div className="bg-red-100 w-5 h-5 rounded-full flex items-center justify-center"><FaCheck className="text-red-500 text-xs" /></div> Peças originais</div>
              <div className="flex items-center gap-2 text-gray-600 text-sm"><div className="bg-red-100 w-5 h-5 rounded-full flex items-center justify-center"><FaCheck className="text-red-500 text-xs" /></div> Mão de obra qualificada</div>
              <div className="flex items-center gap-2 text-gray-600 text-sm"><div className="bg-red-100 w-5 h-5 rounded-full flex items-center justify-center"><FaCheck className="text-red-500 text-xs" /></div> Garantia total</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Carrossel de Depoimentos
const Depoimentos = () => {
  const reviews = [
    { name: "Carlos Andrade", rating: 5, text: "Atendimento impecável! Resolveram meu problema em poucas horas. Recomendo muito!", img: "https://randomuser.me/api/portraits/men/32.jpg", location: "Águas Claras" },
    { name: "Marcos Silva", rating: 5, text: "Oficina confiável e transparente. Preço justo e serviço de qualidade. Nota 10!", img: "https://randomuser.me/api/portraits/men/45.jpg", location: "Taguatinga" },
    { name: "Fernanda Lima", rating: 5, text: "Levei meu carro com barulho na suspensão. Diagnosticaram rápido e o serviço ficou excelente!", img: "https://randomuser.me/api/portraits/women/68.jpg", location: "Asa Sul" },
    { name: "Roberto Alves", rating: 4, text: "Gostei bastante do atendimento. Resolveram o problema do ar condicionado rápido. Voltarei!", img: "https://randomuser.me/api/portraits/men/75.jpg", location: "Guará" },
    { name: "Patrícia Souza", rating: 5, text: "Excelente oficina! Profissionais atenciosos e serviço de primeira qualidade.", img: "https://randomuser.me/api/portraits/women/55.jpg", location: "Águas Claras" },
    { name: "Ricardo Santos", rating: 4, text: "Troca de óleo bem feita, preço justo. Atendimento muito bom também.", img: "https://randomuser.me/api/portraits/men/22.jpg", location: "Sudoeste" }
  ];
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setItemsPerView(1);
      else if (window.innerWidth < 1024) setItemsPerView(2);
      else setItemsPerView(3);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const totalPages = Math.ceil(reviews.length / itemsPerView);
  
  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % totalPages);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  const visibleReviews = reviews.slice(currentIndex * itemsPerView, (currentIndex + 1) * itemsPerView);
  
  return (
    <section id="depoimentos" className="py-20 px-5 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-red-600 font-bold uppercase tracking-wider text-xs">Depoimentos</span>
          <h2 className="text-3xl font-black text-gray-800 mt-2">O que nossos <span className="text-red-600">clientes</span> dizem</h2>
          <div className="w-16 h-1 bg-red-600 mx-auto mt-3"></div>
          <p className="text-gray-500 text-sm mt-3">⭐ 4.9 de média - +500 avaliações no Google</p>
        </div>
        
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleReviews.map((r, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-gray-50 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-200">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <FaStar key={i} className={`text-base ${i < r.rating ? 'text-yellow-500' : 'text-gray-300'}`} />)}
                </div>
                <FaQuoteLeft className="text-red-200 text-2xl mb-2" />
                <p className="text-gray-600 text-sm leading-relaxed">"{r.text}"</p>
                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-gray-200">
                  <img src={r.img} className="w-12 h-12 rounded-full object-cover border-2 border-red-200" />
                  <div>
                    <h4 className="font-bold text-gray-800">{r.name}</h4>
                    <p className="text-red-500 text-xs">📍 {r.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-10">
              <button onClick={prevSlide} className="w-10 h-10 rounded-full bg-gray-200 hover:bg-red-600 text-gray-600 hover:text-white flex items-center justify-center transition shadow-md hover:shadow-lg">
                <FaChevronLeft size={16} />
              </button>
              <div className="flex gap-2">
                {[...Array(totalPages)].map((_, i) => (
                  <button key={i} onClick={() => setCurrentIndex(i)} className={`h-2 rounded-full transition-all duration-300 ${currentIndex === i ? 'w-8 bg-red-600' : 'w-2 bg-gray-300'}`} />
                ))}
              </div>
              <button onClick={nextSlide} className="w-10 h-10 rounded-full bg-gray-200 hover:bg-red-600 text-gray-600 hover:text-white flex items-center justify-center transition shadow-md hover:shadow-lg">
                <FaChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// Localização
const Localizacao = () => {
  return (
    <section id="contato" className="py-20 px-5" style={{ backgroundColor: '#e8e8e8' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-red-600 font-bold uppercase tracking-wider text-xs">Onde estamos</span>
          <h2 className="text-3xl font-black text-gray-800 mt-2">Venha nos <span className="text-red-600">conhecer</span></h2>
          <div className="w-16 h-1 bg-red-600 mx-auto mt-3"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg space-y-5">
            <div className="flex gap-4 items-start group">
              <div className="bg-red-50 p-3 rounded-xl group-hover:bg-red-100 transition"><FaMapMarkerAlt className="text-red-600 text-xl" /></div>
              <div><p className="font-bold text-gray-800">Av. Araucárias, 850</p><p className="text-gray-500 text-sm">Águas Claras - Brasília/DF | CEP: 71936-250</p></div>
            </div>
            <div className="flex gap-4 items-center group">
              <div className="bg-red-50 p-3 rounded-xl group-hover:bg-red-100 transition"><FaWhatsapp className="text-red-600 text-xl" /></div>
              <div><p className="font-bold text-gray-800">(61) 98277-5498</p><p className="text-gray-500 text-sm">Atendimento via WhatsApp</p></div>
            </div>
            <div className="flex gap-4 items-start group">
              <div className="bg-red-50 p-3 rounded-xl group-hover:bg-red-100 transition"><FaClock className="text-red-600 text-xl" /></div>
              <div><p className="font-bold text-gray-800">Horário de Funcionamento</p><p className="text-gray-500 text-sm">Segunda a Sexta: 08h às 18h</p><p className="text-gray-500 text-sm">Sábado: 08h às 13h</p><p className="text-red-500 text-sm font-semibold">Domingo: Fechado</p></div>
            </div>
            <div className="flex gap-4 mt-6">
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-md hover:shadow-lg">
                <FaWhatsapp size={18} /> WhatsApp
              </a>
              <a href="https://www.google.com/maps/search/?api=1&query=Águas+Claras+Brasília" target="_blank" className="flex-1 border-2 border-red-600 text-red-600 font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-red-50 transition">
                <FaMapMarkerAlt size={18} /> Ver mapa
              </a>
            </div>
          </div>
          
          <div className="h-80 rounded-2xl overflow-hidden shadow-xl">
            <iframe className="w-full h-full" title="Mapa" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3839.125!2d-47.882!3d-15.793!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935a3a2e5a2e5a2e%3A0x2e5a2e5a2e5a2e5a!2s%C3%81guas%20Claras!5e0!3m2!1spt!2sbr!4v1700000000000!5m2!1spt!2sbr" allowFullScreen loading="lazy"></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

// CTA final
const CTAFinal = () => (
  <section className="py-20 px-5 bg-red-600">
    <div className="max-w-7xl mx-auto text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h2 className="text-3xl font-black text-white mb-4">Seu carro merece cuidado de verdade</h2>
        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">Agende um diagnóstico completo hoje mesmo. Atendimento rápido, preço justo e garantia em todos os serviços.</p>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" className="inline-flex items-center gap-3 bg-white text-red-600 font-black px-8 py-4 rounded-full text-lg hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl">
          <FaWhatsapp size={20} /> Falar com especialista
        </a>
      </motion.div>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer className="bg-gray-900 py-12 px-5">
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-center gap-2 mb-6">
        <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg"><FaWrench className="text-white text-base" /></div>
        <span className="font-black text-xl text-white">OFICINA DO<span className="text-red-600"> ALEMÃO</span></span>
      </div>
      
      <div className="flex justify-center gap-5 mb-8">
        <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-red-600 transition-all hover:scale-110"><FaInstagram className="text-white text-base" /></a>
        <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-red-600 transition-all hover:scale-110"><FaFacebook className="text-white text-base" /></a>
        <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-red-600 transition-all hover:scale-110"><FaWhatsapp className="text-white text-base" /></a>
      </div>
      
      <div className="text-center text-gray-500 text-xs">
        <p>© 2025 Oficina do Alemão - Todos os direitos reservados</p>
        <p className="mt-2">CNPJ: 12.254.167/0001-50 | Rua Araucárias, 850 - Águas Claras/DF</p>
      </div>
    </div>
  </footer>
);

// Floating buttons
const FloatingButtons = () => (
  <>
    <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" className="fixed bottom-5 right-5 z-50 bg-green-500 rounded-full p-3.5 shadow-xl hover:scale-110 transition-all duration-300 hover:shadow-2xl">
      <FaWhatsapp className="text-white text-xl" />
    </a>
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-5 left-5 z-50 bg-gray-800 rounded-full p-3.5 shadow-xl hover:bg-red-600 transition-all duration-300 hover:shadow-2xl">
      <FaArrowUp className="text-white text-sm" />
    </button>
  </>
);

// App
function App() {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');*{font-family:'Inter',sans-serif;}html{scroll-behavior:smooth;}body{overflow-x:hidden;background:#e8e8e8;}.animate-pulse{animation:pulse 2s infinite;}@keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.5;}}.animate-bounce{animation:bounce 1s infinite;}@keyframes bounce{0%,100%{transform:translateY(0);}50%{transform:translateY(10px);}}`;
    document.head.appendChild(style);
  }, []);
  
  return (
    <>
      <Header />
      <Hero />
      <Servicos />
      <Numeros />
      <Sobre />
      <Depoimentos />
      <Localizacao />
      <CTAFinal />
      <Footer />
      <FloatingButtons />
    </>
  );
}

export default App;