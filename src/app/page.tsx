import Link from "next/link";
import { ShieldCheck, TrendingUp, Zap, ArrowRight, CheckCircle2, Cloud, Sparkles, Activity } from "lucide-react";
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
            <div className={styles.featureCard}>
              <div className={styles.featureIconWrapper}>
                <ShieldCheck size={26} />
              </div>
              <h3 className={styles.featureTitle}>Segurança Avançada</h3>
              <p className={styles.featureDesc}>
                Implementamos as melhores práticas do Google Security Command Center, garantindo que sua infraestrutura nasça e permaneça segura sob políticas corporativas rigorosas.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIconWrapper}>
                <TrendingUp size={26} />
              </div>
              <h3 className={styles.featureTitle}>Economia Real</h3>
              <p className={styles.featureDesc}>
                Nosso foco total em GCP nos permite identificar economias e otimizações financeiras (FinOps) que generalistas não veem. Reduza sua fatura de nuvem, não sua performance.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIconWrapper}>
                <Zap size={26} />
              </div>
              <h3 className={styles.featureTitle}>Inovação Ágil</h3>
              <p className={styles.featureDesc}>
                Estamos sempre à frente, prontos para projetar e implementar as últimas soluções de IA generativa (Vertex AI, Gemini) e contêineres resilientes (Google Kubernetes Engine - GKE).
              </p>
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
