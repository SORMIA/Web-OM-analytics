import { useState } from 'react'
import DataLoadingOverlay from './components/DataLoadingOverlay'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AnalyticsPreview from './components/AnalyticsPreview'
import BlogFeed from './components/BlogFeed'
import TechStack from './components/TechStack'
import Footer from './components/Footer'
import './index.css'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {/* Boot sequence — simulates data pipeline initialization */}
      <DataLoadingOverlay onComplete={() => setLoaded(true)} />

      {loaded && (
        <div style={{ minHeight: '100vh', background: '#0A0E1A', overflowX: 'hidden' }}>
          <Navbar />
          <main>
            <Hero />
            <AnalyticsPreview />
            <BlogFeed />
            <TechStack />
          </main>
          <Footer />
        </div>
      )}
    </>
  )
}
