import Head from 'next/head'
import { Layout } from '@/components/Layout'
import userData from '@/data/user.json'

export default function Home() {
  const { currentPlan, billing } = userData;
  const usagePercentage = (currentPlan.dataUsed / currentPlan.dataLimit) * 100;

  return (
    <Layout>
      <Head>
        <title>マイページ | Next Mobile</title>
        <meta name="description" content="Next Mobile User Portal" />
      </Head>

      <div className="dashboard-grid">
        {/* データ通信量カード */}
        <section className="glass-panel">
          <h2 className="card-title">今月のデータ通信量</h2>
          <div>
            <span className="large-number">{currentPlan.dataUsed}</span>
            <span className="small-text"> / {currentPlan.dataLimit} GB</span>
          </div>
          
          <div className="data-usage-bar">
            <div 
              className="data-usage-fill" 
              style={{ width: `${usagePercentage}%` }}
            ></div>
          </div>
          
          <div className="data-stats">
            <span>使用済み: {usagePercentage}%</span>
            <span>残り: {(currentPlan.dataLimit - currentPlan.dataUsed).toFixed(1)} GB</span>
          </div>

          <button className="primary-button" onClick={() => alert("詳細ページへの遷移を実装しましょう！")}>
            利用内訳を見る
          </button>
        </section>

        {/* 料金情報カード */}
        <section className="glass-panel">
          <h2 className="card-title">{billing.month}月のご請求予定額</h2>
          <div style={{ marginBottom: '24px' }}>
            <span className="large-number">¥{billing.totalAmount.toLocaleString()}</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--surface-border)', paddingBottom: '8px' }}>
              <span className="small-text">契約プラン</span>
              <span style={{ fontWeight: 600 }}>{currentPlan.name}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--surface-border)', paddingBottom: '8px' }}>
              <span className="small-text">お支払い状況</span>
              <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{billing.paymentStatus === 'Paid' ? '支払い済み' : '未払い'}</span>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
