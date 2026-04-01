import Layout from '../components/Layout';
import { useState } from 'react';

export default function Contact() {
  const [msg, setMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch('/api/contact', {
      method: 'POST',
      body: JSON.stringify({ message: msg }),
    });

    alert("Message sent!");
  }

  return (
    <Layout>
      <h1>Contact Me</h1>

      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Your message"
          onChange={(e) => setMsg(e.target.value)}
        />
        <br />
        <button type="submit">Send</button>
      </form>
    </Layout>
  );
}