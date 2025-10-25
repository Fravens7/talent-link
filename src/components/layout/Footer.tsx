import { Code, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-white mb-4">
                <Code className="h-8 w-8 text-primary" />
                <span>TalentLink</span>
            </Link>
            <p className="text-gray-400">Specialized recruitment solutions for the tech industry.</p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Github /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Linkedin /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 tracking-wider uppercase">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors">Services</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-primary transition-colors">Blog</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 tracking-wider uppercase">Contact</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start">123 Tech Avenue, Silicon Valley, CA 94000</li>
              <li className="flex items-start">contact@talentlink.dev</li>
              <li className="flex items-start">(123) 456-7890</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4 tracking-wider uppercase">Newsletter</h3>
            <p className="text-gray-400 mb-4">Get industry news and recruitment tips.</p>
            <form className="flex flex-col sm:flex-row gap-2">
              <input type="email" placeholder="Your Email" className="w-full px-4 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary" />
              <button type="submit" className="bg-primary text-white font-semibold px-4 py-2 rounded-md hover:bg-primary-700 transition-colors">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} TalentLink. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
