import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="bg-gray-900 text-gray-400 mt-auto">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
        <div className="col-span-2 md:col-span-1">
          <p className="text-xl font-bold text-white mb-3">luxe<span className="text-brand-500">.</span></p>
          <p className="text-sm leading-relaxed">Premium quality products delivered to your door.</p>
        </div>
        {[
          { title: "Shop", links: [["All products", "/products"], ["New arrivals", "/products?category=new"], ["Featured", "/products?featured=true"]] },
          { title: "Account", links: [["Sign in", "/login"], ["Register", "/register"], ["My orders", "/account/orders"]] },
          { title: "Info", links: [["About us", "/about"], ["Contact", "/contact"], ["Returns", "/returns"]] },
        ].map(({ title, links }) => (
          <div key={title}>
            <p className="text-sm font-semibold text-white mb-4">{title}</p>
            <ul className="space-y-2">
              {links.map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-sm hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-xs">© {new Date().getFullYear()} Luxe Store. All rights reserved.</p>
        <p className="text-xs">Built with React + Node.js</p>
      </div>
    </div>
  </footer>
);