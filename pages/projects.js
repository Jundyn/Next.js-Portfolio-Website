import Layout from '../components/Layout';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  return (
    <Layout>
      <h1>My Projects</h1>

      <ProjectCard
        title="E-commerce App"
        image="/images/project1.png"
        desc="A full-stack online store built with Next.js"
      />

      <ProjectCard
        title="Portfolio Website"
        image="/images/project2.png"
        desc="A personal portfolio to showcase my work"
      />
    </Layout>
  );
}