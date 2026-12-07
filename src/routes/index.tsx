import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, GraduationCap, Handshake, LockKeyhole, Menu, MessageCircle, Radio, ShieldCheck, TrendingUp, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RegistrationDialog } from "@/components/registration-dialog";
import logo from "@/assets/royal-logo.png.asset.json";
import symbol from "@/assets/royal-symbol.png.asset.json";
import sidnei from "@/assets/sidnei.png.asset.json";
import basic from "@/assets/curso-basico.png.asset.json";
import advanced from "@/assets/curso-avancado.png.asset.json";
import mentorship from "@/assets/mentoria.png.asset.json";
import { royal } from "@/lib/royal";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Royal Binary | Conheça, cadastre-se e faça parte" },
    { name: "description", content: "Conheça o modelo de operação da Royal Binary, os cursos e a comunidade. Cadastre-se e consulte as condições e os riscos antes de investir." },
    { property: "og:title", content: "Royal Binary | Conheça, cadastre-se e faça parte" },
    { property: "og:description", content: "Operação profissional, divisão de lucros 50/50 e educação financeira. Conheça a Royal Binary e acesse a comunidade após o cadastro." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const navigation = [{ label: "Como funciona", href: "#como-funciona" }, { label: "Sobre a Royal", href: "#sobre" }, { label: "Educação", href: "#educacao" }, { label: "Comunidade", href: "#comunidade" }];
const faqs = [
  ["Como funciona a divisão dos lucros?", "Segundo a empresa, o investidor assina um contrato e um trader profissional opera em seu nome. Quando há lucro, 50% ficam com o investidor e 50% com a Royal Binary. Essa divisão não garante ganhos nem elimina o risco de perdas."],
  ["Quando posso solicitar um saque?", `O calendário divulgado pela empresa prevê saques nos dias ${royal.withdrawalDays.join(" e ")} de cada mês. Consulte no contrato as condições, os prazos de processamento e eventuais restrições.`],
  ["Qual é o valor mínimo para começar?", "Os materiais apresentados não informam preços, valores mínimos ou prazos dos planos. Consulte essas condições diretamente na plataforma e leia o contrato antes de contratar."],
  ["Onde acompanho as operações?", "A empresa informa que publica cada operação em tempo real no Telegram, nos grupos de WhatsApp e no Instagram, com a análise que justificou a decisão. Essas informações são divulgadas pela própria empresa e não equivalem a uma auditoria independente."],
  ["Como entro no grupo de WhatsApp?", "Primeiro, crie sua conta pelo botão de cadastro. Depois, volte a esta página e confirme que concluiu o cadastro para liberar o convite. A confirmação é declarada por você, sem verificação automática na plataforma."],
];

function Index() {
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const start = () => setRegistrationOpen(true);
  return <div className="royal-page">
    <header className="site-header"><a href="#" aria-label="Royal Binary — início"><img className="brand-logo" src={logo.url} alt="Royal Binary" /></a>
      <nav aria-label="Navegação principal" className="desktop-nav">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <div className="header-actions"><Button variant="royal" onClick={start}>Criar conta <ArrowUpRight /></Button><Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
      {menuOpen && <nav className="mobile-nav" aria-label="Navegação celular">{navigation.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>}
    </header>

    <main>
      <section className="royal-hero">
        <img className="hero-symbol" src={symbol.url} alt="Símbolo tridimensional Royal Binary" fetchPriority="high" />
        <div className="hero-inner"><div className="eyebrow"><span className="status-dot" /> OPERAÇÃO PROFISSIONAL. CONEXÃO REAL.</div>
          <h1>Royal Binary<span>O futuro<br />já começou.</span></h1>
          <p className="hero-description">Você investe. Um profissional opera.<br />Os lucros são divididos <strong>50/50.</strong></p>
          <div className="hero-actions"><Button variant="royal" size="royal" onClick={start}>Criar minha conta <ArrowUpRight /></Button><Button variant="link" asChild><a href="#como-funciona">Conhecer a Royal <ArrowRight /></a></Button></div>
          <div className="hero-note"><ShieldCheck /><span>Conheça o modelo. Leia o contrato.<br />Decida com informação.</span></div>
        </div>
        <div className="hero-bottom"><span>ESTRATÉGIA & COMUNIDADE</span><a href="#como-funciona" aria-label="Ver como funciona"><ChevronDown /></a><span>SÃO PAULO, BRASIL</span></div>
      </section>

      <div className="facts-band"><div className="section-inner facts-grid"><div><Handshake /><p><strong>50 / 50</strong><span>Divisão dos lucros</span></p></div><div><CalendarDays /><p><strong>Dias 1 e 15</strong><span>Calendário de saques</span></p></div><div><Radio /><p><strong>Em tempo real</strong><span>Operações divulgadas*</span></p></div><div><GraduationCap /><p><strong>Além das operações</strong><span>Cursos e mentoria</span></p></div></div></div>

      <section id="como-funciona" className="content-section section-inner"><div className="section-heading"><div><span className="eyebrow">01 — COMO FUNCIONA</span><h2>Um modelo simples.<br /><span className="text-muted-foreground">Uma decisão consciente.</span></h2></div><p>Da criação da conta ao acompanhamento das operações, conheça o caminho divulgado pela Royal Binary.</p></div>
        <div className="process-grid">{[
          { icon: UserIcon, title: "Crie sua conta", text: "Cadastre-se na plataforma e conheça os planos e as condições disponíveis." },
          { icon: Handshake, title: "Conheça o contrato", text: "Leia as condições de investimento, os riscos e a divisão dos lucros antes de contratar." },
          { icon: TrendingUp, title: "Acompanhe as operações", text: "Segundo a empresa, um trader opera em seu nome e compartilha as análises nos canais oficiais." },
        ].map((step, i) => <article className="process-item" key={step.title}><div className="process-top"><step.icon /><span>0{i + 1}</span></div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
        <p className="source-note">* Modelo e calendário informados pela empresa. Operações financeiras envolvem risco de perda; não há garantia de rentabilidade.</p>
      </section>

      <section id="sobre" className="about-section"><div className="section-inner about-grid"><div className="founder-image"><img src={sidnei.url} alt="Sidnei Oliveira, fundador da Royal Binary" loading="lazy" /><div className="founder-caption"><strong>Sidnei Oliveira</strong><span>Fundador da Royal Binary</span></div></div><div className="about-copy"><span className="eyebrow">02 — SOBRE A ROYAL</span><h2>Estratégia tem<br />quem está à frente.</h2><p>A Royal Binary é comandada por Sidnei Oliveira, que se apresenta como trader profissional desde 2019.</p><p>Fundada em dezembro de 2025, a empresa reúne operação profissional, educação e uma comunidade de investidores e gerentes.</p><div className="company-details"><ShieldCheck /><div><strong>Royal Binary LTDA</strong><span>CNPJ 64.020.950/0001-60</span><span>Avenida Paulista, 807 · São Paulo, SP</span></div></div><a className="text-link" href="https://royalbinary.io" target="_blank" rel="noopener noreferrer">Conhecer o site oficial <ArrowUpRight /></a></div></div></section>

      <section id="educacao" className="content-section section-inner"><div className="section-heading"><div><span className="eyebrow">03 — EDUCAÇÃO</span><h2>Conhecimento faz<br />parte da jornada.</h2></div><p>Do primeiro contato com o mercado ao aprofundamento da sua estratégia.</p></div><div className="education-grid">{[{ asset: basic, title: "Curso básico", type: "PRIMEIROS PASSOS", text: "Uma introdução ao universo do mercado financeiro." }, { asset: advanced, title: "Curso avançado", type: "APROFUNDAMENTO", text: "Conhecimento para avançar na sua formação." }, { asset: mentorship, title: "Mentoria", type: "ACOMPANHAMENTO", text: "Uma jornada de aprendizado com orientação." }].map(course => <article className="education-item" key={course.title}><div className="course-image"><img src={course.asset.url} alt={course.title + " Royal Binary"} loading="lazy" /></div><div className="course-content"><span className="eyebrow">{course.type}</span><h3>{course.title}</h3><p>{course.text}</p><Button variant="link" onClick={start}>Consultar na plataforma <ArrowUpRight /></Button></div></article>)}</div><p className="source-note">Consulte conteúdo, disponibilidade e valores diretamente na plataforma.</p></section>

      <section id="comunidade" className="community-section"><div className="section-inner community-grid"><div><span className="eyebrow">04 — COMUNIDADE</span><h2>Você não precisa<br />caminhar sozinho.</h2><p>Investidores e gerentes se encontram no WhatsApp para acompanhar comunicados, comprovantes de pagamento publicados pela empresa e conversar com a equipe.</p><ul className="community-list"><li><Check /> Comunicados e atualizações da equipe</li><li><Check /> Espaço para tirar dúvidas</li><li><Check /> Conexão com investidores e gerentes</li></ul><Button variant="royal" size="royal" onClick={start}>Cadastrar e acessar o grupo <MessageCircle /></Button><span className="locked-note"><LockKeyhole /> Convite liberado após a confirmação do cadastro.</span></div><div className="community-visual"><Users className="community-big-icon" /><span className="eyebrow">COMUNIDADE ROYAL BINARY</span><h3>Conexão que<br />aproxima.</h3><div className="community-label"><span className="status-dot" /> Investidores & gerentes</div><div className="manager-info"><h4>Para quem conecta pessoas</h4><p>Segundo os comunicados da empresa, as comissões dos gerentes são pagas às sextas-feiras. A pontuação considera contratos, planos, curso avançado e mentoria dos indicados.</p></div></div></div></section>

      <section className="content-section section-inner faq-section"><div><span className="eyebrow">05 — DÚVIDAS FREQUENTES</span><h2>Antes de começar,<br />entenda os detalhes.</h2></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown /></summary><p>{answer}</p></details>)}</div></section>
      <section className="closing-section section-inner"><span className="eyebrow">SEU PRÓXIMO PASSO</span><h2>Conheça. Avalie. Faça parte.</h2><Button variant="royal" size="royal" onClick={start}>Criar minha conta <ArrowUpRight /></Button><p>Sem promessas. Com informação para sua decisão.</p></section>
    </main>
    <footer className="site-footer section-inner"><div className="footer-top"><img className="brand-logo" src={logo.url} alt="Royal Binary" /><span>Operação. Educação. Comunidade.</span><a href="https://royalbinary.io" target="_blank" rel="noopener noreferrer">Site oficial <ArrowUpRight /></a></div><div className="risk-notice"><ShieldCheck /><p><strong>Aviso de risco</strong> · Investimentos e operações de trading envolvem risco, inclusive de perda do capital. Resultados passados não garantem resultados futuros. As informações desta página se baseiam em materiais divulgados pela empresa e não constituem recomendação de investimento nem verificação independente. O registro de CNPJ não comprova autorização de órgãos reguladores.</p></div><div className="footer-bottom"><span>© {new Date().getFullYear()} · Página de indicação Royal Binary</span><span>CNPJ 64.020.950/0001-60</span></div></footer>
    <RegistrationDialog open={registrationOpen} onOpenChange={setRegistrationOpen} />
  </div>;
}

function UserIcon() { return <Users />; }
