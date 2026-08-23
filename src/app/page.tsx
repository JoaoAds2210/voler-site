import Link from "next/link";
import { TrendingUp, ArrowRight, CheckCircle2, Cloud, Sparkles, Activity, Coins } from "lucide-react";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <header className={styles.hero}>
        <div className="container">
          <div className={styles.heroContainer}>
            <div className={styles.heroContent}>
              <span className={styles.heroBadge}>Parceiro Especialista Google</span>
              <h1 className={styles.heroTitle}>
                Somos o seu parceiro <span className={styles.heroTitleHighlight}>Google Cloud</span> especialista.
              </h1>
              <p className={styles.heroSubtitle}>
                Ajudamos sua empresa a migrar, otimizar e inovar usando a melhor infraestrutura de nuvem (GCP) e soluções avançadas de Inteligência Artificial.
              </p>
              <div className={styles.heroActions}>
                <a
                  href="https://wa.me/5511958033100?text=Olá! Gostaria de fazer uma simulação de custos para migração GCP."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta"
                >
                  Simular Meus Custos
                </a>
                <Link href="/servicos" className={`btn-secondary ${styles.btnSecondary}`}>
                  Conhecer Soluções
                </Link>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.visualCard}>
                <div className={styles.visualTitle}>
                  <Activity size={20} className={styles.partnerIcon} />
                  <span>Performance em Tempo Real</span>
                </div>
                <div className={styles.visualMetric}>
                  <span className={styles.metricValue}>FinOps</span>
                  <span className={styles.metricLabel}>Gestão Financeira Rigorosa</span>
                </div>
                <div className={styles.visualMetric} style={{ borderBottom: "none", marginBottom: 0 }}>
                  <span className={styles.metricValue}>-43%</span>
                  <span className={styles.metricLabel}>Redução Média de Faturamento Cloud</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Partners Bar */}
      <section className={styles.partnersSection}>
        <div className="container">
          <h3 className={styles.partnersTitle}>Parcerias Estratégicas Certificadas</h3>
          <div className={styles.partnersGrid}>
            <div className={styles.partnerItem}>
              <Cloud className={styles.partnerIcon} size={22} />
              <span>Google Cloud Platform (GCP)</span>
            </div>
            <div className={styles.partnerItem}>
              <CheckCircle2 className={styles.partnerIcon} size={22} />
              <span>Google Workspace</span>
            </div>
            <div className={styles.partnerItem}>
              <Sparkles className={styles.partnerIcon} size={22} />
              <span>Gemini Enterprise</span>
            </div>
          </div>
        </div>
      </section>

      {/* Differentiators (Why choose a partner) */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <h2 className="title-main">Por que a Voler Cloud?</h2>
            <p className="subtitle-main">
              No mundo multi-cloud, ser generalista é uma distração. Nós vivemos e respiramos Google Cloud. Isso garante implementações mais rápidas, menos custos e zero dor de cabeça para sua equipe.
            </p>
          </div>

          <div className={styles.featuresGrid}>
            {/* Card 1: Gestão de Custos & FinOps (Large - 2/3) */}
            <div className={`${styles.featureCard} ${styles.featureCardLarge}`}>
              <div className={styles.featureIconWrapper}>
                <TrendingUp size={24} strokeWidth={1.5} />
              </div>
              <h3 className={styles.featureTitle}>Gestão de Custos & FinOps</h3>
              <p className={styles.featureDesc}>
                Reduza drasticamente seus gastos de nuvem. Através de monitoramento contínuo, eliminação de recursos ociosos e compra inteligente, garantimos a máxima performance financeira em GCP.
              </p>
              <div className={styles.pillsContainer}>
                <span className={styles.pill}>FinOps</span>
                <span className={styles.pill}>GCP Cost Management</span>
                <span className={styles.pill}>Recommender</span>
              </div>
            </div>

            {/* Card 2: Faturamento Local em Reais (Small - 1/3) */}
            <div className={`${styles.featureCard} ${styles.featureCardSmall}`}>
              <div className={styles.featureIconWrapper}>
                <Coins size={24} strokeWidth={1.5} />
              </div>
              <h3 className={styles.featureTitle}>Faturamento Local (R$)</h3>
              <p className={styles.featureDesc}>
                Acabe com as oscilações cambiais e impostos internacionais complexos. Fature seu consumo Google Cloud localmente em Reais (R$) de forma simplificada por boleto.
              </p>
              <div className={styles.pillsContainer}>
                <span className={styles.pill}>Boleto Corporativo</span>
                <span className={styles.pill}>Faturamento Local</span>
                <span className={styles.pill}>Sem IOF</span>
              </div>
            </div>

            {/* Card 3: Inteligência Artificial (Small - 1/3) */}
            <div className={`${styles.featureCard} ${styles.featureCardSmall}`}>
              <div className={styles.featureIconWrapper}>
                <Sparkles size={24} strokeWidth={1.5} />
              </div>
              <h3 className={styles.featureTitle}>Inteligência Artificial</h3>
              <p className={styles.featureDesc}>
                Implemente soluções revolucionárias com Vertex AI e Gemini. Traga inovação operacional e multiplique a produtividade da sua equipe com o uso estratégico de dados.
              </p>
              <div className={styles.pillsContainer}>
                <span className={styles.pill}>Gemini AI</span>
                <span className={styles.pill}>Vertex AI</span>
                <span className={styles.pill}>BigQuery ML</span>
              </div>
            </div>

            {/* Card 4: Infraestrutura & GKE (Large - 2/3) */}
            <div className={`${styles.featureCard} ${styles.featureCardLarge}`}>
              <div className={styles.featureIconWrapper}>
                <Cloud size={24} strokeWidth={1.5} />
              </div>
              <h3 className={styles.featureTitle}>Infraestrutura de Nuvem e GKE</h3>
              <p className={styles.featureDesc}>
                Aloque suas aplicações de forma robusta e escalável no Google Kubernetes Engine (GKE) com alta disponibilidade, segurança Zero Trust de ponta e monitoramento proativo.
              </p>
              <div className={styles.pillsContainer}>
                <span className={styles.pill}>GKE</span>
                <span className={styles.pill}>Compute Engine</span>
                <span className={styles.pill}>Zero Trust</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stepped Evolution Journey */}
      <section className="section-alt">
        <div className="container">
          <div className="text-center">
            <h2 className="title-main">Jornada de Evolução Digital</h2>
            <p className="subtitle-main">
              Transforme sua infraestrutura de TI com um processo seguro, planejado e focado na modernização contínua do seu negócio.
            </p>
          </div>

          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineBadge}>1</div>
              <div className={styles.timelineContent}>
                <span className={styles.timelineStep}>Passo 1: Transição</span>
                <h3 className={styles.timelineTitle}>Migração Simplificada</h3>
                <p className={styles.timelineDesc}>
                  Movemos seus sistemas, bancos de dados e aplicações para o Google Cloud de forma ágil, com suporte altamente especializado e sem impactar sua operação diária.
                </p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineBadge}>2</div>
              <div className={styles.timelineContent}>
                <span className={styles.timelineStep}>Passo 2: Performance</span>
                <h3 className={styles.timelineTitle}>Desempenho e Agilidade</h3>
                <p className={styles.timelineDesc}>
                  Otimizamos processos e eliminamos gargalos de hardware. Sua equipe ganha ferramentas de alto desempenho para testar, criar e escalar novos projetos sem atrito.
                </p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineBadge}>3</div>
              <div className={styles.timelineContent}>
                <span className={styles.timelineStep}>Passo 3: Confiança</span>
                <h3 className={styles.timelineTitle}>Segurança Inabalável</h3>
                <p className={styles.timelineDesc}>
                  Protegemos seus dados críticos contra ameaças modernas usando a infraestrutura global do Google Cloud fundamentada em políticas robustas de Confiança Zero (Zero Trust).
                </p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineBadge}>4</div>
              <div className={styles.timelineContent}>
                <span className={styles.timelineStep}>Passo 4: Futuro</span>
                <h3 className={styles.timelineTitle}>Inovação Constante com IA</h3>
                <p className={styles.timelineDesc}>
                  Saia na frente da concorrência adotando análise de dados automatizada no BigQuery e o Gemini Enterprise para multiplicar a produtividade da sua equipe.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog/Insights Section */}
      <section className="section" style={{ backgroundColor: "var(--color-white)" }}>
        <div className="container">
          <div className="text-center">
            <h2 className="title-main">Insights & Conhecimento</h2>
            <p className="subtitle-main">
              Fique por dentro das últimas novidades sobre infraestrutura de nuvem, otimização de custos (FinOps) e Inteligência Artificial corporativa.
            </p>
          </div>

          <div className={styles.blogGrid}>
            {/* Blog Post 1 */}
            <article className={styles.blogCard}>
              <div>
                <div className={styles.blogMeta}>
                  <span>23 Ago, 2026</span>
                  <span>5 min de leitura</span>
                </div>
                <h3 className={styles.blogTitle}>
                  5 Estratégias de FinOps para Reduzir sua Fatura Google Cloud hoje
                </h3>
                <p className={styles.blogDesc}>
                  Aprenda como monitorar recursos ociosos, implementar descontos por compromisso (CUDs) e cortar até 40% dos custos invisíveis no GCP.
                </p>
              </div>
              <div>
                <div className={styles.pillsContainer} style={{ marginTop: 0, marginBottom: "1.5rem" }}>
                  <span className={styles.pill}>FinOps</span>
                  <span className={styles.pill}>GCP</span>
                  <span className={styles.pill}>Otimização</span>
                </div>
                <Link href="/blog/estrategias-finops-google-cloud" className={styles.blogLink}>
                  Ler Artigo <ArrowRight size={16} />
                </Link>
              </div>
            </article>

            {/* Blog Post 2 */}
            <article className={styles.blogCard}>
              <div>
                <div className={styles.blogMeta}>
                  <span>18 Ago, 2026</span>
                  <span>7 min de leitura</span>
                </div>
                <h3 className={styles.blogTitle}>
                  Como a Vertex AI está acelerando a adoção de IA Generativa nas Empresas
                </h3>
                <p className={styles.blogDesc}>
                  Conheça as possibilidades dos modelos Gemini no ecossistema Vertex AI para otimizar processos de forma blindada e com privacidade total de dados.
                </p>
              </div>
              <div>
                <div className={styles.pillsContainer} style={{ marginTop: 0, marginBottom: "1.5rem" }}>
                  <span className={styles.pill}>Vertex AI</span>
                  <span className={styles.pill}>Gemini AI</span>
                  <span className={styles.pill}>IA Generativa</span>
                </div>
                <Link href="/blog/vertex-ai-ia-generativa-empresas" className={styles.blogLink}>
                  Ler Artigo <ArrowRight size={16} />
                </Link>
              </div>
            </article>

            {/* Blog Post 3 */}
            <article className={styles.blogCard}>
              <div>
                <div className={styles.blogMeta}>
                  <span>10 Ago, 2026</span>
                  <span>6 min de leitura</span>
                </div>
                <h3 className={styles.blogTitle}>
                  Migração GCP Segura: Práticas recomendadas de Zero Trust para sua nuvem
                </h3>
                <p className={styles.blogDesc}>
                  Guia definitivo para estruturar políticas de segurança e controle de acessos (IAM) na migração de cargas de trabalho corporativas críticas.
                </p>
              </div>
              <div>
                <div className={styles.pillsContainer} style={{ marginTop: 0, marginBottom: "1.5rem" }}>
                  <span className={styles.pill}>Segurança</span>
                  <span className={styles.pill}>Zero Trust</span>
                  <span className={styles.pill}>IAM</span>
                </div>
                <Link href="/blog/migracao-gcp-segura-zero-trust" className={styles.blogLink}>
                  Ler Artigo <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          </div>

          <div className={styles.blogCtaWrapper}>
            <Link href="/blog" className="btn-secondary">
              Ver Todos os Artigos
            </Link>
          </div>
        </div>
      </section>

      {/* Conversion Banner Section */}
      <section className="section" style={{ backgroundColor: "var(--color-white)" }}>
        <div className="container">
          <div className={styles.ctaBanner}>
            <div className={styles.ctaBannerContent}>
              <h2 className={styles.ctaTitle}>Pronto para elevar o nível da sua tecnologia?</h2>
              <p className={styles.ctaDesc}>
                Fale agora mesmo com nossos engenheiros certificados Google Cloud. Analisamos seu cenário atual e estruturamos um plano de migração ou otimização sob medida para seu negócio.
              </p>
              <a
                href="https://wa.me/5511958033100?text=Olá, gostaria de conversar com um especialista Google Cloud sobre soluções para minha empresa."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta"
                style={{ gap: "0.5rem" }}
              >
                Falar com Especialista
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
