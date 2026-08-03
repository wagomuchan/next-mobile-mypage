// src/views/Details/index.tsx
import Head from 'next/head'
import { Layout } from '@/components/Layout'

export default function Details() {
  return (
    <Layout>
      <Head>
        <title>通信量内訳 | Next Mobile</title>
      </Head>

      <div className="glass-panel">
        <h2 className="card-title">データ通信量の詳細内訳</h2>
        
        {/* ▼ ここから下をあなたが自由に作ってみてください！ ▼ */}
        <p>動画：20GB、SNS：10GB </p>
        
        {/* ▲ ここまで ▲ */}
      </div>
    </Layout>
  )
}