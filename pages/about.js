import Layout from '../components/Layout';
import Image from 'next/image';

export default function About() {
  return (
    <Layout>
      <h1>About Me</h1>
      <Image src="/images/profile.jpg" width={200} height={200} alt="Profile" />
      <p>
        I'm a passionate developer skilled in Next.js, React, and modern web technologies.
      </p>
    </Layout>
  );
}