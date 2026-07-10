import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { DashboardPage } from './pages/DashboardPage'
import { StockPage } from './pages/StockPage'
import { TaxSlabsPage } from './pages/TaxSlabsPage'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/sales" element={<DashboardPage />} />
          <Route path="/inventory" element={<StockPage />} />
          <Route path="/products" element={<DashboardPage />} />
          <Route path="/customers" element={<DashboardPage />} />
          <Route path="/taxes" element={<TaxSlabsPage />} />
          <Route path="/reports" element={<DashboardPage />} />
          <Route path="/settings" element={<DashboardPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
