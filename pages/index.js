import Layout from '../components/Layout';

export async function getServerSideProps() {
  return {
    props: {
      time: new Date().toLocaleTimeString(),
    },
  };
}

export default function Home({ time }) {
  return (
    <Layout>
      <h1>Hello, I'm a Web Developer 👋</h1>
      <p>I build modern web applications.</p>
      <p><strong>Server Time:</strong> {time}</p>
    </Layout>
  );
}