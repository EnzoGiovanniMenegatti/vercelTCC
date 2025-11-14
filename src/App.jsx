import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <div className="App">
      
      {/* --- HEADER --- */}
      <header className="header">
        <div className="container">
          <div className="logo">Bariatric Health Care</div>
          <nav>
            <ul>
              <li><a href="#home">Início</a></li>
              <li><a href="#problema">O Problema</a></li>
              <li><a href="#solucao">A Solução</a></li>
              <li><a href="#funcionalidades">Funcionalidades</a></li>
              <li><a href="#equipe">Equipe</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        {/* --- SEÇÃO HERO (HOME) --- */}
        <section id="home" className="hero">
          <div className="container">
            <h1>Bariatric Health Care</h1>
            [cite_start]<p className="subtitle">Ferramenta Mobile para Monitoramento e Acompanhamento de Pacientes Pós-Bariátricos [cite: 7]</p>
            <p>
              [cite_start]Um aplicativo focado em complementar o atendimento nutricional, visando monitorar sinais e sintomas relacionados à falta de macros e micronutrientes. [cite: 21]
            </p>
            <a href="#funcionalidades" className="btn-primary">Conheça as Funcionalidades</a>
          </div>
        </section>

        {/* --- SEÇÃO O PROBLEMA --- */}
        <section id="problema" className="section">
          <div className="container">
            <h2>O Problema</h2>
            <p>
              [cite_start]A obesidade é uma das doenças que mais cresce no Brasil, com 34% da população adulta apresentando algum grau em 2024. [cite: 54, 55] 
              [cite_start]A cirurgia bariátrica é um tratamento eficaz, mas apresenta riscos de longo prazo, como deficiências nutricionais e distúrbios psicológicos. [cite: 60, 61]
            </p>
            <p>
              [cite_start]Para garantir resultados, o acompanhamento multidisciplinar é fundamental para prevenir complicações e promover uma melhor qualidade de vida. [cite: 62]
            </p>
          </div>
        </section>

        {/* --- SEÇÃO A SOLUÇÃO --- */}
        <section id="solucao" className="section section-light">
          <div className="container">
            <h2>A Solução Proposta</h2>
            <p>
              [cite_start]O <strong>Bariatric Health Care</strong> é uma ferramenta mobile desenvolvida para auxiliar no acompanhamento pós-cirurgia bariátrica, melhorando a qualidade de vida de pacientes e profissionais da nutrição. [cite: 63, 66]
            </p>
            <p>
              [cite_start]Utilizando <strong>Flutter/Dart</strong> com backend em <strong>Firebase (BaaS)</strong>, o aplicativo serve como um complemento direto ao atendimento profissional. [cite: 20]
            </p>
            <div className="tech-stack">
              <span>Flutter</span>
              <span>Dart</span>
              <span>Firebase</span>
              [cite_start]<span>FlutterFlow [cite: 20]</span>
            </div>
          </div>
        </section>

        {/* --- SEÇÃO FUNCIONALIDADES --- */}
        <section id="funcionalidades" className="section">
          <div className="container">
            <h2>Funcionalidades Principais</h2>
            <div className="features-grid">
              
              <div className="feature-card">
                <h3>Para Pacientes</h3>
                <ul>
                  [cite_start]<li>Visualização do plano alimentar designado [cite: 108]</li>
                  [cite_start]<li>Registro de progresso (diário alimentar, peso, etc.) [cite: 109]</li>
                  [cite_start]<li>Preenchimento de questionários recorrentes de sintomas [cite: 22]</li>
                  [cite_start]<li>Comunicação direta com seu nutricionista [cite: 110]</li>
                  [cite_start]<li>Acesso ao perfil do profissional vinculado [cite: 111]</li>
                </ul>
              </div>
              
              <div className="feature-card">
                <h3>Para Nutricionistas</h3>
                <ul>
                  [cite_start]<li>Gestão da lista de pacientes vinculados [cite: 99]</li>
                  [cite_start]<li>Geração de relatórios de sintomas e nutrientes em PDF [cite: 22]</li>
                  [cite_start]<li>Visualização do histórico completo dos pacientes [cite: 100]</li>
                  [cite_start]<li>Recebimento de notificações (ex: primeiro login, formulários) [cite: 103]</li>
                  [cite_start]<li>Canal de comunicação seguro com pacientes [cite: 104]</li>
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* --- SEÇÃO EQUIPE --- */}
        <section id="equipe" className="section section-light">
          <div className="container text-center">
            <h2>Equipe de Desenvolvimento</h2>
            <p>Trabalho de Final de Curso de Bacharelado em Sistemas de Informação.</p>
            <ul className="team-list">
              [cite_start]<li>Enzo Giovanni Menegatti [cite: 5]</li>
              [cite_start]<li>Fernando Faria Hong [cite: 6]</li>
              [cite_start]<li>Luiz Gustavo Rocha Gomes [cite: 4]</li>
              [cite_start]<li>Matheus Mencinauski de Sousa [cite: 3]</li>
            </ul>
            [cite_start]<p><strong>Orientador:</strong> Prof. Terigi Augsto Scardovelli [cite: 15]</p>
            [cite_start]<p className="university">Universidade de Mogi das Cruzes [cite: 1]</p>
          </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} - Bariatric Health Care - TCC</p>
        </div>
      </footer>

    </div>
  );
}

export default App;