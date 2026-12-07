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
    { title: "Royal Binary | Crie sua conta e conheça as oportunidades" },
    { name: "description", content: "Crie sua conta na Royal Binary, conheça os planos e faça parte da comunidade. Confira as condições e os riscos antes de investir." },
    { property: "og:title", content: "Royal Binary | Crie sua conta e conheça as oportunidades" },
    { property: "og:description", content: "Conheça o modelo de divisão de lucros 50/50, os cursos e a mentoria da Royal Binary. Cadastre-se para acessar a comunidade." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const navigation = [{ label: "Como funciona", href: "#como-funciona" }, { label: "Sobre a Royal", href: "#sobre" }, { label: "Educação", href: "#educacao" }, { label: "Comunidade", href: "#comunidade" }];
const faqs = [
  ["Como funciona a divisão dos lucros?", "No modelo divulgado pela Royal Binary, um trader profissional opera em seu nome após a contratação. Quando há lucro, você fica com 50% e a empresa com os outros 50%. As operações também podem gerar perdas, e não há garantia de ganhos."],
  ["Quando posso solicitar um saque?", `O calendário divulgado pela empresa prevê saques nos dias ${royal.withdrawalDays.join(" e ")} de cada mês. Consulte no contrato as condições, os prazos de processamento e eventuais restrições.`],
  ["Qual é o valor mínimo para começar?", "Crie sua conta para consultar os planos e as condições disponíveis na plataforma. Os materiais divulgados não informam valores mínimos, preços ou prazos. Confira esses detalhes e leia o contrato antes de contratar."],
  ["Onde acompanho as operações?", "Segundo a Royal Binary, você pode acompanhar as operações em tempo real no Telegram, nos grupos de WhatsApp e no Instagram, junto com a análise de cada decisão. São informações publicadas pela empresa, não uma auditoria independente."],
  ["Como entro no grupo de WhatsApp?", "Primeiro, crie sua conta pelo botão de cadastro. Depois, volte a esta página e confirme que concluiu o cadastro para liberar o convite. A confirmação é declarada por você, sem verificação automática na plataforma."],
];

function Index() {
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const start = () => setRegistrationOpen(true);
  return <div className="royal-page">
    <header className="site-header"><a href="#" aria-label="Royal Binary, início"><img className="brand-logo" src={logo.url} alt="Royal Binary" /></a>
      <nav aria-label="Navegação principal" className="desktop-nav">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <div className="header-actions"><Button variant="royal" onClick={start}>Criar conta <ArrowUpRight /></Button><Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
      {menuOpen && <nav className="mobile-nav" aria-label="Navegação celular">{navigation.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>}
    </header>

    <main>
      <section className="royal-hero">
        <img className="hero-symbol" src={symbol.url} alt="Símbolo tridimensional Royal Binary" fetchPriority="high" />
        <div className="hero-inner"><div className="eyebrow"><span className="status-dot" /> OPERAÇÃO PROFISSIONAL. LUCROS COMPARTILHADOS.</div>
          <h1>Royal Binary<span>O futuro<br />já começou.</span></h1>
          <p className="hero-description">Você investe. Um profissional opera.<br />Os lucros são divididos <strong>50/50.</strong></p>
          <div className="hero-actions"><Button variant="royal" size="royal" onClick={start}>Criar minha conta <ArrowUpRight /></Button><Button variant="link" asChild><a href="#como-funciona">Conhecer a Royal <ArrowRight /></a></Button></div>
          <div className="hero-note"><ShieldCheck /><span>Confira as condições e o contrato.<br />Invista ciente dos riscos.</span></div>
        </div>
        <div className="hero-bottom"><span>ESTRATÉGIA & COMUNIDADE</span><a href="#como-funciona" aria-label="Ver como funciona"><ChevronDown /></a><span>SÃO PAULO, BRASIL</span></div>
      </section>

      <div className="facts-band"><div className="section-inner facts-grid"><div><Handshake /><p><strong>50 / 50</strong><span>Divisão dos lucros</span></p></div><div><CalendarDays /><p><strong>Dias 1 e 15</strong><span>Calendário de saques</span></p></div><div><Radio /><p><strong>Em tempo real</strong><span>Operações divulgadas*</span></p></div><div><GraduationCap /><p><strong>Além das operações</strong><span>Cursos e mentoria</span></p></div></div></div>

      <section id="como-funciona" className="content-section section-inner"><div className="section-heading"><div><span className="eyebrow">01 COMO FUNCIONA</span><h2>Você não opera.<br /><span className="text-muted-foreground">Você acompanha.</span></h2></div><p>Conheça os planos, entenda o contrato e acompanhe as operações de um profissional. Tudo começa com o seu cadastro.</p></div>
        <div className="process-grid">{[
          { icon: UserIcon, title: "Crie sua conta", text: "Dê o primeiro passo. Crie sua conta e confira os planos e as condições na plataforma." },
          { icon: Handshake, title: "Escolha com clareza", text: "Avalie o plano, a divisão dos lucros e os riscos. Leia o contrato antes de decidir." },
          { icon: TrendingUp, title: "Acompanhe as operações", text: "A Royal informa que um trader opera em seu nome. Você acompanha as análises pelos canais oficiais." },
        ].map((step, i) => <article className="process-item" key={step.title}><div className="process-top"><step.icon /><span>0{i + 1}</span></div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
        <p className="source-note">* Modelo e calendário informados pela empresa. Operações financeiras envolvem risco de perda; não há garantia de rentabilidade.</p>
      </section>

      <section id="sobre" className="about-section"><div className="section-inner about-grid"><div className="founder-image"><img src={sidnei.url} alt="Sidnei Oliveira, fundador da Royal Binary" loading="lazy" /><div className="founder-caption"><strong>Sidnei Oliveira</strong><span>Fundador da Royal Binary</span></div></div><div className="about-copy"><span className="eyebrow">02 SOBRE A ROYAL</span><h2>Conheça quem<br />comanda a Royal.</h2><p>À frente da Royal Binary está Sidnei Oliveira. Segundo a empresa, sua atuação como trader profissional começou em 2019.</p><p>Fundada em dezembro de 2025, a Royal reúne operações, cursos e mentoria em uma comunidade de investidores e gerentes. Conheça a proposta e veja se ela faz sentido para você.</p><div className="company-details"><ShieldCheck /><div><strong>Royal Binary LTDA</strong><span>CNPJ 64.020.950/0001-60</span><span>Avenida Paulista, 807 · São Paulo, SP</span></div></div><a className="text-link" href="https://royalbinary.io" target="_blank" rel="noopener noreferrer">Conhecer o site oficial <ArrowUpRight /></a></div></div></section>

      <section id="educacao" className="content-section section-inner"><div className="section-heading"><div><span className="eyebrow">03 EDUCAÇÃO</span><h2>Entenda o mercado.<br />Amplie sua visão.</h2></div><p>Comece pelo básico ou aprofunde seus estudos. Conheça os cursos e a mentoria da Royal Binary.</p></div><div className="education-grid">{[{ asset: basic, title: "Curso básico", type: "PRIMEIROS PASSOS", text: "Comece a entender o mercado financeiro." }, { asset: advanced, title: "Curso avançado", type: "APROFUNDAMENTO", text: "Dê o próximo passo nos seus estudos." }, { asset: mentorship, title: "Mentoria", type: "ACOMPANHAMENTO", text: "Aprofunde seu aprendizado com orientação." }].map(course => <article className="education-item" key={course.title}><div className="course-image"><img src={course.asset.url} alt={course.title + " Royal Binary"} loading="lazy" /></div><div className="course-content"><span className="eyebrow">{course.type}</span><h3>{course.title}</h3><p>{course.text}</p><Button variant="link" onClick={start}>Conhecer na plataforma <ArrowUpRight /></Button></div></article>)}</div><p className="source-note">Consulte conteúdo, disponibilidade e valores diretamente na plataforma.</p></section>

      <section id="comunidade" className="community-section"><div className="section-inner community-grid"><div><span className="eyebrow">04 COMUNIDADE</span><h2>Entre no grupo.<br />Fale com a equipe.</h2><p>Tire suas dúvidas com a equipe e acompanhe os comunicados e comprovantes publicados pela empresa. No WhatsApp, você também encontra outros investidores e gerentes da Royal.</p><ul className="community-list"><li><Check /> Comunicados e atualizações da equipe</li><li><Check /> Contato com a equipe para tirar dúvidas</li><li><Check /> Troca com investidores e gerentes</li></ul><Button variant="royal" size="royal" onClick={start}>Cadastrar e acessar o grupo <MessageCircle /></Button><span className="locked-note"><LockKeyhole /> Convite liberado após a confirmação do cadastro.</span></div><div className="community-visual"><Users className="community-big-icon" /><span className="eyebrow">COMUNIDADE ROYAL BINARY</span><h3>A Royal mais<br />perto de você.</h3><div className="community-label"><span className="status-dot" /> Investidores & gerentes</div><div className="manager-info"><h4>Quer atuar como gerente?</h4><p>Conheça o programa de indicação da Royal. Segundo a empresa, as comissões são pagas às sextas-feiras, e a pontuação considera contratos, planos, curso avançado e mentoria dos seus indicados.</p></div></div></div></section>

      <section className="content-section section-inner faq-section"><div><span className="eyebrow">05 DÚVIDAS FREQUENTES</span><h2>Suas dúvidas,<br />sem rodeios.</h2></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown /></summary><p>{answer}</p></details>)}</div></section>
      <section className="closing-section section-inner"><span className="eyebrow">SEU PRÓXIMO PASSO</span><h2>Seu primeiro passo é o cadastro.</h2><Button variant="royal" size="royal" onClick={start}>Criar minha conta <ArrowUpRight /></Button><p>Conheça os planos e entre para a comunidade Royal.</p></section>
    </main>
    <footer className="site-footer section-inner"><div className="footer-top"><img className="brand-logo" src={logo.url} alt="Royal Binary" /><span>Operação. Educação. Comunidade.</span><a href="https://royalbinary.io" target="_blank" rel="noopener noreferrer">Site oficial <ArrowUpRight /></a></div><div className="risk-notice"><ShieldCheck /><p><strong>Aviso de risco</strong> · Investimentos e operações de trading envolvem risco, inclusive de perda do capital. Resultados passados não garantem resultados futuros. As informações desta página se baseiam em materiais divulgados pela empresa e não constituem recomendação de investimento nem verificação independente. O registro de CNPJ não comprova autorização de órgãos reguladores.</p></div><div className="footer-bottom"><span>© {new Date().getFullYear()} · Página de indicação Royal Binary</span><span>CNPJ 64.020.950/0001-60</span></div></footer>
    <RegistrationDialog open={registrationOpen} onOpenChange={setRegistrationOpen} />
  </div>;
}

function UserIcon() { return <Users />; }
