"use client";

import Link from "next/link";
import { ArrowRight, Calendar, Clock, BookOpen } from "lucide-react";
import styles from "./page.module.css";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
}

const mockPosts: BlogPost[] = [
  {
    id: "estrategias-finops-google-cloud",
    title: "5 Estratégias de FinOps para Reduzir sua Fatura Google Cloud hoje",
    excerpt: "Aprenda como monitorar recursos ociosos, implementar descontos por compromisso (CUDs) e cortar até 40% dos custos invisíveis no GCP sem prejudicar o desempenho de suas aplicações.",
    date: "23 Ago, 2026",
    readTime: "5 min de leitura",
    tags: ["FinOps", "GCP", "Otimização"],
  },
  {
    id: "vertex-ai-ia-generativa-empresas",
    title: "Como a Vertex AI está acelerando a adoção de IA Generativa nas Empresas",
    excerpt: "Conheça as possibilidades dos modelos Gemini no ecossistema Vertex AI para otimizar processos de forma blindada, segura e com privacidade total de seus dados corporativos.",
    date: "18 Ago, 2026",
    readTime: "7 min de leitura",
    tags: ["Vertex AI", "Gemini AI", "IA Generativa"],
  },
  {
    id: "migracao-gcp-segura-zero-trust",
    title: "Migração GCP Segura: Práticas recomendadas de Zero Trust para sua nuvem",
    excerpt: "Guia definitivo para estruturar políticas de segurança cibernética avançadas, controles de acessos granulares (IAM) e conformidade na migração de cargas de trabalho críticas.",
    date: "10 Ago, 2026",
    readTime: "6 min de leitura",
    tags: ["Segurança", "Zero Trust", "IAM"],
  },
  {
    id: "gke-autopilot-kubernetes-sem-dor-de-cabeca",
    title: "GKE Autopilot: O que muda na gestão de clusters Kubernetes?",
    excerpt: "Análise profunda de custos, automação e facilidade operacional de migrar clusters padrão para o modo Autopilot do Google Kubernetes Engine.",
    date: "28 Jul, 2026",
    readTime: "5 min de leitura",
    tags: ["Kubernetes", "GKE", "Autopilot"],
  },
  {
    id: "bigquery-analytics-ia-preditiva",
    title: "Transforme dados brutos em decisões: BigQuery e IA Preditiva",
    excerpt: "Como empresas B2B estão utilizando o BigQuery ML para prever demandas, analisar comportamento de consumo e otimizar faturamento de marketing em tempo real.",
    date: "15 Jul, 2026",
    readTime: "8 min de leitura",
    tags: ["BigQuery", "Machine Learning", "Data Analytics"],
  }
];

export default function Blog() {
  return (
    <>
      {/* Subpage Hero Header */}
      <header className={styles.hero}>
        <div className="container">
          <span className={styles.heroBadge}>Insights da Voler</span>
          <h1 className={styles.heroTitle}>Blog & Conhecimento</h1>
          <p className={styles.heroSubtitle}>
            Artigos técnicos, guias práticos e análises aprofundadas sobre Google Cloud, FinOps, segurança de dados e Inteligência Artificial corporativa.
          </p>
        </div>
      </header>

      {/* Main Blog List Section */}
      <section className="section">
        <div className="container">
          <div className={styles.blogLayout}>
            {/* Featured Post Card (First item in mockPosts) */}
            <div className={styles.featuredContainer}>
              <h2 className={styles.sectionHeading}>Destaque da Semana</h2>
              <article className={styles.featuredCard}>
                <div className={styles.featuredContent}>
                  <div className={styles.blogMeta}>
                    <span className={styles.metaItem}>
                      <Calendar size={14} />
                      {mockPosts[0].date}
                    </span>
                    <span className={styles.metaItem}>
                      <Clock size={14} />
                      {mockPosts[0].readTime}
                    </span>
                  </div>
                  <h3 className={styles.featuredTitle}>{mockPosts[0].title}</h3>
                  <p className={styles.featuredExcerpt}>{mockPosts[0].excerpt}</p>
                  
                  <div className={styles.cardFooter}>
                    <div className={styles.pillsContainer}>
                      {mockPosts[0].tags.map((tag) => (
                        <span key={tag} className={styles.pill}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link href={`/blog/${mockPosts[0].id}`} className={styles.blogLink}>
                      Ler Artigo Completo <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            </div>

            {/* Remaining Posts Grid */}
            <div className={styles.gridContainer}>
              <h2 className={styles.sectionHeading}>Todos os Artigos</h2>
              <div className={styles.blogGrid}>
                {mockPosts.slice(1).map((post) => (
                  <article key={post.id} className={styles.blogCard}>
                    <div>
                      <div className={styles.blogMeta}>
                        <span className={styles.metaItem}>
                          <Calendar size={14} />
                          {post.date}
                        </span>
                        <span className={styles.metaItem}>
                          <Clock size={14} />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className={styles.blogTitle}>{post.title}</h3>
                      <p className={styles.blogDesc}>{post.excerpt}</p>
                    </div>
                    <div>
                      <div className={styles.pillsContainer}>
                        {post.tags.map((tag) => (
                          <span key={tag} className={styles.pill}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link href={`/blog/${post.id}`} className={styles.blogLink}>
                        Ler Artigo <ArrowRight size={16} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Contact Section */}
      <section className="section-alt">
        <div className="container">
          <div className={styles.newsletterCard}>
            <div className={styles.newsletterContent}>
              <BookOpen size={40} className={styles.newsletterIcon} strokeWidth={1.5} />
              <h2 className={styles.newsletterTitle}>Inscreva-se na nossa Newsletter</h2>
              <p className={styles.newsletterDesc}>
                Receba quinzenalmente novidades, dicas exclusivas de FinOps e análises de engenharia Google Cloud diretamente no seu e-mail corporativo. Sem spam.
              </p>
              <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Seu e-mail profissional"
                  className={styles.newsletterInput}
                  required
                />
                <button type="submit" className="btn-cta">
                  Inscrever
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}