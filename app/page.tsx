import MarketPanel from "./components/MarketPanel";

const services = [
  ["01", "Governança corporativa", "Modelos de decisão, controles e integridade orientados à proteção patrimonial, à transparência e à geração de valor."],
  ["02", "Gestão de marcas", "Arquitetura, posicionamento e reputação de marca alinhados à estratégia corporativa e aos objetivos de mercado."],
  ["03", "Processos e certificações", "Estruturação e padronização de processos, com preparação técnica para sistemas de gestão e certificações."],
  ["04", "Planejamento tributário global", "Estratégias tributárias responsáveis para operações nacionais e internacionais, com foco em eficiência e conformidade."],
  ["05", "Assessoria empresarial", "Acompanhamento executivo para converter diretrizes estratégicas em decisões, metas e desempenho mensurável."],
  ["06", "Consultoria especializada", "Soluções sob medida para expansão, reorganização, conformidade, investimentos e desenvolvimento empresarial."],
];

const sectors = [
  { tag: "MINERAÇÃO", title: "Minerais que movem a nova economia", text: "Estratégia e governança para projetos de ouro, cobre, estanho, minerais críticos e terras raras — da estrutura empresarial à preparação para investidores." },
  { tag: "INDÚSTRIA · ECCOBIO", title: "Equipamentos e soluções para mineração", text: "A Eccobio é uma indústria assessorada pela Company, especializada em equipamentos industriais, tratamento de água, recuperação de recursos e módulos de processamento hidrometalúrgico." },
  { tag: "TECNOLOGIA MINERAL", title: "Laboratórios de hidrometalurgia", text: "Planejamento empresarial para ambientes de pesquisa, desenvolvimento, testes metalúrgicos e soluções de recuperação mineral." },
  { tag: "FINTECH & SAAS · C88", title: "C88 Pay e C88 Tech", text: "Ecossistema digital assessorado pela Company: C88 Pay, fintech de meios de pagamento; e C88 Tech, empresa de tecnologia e SaaS responsável pelos produtos HUG Food e HUG Moby." },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Company Business Holding — início">
          <img src="/company-business-logo.png" alt="Company Business Holding" />
        </a>
        <nav aria-label="Navegação principal">
          <a href="#empresa">Empresa</a><a href="#servicos">Serviços</a><a href="#setores">Setores</a><a href="#mercado">Mercado</a><a href="/politicas">Governança</a><a href="#contato">Contato</a>
        </nav>
        <a className="navCta" href="/portal">Portal do Cliente <span>↗</span></a>
      </header>

      <section className="hero" id="inicio">
        <div className="heroGrid">
          <div className="eyebrow"><span></span> INNOVATION AND GROWTH</div>
          <h1 className="heroQuote">“Estratégia e governança”<br/><em>Gerando cultura corporativa de valor</em></h1>
          <p>Assessoria empresarial especializada em negócios complexos nos setores de mineração, indústria, tecnologia mineral, fintech e SaaS.</p>
          <div className="heroActions"><a className="primary" href="#servicos">Conheça nossa atuação <b>→</b></a><a className="textLink" href="#empresa">Sobre a Company <span>↓</span></a></div>
        </div>
        <div className="heroArt" aria-hidden="true"><div className="orangeBlock"></div><div className="goldBlock"></div><div className="line l1"></div><div className="line l2"></div><div className="line l3"></div><div className="heroNumber">CB<span>H</span></div></div>
        <div className="heroFoot"><span>Barueri · São Paulo · Brasil</span><span>Assessoria e consultoria empresarial</span></div>
      </section>

      <section className="statement" id="empresa">
        <div className="sectionLabel">QUEM SOMOS</div>
        <div><h2>Visão integrada para decisões empresariais de alto impacto.</h2><p>Fundada em <strong>11 de janeiro de 2011</strong>, a Company Business Holding é uma assessoria empresarial independente que atua ao lado de acionistas, conselhos e executivos na estruturação de organizações, mitigação de riscos e construção de valor sustentável.</p><p>Integramos governança, estratégia, marcas, processos, certificações e planejamento tributário em um modelo executivo de gestão.</p><div className="historyStamp"><b>2011</b><span>Início de uma trajetória dedicada à estratégia, à confiança e ao desenvolvimento empresarial.</span></div><a className="inlineLink" href="#contato">Converse com nossos especialistas <span>→</span></a></div>
      </section>

      <section className="brandOrigin">
        <div className="originVisual"><img src="/company-business-logo.png" alt="Marca Company Business Holding" /></div>
        <div className="originText"><span className="kicker">ORIGEM DA MARCA</span><h2>Uma identidade criada para conectar estratégia, estrutura e evolução.</h2><p>A Company Business Holding nasceu em 11 de janeiro de 2011 com o propósito de apoiar empresas em decisões que exigem visão integrada, confiança e capacidade de execução.</p><p>O símbolo da marca representa a conexão entre diferentes competências e organizações. Suas formas interligadas traduzem parceria, continuidade e solidez; o movimento ascendente expressa inovação e crescimento. O azul comunica confiança, inteligência e visão estratégica, enquanto o cinza reforça equilíbrio, experiência e governança.</p><blockquote>Company Business Holding — <strong>Innovation and Growth.</strong></blockquote></div>
      </section>

      <section className="leadership">
        <div className="leaderPhoto"><img src="/demair-vauz-ceo-portrait.png" alt="Demair Vauz da Silva, CEO da Company Business Holding" /><img className="leaderSecondary" src="/demair-vauz-ceo-executive.png" alt="Demair Vauz da Silva em atividade executiva" /></div>
        <div className="leaderText"><span className="kicker">CEO DA COMPANY BUSINESS HOLDING</span><h2>Demair Vauz da Silva</h2><h3>Fundador e CEO · Company Business Holding</h3><blockquote>“Transformamos conhecimento, governança e estratégia em estruturas empresariais preparadas para crescer e gerar valor.”</blockquote><p>À frente da Company Business Holding, conduz projetos de assessoria e consultoria empresarial com atuação integrada em governança corporativa, planejamento tributário, mineração, indústria, fintech e ecossistemas SaaS.</p></div>
      </section>

      <section className="services" id="servicos">
        <div className="sectionHead"><div><span className="kicker">COMO CRIAMOS VALOR</span><h2>Competências integradas à estratégia.</h2></div><p>Combinamos conhecimento técnico, visão setorial e atuação próxima à liderança para entregar soluções adequadas a cada estágio do negócio.</p></div>
        <div className="serviceGrid">{services.map(([n,t,d]) => <article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><a href="#contato" aria-label={`Saiba mais sobre ${t}`}>↗</a></article>)}</div>
      </section>

      <section className="transactions" id="transacoes">
        <div className="transactionTitle"><span className="kicker">TRANSAÇÕES E CRESCIMENTO</span><h2>Assessoria executiva para decisões financeiras e movimentos estratégicos.</h2><p>Conduzimos processos com independência, confidencialidade e visão multidisciplinar, da preparação da empresa à concretização da operação.</p></div>
        <div className="transactionFlow"><article><span>01</span><h3>Preparação estratégica</h3><p>Definição de objetivos, avaliação indicativa, organização das informações e identificação de potenciais parceiros.</p></article><article><span>02</span><h3>Diagnóstico e due diligence</h3><p>Análise financeira, tributária, trabalhista, operacional e comercial, com avaliação de endividamento, capital de giro e qualidade do EBITDA.</p></article><article><span>03</span><h3>Negociação e execução</h3><p>Estruturação de propostas, apoio às negociações, avaliação de alternativas e acompanhamento até a conclusão da operação.</p></article></div>
        <div className="solutionGrid"><div><small>CORPORATE FINANCE</small><h3>Fusões e aquisições</h3><p>Assessoria em compra, venda, combinação de negócios e reorganizações societárias.</p></div><div><small>CAPITAL</small><h3>Captação de recursos</h3><p>Preparação empresarial e aproximação de fontes de capital adequadas à expansão ou reestruturação.</p></div><div><small>PERFORMANCE</small><h3>Reestruturação</h3><p>Soluções para recuperação financeira, reorganização operacional e preservação das funções essenciais.</p></div><div><small>DATA & ANALYTICS</small><h3>Inteligência para decisões</h3><p>Análise de dados, indicadores financeiros e métricas de valor para apoiar decisões executivas.</p></div></div>
        <div className="companyReach"><div><span>158</span><p>escritórios parceiros no Brasil</p></div><div><span>10</span><p>escritórios no Brasil</p></div><div><span>100</span><p>profissionais no Brasil</p></div><div><span>300</span><p>clientes atendidos</p></div><div><span>US$ 1,3 bi</span><p>de receita global</p></div></div>
        <p className="reachNote">Alcance institucional informado pela Company Business Holding.</p>
      </section>

      <section className="sectors" id="setores">
        <div className="sectionLabel light">SETORES DE ATUAÇÃO</div>
        <div className="sectorIntro"><h2>Experiência setorial para<br/>ambientes de alta complexidade.</h2><p>Atuamos nos desafios regulatórios, operacionais, financeiros e tecnológicos de negócios intensivos em capital e inovação.</p></div>
        <div className="sectorList">{sectors.map((s,i) => <article className={i===0?"miningBanner":i===1?"eccobioBanner":i===2?"mineralBanner":i===3?"c88Banner":""} key={s.tag}><div className={`sectorVisual v${i+1}`}><span>{String(i+1).padStart(2,"0")}</span>{i===0&&<><b className="visualCaption">BLEND CONCENTRADA POLIMETÁLICA</b><strong className="licensingBadge">ÁREAS EM PROCESSO DE LICENCIAMENTO E PESQUISAS</strong></>}{i===1&&<b className="visualCaption">ECCOBIO · NOSSA HISTÓRIA</b>}{i===2&&<b className="visualCaption">CENTRO DE HIDROMETALURGIA</b>}{i===3&&<b className="visualCaption">C88 PAY + C88 TECH</b>}</div><div><small>{s.tag}</small><h3>{s.title}</h3><p>{s.text}</p><a href={i===0?"/mineracao":i===1?"/eccobio":i===2?"/tecnologia-mineral":i===3?"/c88":"#contato"}>{i===1?"Explorar Eccobio":"Explorar atuação"} <span>→</span></a></div></article>)}</div>
      </section>

      <MarketPanel />

      <section className="insight"><span>VISÃO COMPANY</span><blockquote>“Governança não é burocracia. É a disciplina que permite ao negócio crescer com clareza, confiança e propósito.”</blockquote><a className="policyCta" href="/politicas">Conheça nossas políticas de governança e integridade →</a></section>

      <section className="contact" id="contato"><div><span className="kicker">CONTATO EXECUTIVO</span><h2>Estruture hoje as decisões que sustentarão o próximo ciclo do seu negócio.</h2><div className="legalInfo"><span>NOME FANTASIA</span><b>Company Business Holding</b><span>CNPJ</span><b>05.965.819/0001-07</b><span>LOCALIZAÇÃO</span><b>Barueri · São Paulo · Brasil</b></div></div><div><p>Apresente-nos o contexto da sua organização. Nossa equipe avaliará como a experiência da Company pode apoiar seus objetivos estratégicos.</p><div className="contactActions"><a className="primary dark" href="tel:08000888880">Ligar: 0800 088 8880 <b>↗</b></a><a className="whatsapp" href="https://wa.me/558000888880" target="_blank" rel="noreferrer">WhatsApp: 0800 088 8880 <b>↗</b></a><a className="mailLink" href="mailto:contato@companybusiness.com.br">contato@companybusiness.com.br</a></div></div></section>

      <footer><div className="brand footerBrand"><img src="/company-business-footer-logo.jpg" alt="Company Business Holding" /></div><p><strong>Innovation and Growth</strong><br/>Governança · Estratégia · Valor<br/>Fundada em 11 de janeiro de 2011<br/>CNPJ 05.965.819/0001-07 · Barueri/SP</p><p>© 2026 Company Business Holding. Todos os direitos reservados.</p></footer>
    </main>
  );
}
