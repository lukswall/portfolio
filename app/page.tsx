const skills = [
  "React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3",
  "Sass / SCSS", "Tailwind CSS", "Styled Components", "Jest", "Git", "Docker",
];

const tools = ["Azure DevOps", "Jira", "Linear", "Postman", "Figma", "SonarQube", "Slack", "Microsoft Teams"];

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

function LinkedInIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6.5 8.5V18M6.5 5.5v.01M10.5 18v-5.2c0-2.9 4.5-3.1 4.5.2v5M10.5 9v9M3 3h18v18H3z" /></svg>;
}

export default function Home() {
  return (
    <main>
      <header className="nav shell">
        <a className="brand" href="#inicio" aria-label="Início"><span>LW</span> Lucas Wallace</a>
        <nav aria-label="Navegação principal">
          <a href="#sobre">Sobre</a><a href="#experiencia">Experiência</a><a href="#habilidades">Habilidades</a>
        </nav>
        <a className="navContact" href="mailto:lucas.wallace99@gmail.com">Vamos conversar <ArrowIcon /></a>
      </header>

      <section className="hero shell" id="inicio">
        <div className="heroCopy">
          <p className="eyebrow"><span /> Disponível para novos desafios</p>
          <h1>Eu construo experiências digitais que <em>fazem sentido.</em></h1>
          <p className="intro">Desenvolvedor Front-end especializado em transformar ideias em interfaces modernas, rápidas e escaláveis com React, Next.js e TypeScript.</p>
          <div className="heroActions">
            <a className="primary" href="mailto:lucas.wallace99@gmail.com">Entre em contato <ArrowIcon /></a>
            <a className="secondary" href="https://www.linkedin.com/in/lucaswallacesilva" target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>
          </div>
        </div>
        <div className="heroVisual" aria-hidden="true">
          <div className="orb orbOne" /><div className="orb orbTwo" />
          <div className="codeCard">
            <div className="dots"><i /><i /><i /></div>
            <pre><span className="purple">const</span> developer = {'{'}{"\n"}  name: <span className="green">&quot;Lucas Wallace&quot;</span>,{"\n"}  focus: <span className="green">&quot;Front-end&quot;</span>,{"\n"}  stack: [<span className="green">&quot;React&quot;</span>, <span className="green">&quot;Next.js&quot;</span>],{"\n"}  passion: <span className="green">&quot;Great experiences&quot;</span>{"\n"}{'}'};</pre>
          </div>
          <div className="floatTag tagReact">⚛ <b>React</b></div><div className="floatTag tagTs"><b>TS</b> TypeScript</div>
        </div>
        <div className="scrollHint"><span /> role para descobrir</div>
      </section>

      <section className="section shell" id="sobre">
        <div className="sectionLabel"><span>01</span> SOBRE MIM</div>
        <div className="aboutGrid">
          <h2>Código bem feito.<br /><em>Experiências melhores.</em></h2>
          <div className="aboutText">
            <p>Sou Desenvolvedor Front-end com <strong>quase 4 anos de experiência</strong> criando e evoluindo aplicações web. Gosto de transformar problemas complexos em interfaces claras, responsivas e fáceis de usar.</p>
            <p>Trabalho do planejamento ao deploy, colaborando com times multidisciplinares e mantendo atenção especial à qualidade, componentização e escalabilidade.</p>
            <div className="stats"><div><b>4</b><span>anos de<br />experiência</span></div><div><b>12+</b><span>tecnologias<br />no dia a dia</span></div><div><b>100%</b><span>foco em<br />qualidade</span></div></div>
          </div>
        </div>
      </section>

      <section className="section experience" id="experiencia"><div className="shell">
        <div className="sectionLabel"><span>02</span> EXPERIÊNCIA</div>
        <div className="experienceGrid">
          <div><p className="period">NOV 2022 — JUN 2026</p><h2>TicketSports</h2><p className="role">Desenvolvedor Front-end</p></div>
          <div className="jobDetail"><p>Desenvolvimento e evolução de aplicações com React e Next.js, criando experiências para produtos em produção.</p><ul><li>Interfaces responsivas integradas a APIs REST</li><li>Componentes reutilizáveis e Design System</li><li>Code review, testes com Jest e deploys</li><li>Colaboração em times Scrum e Kanban</li></ul></div>
        </div>
      </div></section>

      <section className="section shell" id="habilidades">
        <div className="sectionLabel"><span>03</span> HABILIDADES</div>
        <div className="skillsHeader"><h2>Minha caixa de<br /><em>ferramentas.</em></h2><p>Tecnologias e práticas que uso para construir produtos digitais consistentes.</p></div>
        <div className="skillGroups"><div><h3>Desenvolvimento</h3><div className="chips">{skills.map(skill => <span key={skill}>{skill}</span>)}</div></div><div><h3>Ferramentas & colaboração</h3><div className="chips muted">{tools.map(tool => <span key={tool}>{tool}</span>)}</div></div></div>
      </section>

      <section className="contact"><div className="shell contactInner"><p className="eyebrow"><span /> VAMOS CRIAR ALGO JUNTOS?</p><h2>Tem uma ideia ou oportunidade?<br /><em>Vamos conversar.</em></h2><a className="primary light" href="mailto:lucas.wallace99@gmail.com">lucas.wallace99@gmail.com <ArrowIcon /></a></div></section>
      <footer className="shell"><span>© 2026 Lucas Wallace</span><span>Suzano — SP, Brasil</span><a href="https://www.linkedin.com/in/lucaswallacesilva" target="_blank" rel="noreferrer">LinkedIn ↗</a></footer>
    </main>
  );
}
