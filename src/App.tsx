import React, { useState } from 'react';
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  Scale, 
  Briefcase, 
  Shield, 
  Clock, 
  Users, 
  CheckCircle2, 
  MapPin, 
  Send,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const ExpertiseCard = ({ title, description, icon }: { title: string; description: string; icon: React.ReactNode; key?: any }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-8 rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md transition-all duration-300"
  >
    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-3 text-zinc-900">{title}</h3>
    <p className="text-zinc-600 leading-relaxed">{description}</p>
  </motion.div>
);

const DifferentialItem = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="flex gap-4">
    <div className="flex-shrink-0 w-10 h-10 bg-zinc-900 text-white rounded-full flex items-center justify-center">
      {icon}
    </div>
    <div>
      <h4 className="font-semibold text-zinc-900 mb-1">{title}</h4>
      <p className="text-sm text-zinc-600">{description}</p>
    </div>
  </div>
);

const TestimonialCard = ({ name, text, role }: { name: string; text: string; role: string; key?: any }) => (
  <div className="bg-zinc-50 p-8 rounded-2xl border border-zinc-100 italic relative">
    <div className="flex mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={16} className="text-yellow-500 fill-yellow-500" />
      ))}
    </div>
    <p className="text-zinc-700 mb-6">"{text}"</p>
    <div>
      <p className="font-bold text-zinc-900 not-italic">{name}</p>
      <p className="text-xs text-zinc-500 not-italic uppercase tracking-wider">{role}</p>
    </div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  const expertise = [
    { 
      title: "Direito Civil", 
      description: "Resolução de conflitos contratuais, responsabilidade civil, posse e propriedade com foco em soluções ágeis.",
      icon: <Scale size={24} />
    },
    { 
      title: "Direito Trabalhista", 
      description: "Defesa dos direitos do trabalhador e consultoria preventiva para empresas, garantindo justiça nas relações de trabalho.",
      icon: <Briefcase size={24} />
    },
    { 
      title: "Direito Penal", 
      description: "Atuação estratégica em defesa criminal, acompanhamento em delegacias e tribunais com total sigilo e dedicação.",
      icon: <Shield size={24} />
    },
    { 
      title: "Direito de Família", 
      description: "Mediação e litígios em divórcios, guarda de filhos, pensão alimentícia e inventários com sensibilidade e ética.",
      icon: <Users size={24} />
    },
    { 
      title: "Direito Empresarial", 
      description: "Consultoria jurídica para estruturação de negócios, contratos complexos e proteção de ativos intelectuais.",
      icon: <CheckCircle2 size={24} />
    },
  ];

  const testimonials = [
    {
      name: "Ricardo Santos",
      role: "Empresário",
      text: "Excelente atendimento. O Dr. demonstrou profundo conhecimento técnico e resolveu meu caso de forma muito mais rápida do que eu esperava."
    },
    {
      name: "Mariana Oliveira",
      role: "Cliente Civil",
      text: "Profissional extremamente ético e transparente. Fui informada de cada passo do processo e me senti muito segura durante todo o tempo."
    },
    {
      name: "Carlos Eduardo",
      role: "Diretor Comercial",
      text: "A consultoria preventiva prestada à minha empresa evitou diversos problemas futuros. Recomendo fortemente pela agilidade e clareza."
    }
  ];

  return (
    <div className="min-h-screen selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scale className="text-primary" size={28} />
            <span className="font-bold text-xl tracking-tight text-zinc-900">DR. RODRIGO SILVA</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#sobre" className="text-sm font-medium text-zinc-600 hover:text-primary transition-colors">Sobre</a>
            <a href="#atuacao" className="text-sm font-medium text-zinc-600 hover:text-primary transition-colors">Atuação</a>
            <a href="#contato" className="text-sm font-medium text-zinc-600 hover:text-primary transition-colors">Contato</a>
            <a 
              href="https://wa.me/5500000000000" 
              target="_blank" 
              className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-primary/20"
            >
              Falar agora
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-zinc-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-0 w-full bg-white border-b border-zinc-100 p-6 flex flex-col gap-4 md:hidden"
            >
              <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-zinc-900">Sobre</a>
              <a href="#atuacao" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-zinc-900">Atuação</a>
              <a href="#contato" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-zinc-900">Contato</a>
              <a href="https://wa.me/5500000000000" className="bg-primary text-white p-4 rounded-xl text-center font-bold">WhatsApp</a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 md:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              Advocacia de Excelência
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-zinc-900 leading-[1.1] mb-6">
              Defendendo seus <span className="text-primary">Direitos</span> com Estratégia.
            </h1>
            <p className="text-xl text-zinc-600 mb-10 max-w-xl">
              Dr. Rodrigo Silva — OAB/SP 000.000<br />
              Especialista em Direito Civil e Empresarial com mais de 12 anos de atuação.
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a 
                href="https://wa.me/5500000000000" 
                className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition-all shadow-xl shadow-primary/20"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
              <a 
                href="tel:+5500000000000" 
                className="flex items-center gap-2 bg-zinc-100 text-zinc-900 px-8 py-4 rounded-full font-bold hover:bg-zinc-200 transition-all"
              >
                <Phone size={20} />
                Ligar agora
              </a>
              <a 
                href="mailto:contato@exemplo.com" 
                className="flex items-center gap-2 bg-zinc-100 text-zinc-900 px-8 py-4 rounded-full font-bold hover:bg-zinc-200 transition-all"
              >
                <Mail size={20} />
                E-mail
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/lawyer/800/1000" 
                alt="Dr. Rodrigo Silva" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-blue-100 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="section-padding bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-8">Sobre mim</h2>
              <div className="space-y-6 text-zinc-600 leading-relaxed text-lg">
                <p>
                  Com uma trajetória marcada pela ética e pelo compromisso inabalável com a justiça, o Dr. Rodrigo Silva atua na vanguarda do direito contemporâneo. 
                </p>
                <p>
                  Graduado pela Universidade de São Paulo e com pós-graduação em Direito Processual Civil, sua abordagem combina rigor técnico com uma visão humanizada de cada caso.
                </p>
                <p>
                  Acreditamos que a advocacia vai além dos tribunais; trata-se de construir pontes, resolver conflitos e garantir que a voz de nossos clientes seja ouvida com clareza e autoridade.
                </p>
              </div>
              
              <div className="mt-12 grid grid-cols-2 gap-8">
                <div>
                  <p className="text-4xl font-bold text-primary mb-2">12+</p>
                  <p className="text-sm text-zinc-500 uppercase tracking-wider font-semibold">Anos de experiência</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-primary mb-2">500+</p>
                  <p className="text-sm text-zinc-500 uppercase tracking-wider font-semibold">Casos resolvidos</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <DifferentialItem 
                icon={<Users size={20} />}
                title="Atendimento Humanizado"
                description="Cada cliente é único e recebe atenção personalizada."
              />
              <DifferentialItem 
                icon={<Shield size={20} />}
                title="Transparência Total"
                description="Informações claras sobre riscos e chances de êxito."
              />
              <DifferentialItem 
                icon={<Clock size={20} />}
                title="Agilidade no Retorno"
                description="Respostas rápidas e acompanhamento constante."
              />
              <DifferentialItem 
                icon={<CheckCircle2 size={20} />}
                title="Especialização"
                description="Foco em áreas específicas para maior profundidade técnica."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="atuacao" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">Áreas de Atuação</h2>
            <p className="text-zinc-500 max-w-2xl mx-auto">
              Oferecemos suporte jurídico especializado em diversas frentes, sempre com foco no melhor resultado para o cliente.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {expertise.map((item, index) => (
              <ExpertiseCard 
                key={index}
                title={item.title}
                description={item.description}
                icon={item.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">O que dizem nossos clientes</h2>
            <p className="text-zinc-400">A satisfação de quem confia em nosso trabalho é o nosso maior prêmio.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-6">Entre em contato</h2>
              <p className="text-zinc-600 mb-10 text-lg">
                Estamos prontos para analisar seu caso e oferecer a melhor estratégia jurídica. Preencha o formulário ou use nossos canais diretos.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center text-primary">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">Endereço</p>
                    <p className="text-zinc-600">Av. Paulista, 1000 - Bela Vista, São Paulo - SP</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center text-primary">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">Telefone</p>
                    <p className="text-zinc-600">(11) 99999-9999</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center text-primary">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900">E-mail</p>
                    <p className="text-zinc-600">contato@rodrigosilva.adv.br</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 rounded-2xl overflow-hidden border border-zinc-100 h-64 bg-zinc-100 relative">
                {/* Placeholder for Map */}
                <div className="absolute inset-0 flex items-center justify-center text-zinc-400 flex-col gap-2">
                  <MapPin size={48} />
                  <p className="font-medium">Mapa do Escritório</p>
                </div>
                <img 
                  src="https://picsum.photos/seed/map/800/400?blur=2" 
                  alt="Mapa" 
                  className="w-full h-full object-cover opacity-50"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="bg-zinc-50 p-8 md:p-12 rounded-[2rem] border border-zinc-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-zinc-900 mb-2">Nome Completo</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-6 py-4 rounded-xl bg-white border border-zinc-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-900 mb-2">Telefone / WhatsApp</label>
                  <input 
                    required
                    type="tel" 
                    className="w-full px-6 py-4 rounded-xl bg-white border border-zinc-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="(00) 00000-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-900 mb-2">Mensagem</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full px-6 py-4 rounded-xl bg-white border border-zinc-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                    placeholder="Como podemos ajudar?"
                  ></textarea>
                </div>
                
                <button 
                  disabled={formStatus !== 'idle'}
                  type="submit" 
                  className="w-full bg-primary text-white py-5 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
                >
                  {formStatus === 'idle' && <><Send size={20} /> Enviar Mensagem</>}
                  {formStatus === 'sending' && "Enviando..."}
                  {formStatus === 'success' && <><CheckCircle2 size={20} /> Mensagem Enviada!</>}
                </button>

                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-zinc-200"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold text-zinc-400">
                    <span className="bg-zinc-50 px-4">Ou se preferir</span>
                  </div>
                </div>

                <a 
                  href="https://wa.me/5500000000000" 
                  target="_blank"
                  className="w-full bg-emerald-500 text-white py-5 rounded-xl font-bold text-lg hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  Chamar no WhatsApp
                </a>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-50 border-t border-zinc-100 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <Scale className="text-primary" size={24} />
            <span className="font-bold text-lg tracking-tight text-zinc-900 uppercase">Dr. Rodrigo Silva</span>
          </div>
          
          <p className="text-zinc-500 text-sm text-center">
            © {new Date().getFullYear()} Rodrigo Silva Advocacia. Todos os direitos reservados. <br className="md:hidden" />
            OAB/SP 000.000
          </p>

          <div className="flex gap-6">
            <a href="#" className="text-zinc-400 hover:text-primary transition-colors"><ExternalLink size={20} /></a>
            <a href="#" className="text-zinc-400 hover:text-primary transition-colors"><MessageCircle size={20} /></a>
            <a href="#" className="text-zinc-400 hover:text-primary transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
