import Image from 'next/image';
import styles from '../styles/Projects.module.css';

export default function ProjectCard({ title, image, desc }) {
  return (
    <div className={styles.card}>
      <Image src={image} width={400} height={200} alt={title} />
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}