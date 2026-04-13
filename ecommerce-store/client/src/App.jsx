import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import store from './store/store'
import Layout from './components/layout/Layout'

// Import pages
import Home from './pages/shop/Home'

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Add more routes here as you build pages */}
          </Routes>
        </Layout>
      </Router>
    </Provider>
  )
}

export default App
