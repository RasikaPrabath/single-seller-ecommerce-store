import Navbar from './Navbar'
import Footer from './Footer'

/**
 * Main Layout Component
 * Wraps the application with Navbar and Footer
 */
const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout
