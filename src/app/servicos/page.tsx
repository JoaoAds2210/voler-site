import { Server, Cloud, Sparkles, Shield, Cpu, Check, Terminal, Users, PhoneCall, Brain, CheckCircle } from "lucide-react";
import styles from "./page.module.css";

export default function Servicos() {
  const workspacePlans = [
    {
      name: "Starter",
      storage: "30 GB / usuário",
      features: [
        "E-mail comercial personalizado",
        "IA Gemini integrada no Gmail",
        "Chat com IA no app do Gemini",
        "Meet: até 100 participantes",
        "Controles básicos de segurança",
      ],
      price: "Ideal para microempresas",
      featured: false,
    },
    {
      name: "Standard",
      storage: "2 TB / usuário",
      features: [
        "E-mail com mala direta e layouts",
        "IA Gemini integrada (Docs, Meet, etc.)",
        "Meet: até 150 participantes + gravação",
        "Agendamentos e assinatura eletrônica",
        "Ferramentas de migração inclusas",
      ],
      price: "Recomendado para times",
      featured: true,
    },
    {
      name: "Plus",
      storage: "5 TB / usuário",
      features: [
        "E-mail comercial + e-discovery",
        "Meet: até 500 participantes + presença",
        "Google Vault (arquivamento de dados)",
        "Gerenciamento avançado de endpoints",
        "Segurança aprimorada e LDAP seguro",
      ],
      price: "Para empresas consolidadas",
      featured: false,
    },
    {
      name: "Enterprise",
      storage: "5 TB ou mais (escalável)",
      features: [
        "E-mail com Criptografia S/MIME",
        "Meet: até 1.000 participantes + broadcast",
        "Prevenção contra perda de dados (DLP)",
        "Classificação inteligente por IA no Drive",
        "Suporte avançado prioritário",
      ],
      price: "Solução sob medida",
      featured: false,
    },
  ];

  return (
    <>
      {/* Subpage Hero Header */}
      <header className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>Nossos Serviços</h1>
          <p className={styles.heroSubtitle}>
            Descubra as soluções sob medida da Voler Cloud para impulsionar a inovação, segurança e performance financeira da sua empresa.
          </p>
        </div>
      </header>

      {/* Google Cloud Platform (GCP) */}
      <section id="google-cloud" className={styles.serviceSection}>
        <div className="container">
          <div className={styles.serviceHeader}>
            <Server className={styles.serviceIcon} size={36} />
            <h2 className={styles.serviceTitle}>Google Cloud Platform (GCP)</h2>
          </div>
          <p className={styles.serviceSubtitle}>
            Construa, inove e escale com segurança na infraestrutura de nuvem mais avançada e flexível do mercado global.
          </p>

          <div className={styles.splitGrid}>
            <div className={styles.splitContent}>
              <p className={styles.paragraph}>
                Mover sua TI para a nuvem não deve ser uma caixa-preta técnica ou financeira. Com a Voler Cloud, estruturamos uma jornada transparente e segura para que sua empresa extraia o máximo de desempenho e elimine desperdícios financeiros (FinOps).
              </p>
              <p className={styles.paragraph}>
                Seja operando com Máquinas Virtuais (Compute Engine), contêineres resilientes (Kubernetes - GKE) ou soluções Serverless, garantimos alta disponibilidade com latência mínima graças à rede de fibra óptica global do Google.
              </p>
              <div>
                <a
                  href="https://wa.me/5511958033100?text=Olá, gostaria de falar com um especialista sobre projetos Google Cloud para minha empresa."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta"
                >
                  Simular Custos no GCP
                </a>
              </div>
            </div>

            <div>
              <ul className={styles.bulletList}>
                <li className={styles.bulletItem}>
                  <Check className={styles.bulletIcon} size={20} />
                  <div className={styles.bulletText}>
                    <strong>Infraestrutura Escalável:</strong> Aumento e redução de capacidade computacional automaticamente de acordo com as flutuações de demanda em tempo real.
                  </div>
                </li>
                <li className={styles.bulletItem}>
                  <Check className={styles.bulletIcon} size={20} />
                  <div className={styles.bulletText}>
                    <strong>Confiança Zero (Zero Trust):</strong> Proteção e isolamento de dados baseados no modelo global de segurança avançada do próprio Google.
                  </div>
                </li>
                <li className={styles.bulletItem}>
                  <Check className={styles.bulletIcon} size={20} />
                  <div className={styles.bulletText}>
                    <strong>Migração sem Downtime:</strong> Transições suaves de bancos de dados corporativos e sistemas legados sem interrupção de suas atividades de negócio.
                  </div>
                </li>
                <li className={styles.bulletItem}>
                  <Check className={styles.bulletIcon} size={20} />
                  <div className={styles.bulletText}>
                    <strong>Previsibilidade com Calculadora GCP:</strong> Análise financeira preliminar transparente para simular cenários de gastos reais antes do início do projeto.
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Google Workspace */}
      <section id="google-workspace" className={styles.serviceSection}>
        <div className="container">
          <div className={styles.serviceHeader}>
            <Cloud className={styles.serviceIcon} size={36} />
            <h2 className={styles.serviceTitle}>Google Workspace</h2>
          </div>
          <p className={styles.serviceSubtitle}>
            Trabalhe online com colaboração em tempo real, segurança máxima e produtividade multiplicada em um só lugar.
          </p>

          <p className={styles.paragraph} style={{ maxWidth: "800px", marginBottom: "2rem" }}>
            Profissionalize a comunicação da sua empresa com e-mails corporativos personalizados sob o seu domínio e conecte seu time em qualquer lugar, com ou sem internet. O Google Workspace integra mais de 12 ferramentas poderosas de comunicação, armazenamento e gestão do tempo.
          </p>

          <div className={styles.pricingGrid}>
            {workspacePlans.map((plan) => (
              <div
                key={plan.name}
                className={`${styles.pricingCard} ${plan.featured ? styles.pricingFeatured : ""}`}
              >
                {plan.featured && <div className={styles.badgePopular}>Recomendado</div>}
                <h3 className={styles.planName}>{plan.name}</h3>
                <div className={styles.planPrice}>
                  <span className={styles.priceVal}>{plan.price}</span>
                  <div style={{ fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: "bold", marginTop: "0.3rem" }}>
                    Armazenamento: {plan.storage}
                  </div>
                </div>
                <ul className={styles.planFeatures}>
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className={styles.planFeatureItem}>
                      <CheckCircle className={styles.planFeatureIcon} size={14} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/5511958033100?text=Olá, gostaria de saber mais sobre o plano Google Workspace ${plan.name} para minha empresa.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta"
                  style={{ width: "100%", padding: "0.75rem 1rem", fontSize: "0.8rem" }}
                >
                  Escolher {plan.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gemini Enterprise */}
      <section id="gemini-enterprise" className={styles.serviceSection}>
        <div className="container">
          <div className={styles.serviceHeader}>
            <Sparkles className={styles.serviceIcon} size={36} />
            <h2 className={styles.serviceTitle}>Gemini Enterprise (IA Corporativa)</h2>
          </div>
          <p className={styles.serviceSubtitle}>
            A inteligência artificial do Google integrada de forma segura e contextualizada no dia a dia da sua organização.
          </p>

          <div className={styles.splitGrid}>
            <div className={styles.splitContent}>
              <p className={styles.paragraph}>
                Esqueça ferramentas de IA públicas que expõem seus segredos de negócios. O Gemini Enterprise permite rodar IA Generativa blindada no ambiente de nuvem da sua empresa, baseando-se em sua realidade corporativa e histórico de dados.
              </p>
              <p className={styles.paragraph}>
                Através da Plataforma No-Code (Sem Código), colaboradores de qualquer departamento (do marketing ao financeiro) podem construir agentes virtuais inteligentes personalizados para automatizar fluxos repetitivos.
              </p>
              <div>
                <a
                  href="https://wa.me/5511958033100?text=Olá, gostaria de agendar uma demonstração do Gemini Enterprise com um especialista."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta"
                  style={{ gap: "0.5rem" }}
                >
                  <Brain size={18} />
                  Falar com Especialista de IA
                </a>
              </div>
            </div>

            <div>
              <ul className={styles.bulletList}>
                <li className={styles.bulletItem}>
                  <Check className={styles.bulletIcon} size={20} />
                  <div className={styles.bulletText}>
                    <strong>Plataforma Sem Código:</strong> Ferramentas intuitivas para criar agentes especializados sem precisar de conhecimento técnico em programação.
                  </div>
                </li>
                <li className={styles.bulletItem}>
                  <Check className={styles.bulletIcon} size={20} />
                  <div className={styles.bulletText}>
                    <strong>Conectores de Dados Integrados:</strong> Conexão segura a repositórios de dados corporativos críticos como BigQuery, SAP, Salesforce e CRMs tradicionais.
                  </div>
                </li>
                <li className={styles.bulletItem}>
                  <Check className={styles.bulletIcon} size={20} />
                  <div className={styles.bulletText}>
                    <strong>Agentes Prontos do Google:</strong> Acesso imediato a ecossistemas inteligentes como NotebookLM, Pesquisa Detalhada e Gemini Code Assist.
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <h3 className={styles.serviceTitle} style={{ fontSize: "1.5rem", marginTop: "4rem", textAlign: "center" }}>
            Produtividade Acelerada por Setor
          </h3>

          <div className={styles.sectorsGrid}>
            <div className={styles.sectorCard}>
              <Users className={styles.sectorIcon} size={24} />
              <h4 className={styles.sectorTitle}>Marketing</h4>
              <p className={styles.sectorDesc}>
                Criação de criativos on-brand rápidos, análise preditiva de mercados e relatórios automatizados de ROI em segundos.
              </p>
            </div>

            <div className={styles.sectorCard}>
              <PhoneCall className={styles.sectorIcon} size={24} />
              <h4 className={styles.sectorTitle}>Vendas</h4>
              <p className={styles.sectorDesc}>
                Personalização de e-mails para contas-chave, previsões precisas de negócios e sugestão de melhores ações de fechamento.
              </p>
            </div>

            <div className={styles.sectorCard}>
              <CheckCircle className={styles.sectorIcon} size={24} />
              <h4 className={styles.sectorTitle}>Recursos Humanos</h4>
              <p className={styles.sectorDesc}>
                Integração automatizada (onboarding) de funcionários e respostas 24/7 a dúvidas de departamento com agentes dedicados.
              </p>
            </div>

            <div className={styles.sectorCard}>
              <Terminal className={styles.sectorIcon} size={24} />
              <h4 className={styles.sectorTitle}>Engenharia</h4>
              <p className={styles.sectorDesc}>
                Geração de código de alta integridade, suporte em debuggers e redução de dívidas técnicas com suporte no editor de programação.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
