import { ShieldAlert, Award, Star, Compass, CheckCircle } from "lucide-react";
import styles from "./page.module.css";

export default function Sobre() {
  return (
    <>
      {/* Subpage Hero Header */}
      <header className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>Sobre Nós</h1>
          <p className={styles.heroSubtitle}>
            Conheça a história, os valores e a missão da Voler Cloud de liderar a transformação digital com a tecnologia de nuvem mais segura do planeta.
          </p>
        </div>
      </header>

      {/* Main Story & Mission */}
      <section className="section">
        <div className="container">
          <div className={styles.aboutGrid}>
            <div>
              <h2 className={styles.aboutTitle}>Quem Somos</h2>
              <p className={styles.aboutText}>
                A Voler Cloud nasceu de uma constatação simples: no mercado altamente dinâmico e multi-cloud de hoje, tentar ser generalista em todas as plataformas de nuvem acaba por diluir o foco e a qualidade técnica. Por isso, tomamos uma decisão estratégica radical: **nós vivemos, respiramos e focamos exclusivamente em Google Cloud (GCP)**.
              </p>
              <p className={styles.aboutText}>
                Com sede corporativa na Avenida Brigadeiro Faria Lima, em São Paulo, e liderada por Luiz Carlos Júnior, nossa equipe é formada por engenheiros, arquitetos e especialistas certificados na nuvem do Google. Isso nos capacita a oferecer implementações muito mais ágeis, com segurança inabalável e a máxima otimização de custos para a sua operação.
              </p>
            </div>

            <div className={styles.missionCard}>
              <div className={styles.valueIconWrapper} style={{ backgroundColor: "var(--color-white)" }}>
                <Compass size={24} />
              </div>
              <h3 className={styles.missionTitle}>Nossa Missão</h3>
              <p className={styles.missionText}>
                Fornecer soluções de nuvem altamente seguras, robustas e escaláveis, potencializando a inovação operacional, a eficiência financeira (FinOps) e o trabalho colaborativo inteligente de nossos clientes, eliminando barreiras físicas e a necessidade de infraestruturas locais complexas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Values */}
      <section className="section-alt">
        <div className="container">
          <div className="text-center">
            <h2 className="title-main">Nossos Valores Fundamentais</h2>
            <p className="subtitle-main">
              O que nos guia todos os dias no atendimento a empresas que buscam elevar a eficiência e modernizar sua tecnologia.
            </p>
          </div>

          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <div className={styles.valueIconWrapper}>
                <Award size={24} />
              </div>
              <h3 className={styles.valueTitle}>Foco e Especialização</h3>
              <p className={styles.valueDesc}>
                Não nos distraímos tentando fazer tudo. Somos especialistas certificados em Google Cloud Platform, garantindo domínio absoluto das soluções do ecossistema GCP.
              </p>
            </div>

            <div className={styles.valueCard}>
              <div className={styles.valueIconWrapper}>
                <Star size={24} />
              </div>
              <h3 className={styles.valueTitle}>Suporte Premium Local</h3>
              <p className={styles.valueDesc}>
                Fale diretamente com engenheiros de nuvem qualificados no seu próprio idioma (Português). Atendimento ágil e consultivo focado no seu desafio real.
              </p>
            </div>

            <div className={styles.valueCard}>
              <div className={styles.valueIconWrapper}>
                <ShieldAlert size={24} />
              </div>
              <h3 className={styles.valueTitle}>Transparência Financeira</h3>
              <p className={styles.valueDesc}>
                Adotamos o conceito de FinOps de forma rigorosa. Ajudamos sua empresa a entender e prever seus gastos de nuvem com faturamento local simplificado em Reais (R$).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Statistics */}
      <section className="section" style={{ backgroundColor: "var(--color-white)" }}>
        <div className="container">
          <div className="text-center">
            <h2 className="title-main">Voler Cloud em Números</h2>
            <p className="subtitle-main">
              Resultados práticos de nossa excelência em projetos de infraestrutura de nuvem e ferramentas colaborativas.
            </p>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>100%</div>
              <div className={styles.statLabel}>Foco em Google Cloud</div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statNumber}>-43%</div>
              <div className={styles.statLabel}>Economia Média em Custos</div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statNumber}>99.9%</div>
              <div className={styles.statLabel}>SLA de Disponibilidade</div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statNumber}>24/7</div>
              <div className={styles.statLabel}>Monitoramento e Suporte</div>
            </div>
          </div>

          <div className={styles.ctaWrapper}>
            <a
              href="https://wa.me/5511958033100?text=Olá, gostaria de falar com um especialista sobre soluções Google Cloud."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta"
            >
              Falar com Engenheiro Certificado
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
