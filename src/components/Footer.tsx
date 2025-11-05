import { Facebook, Instagram, Youtube } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white mb-4">Grace Community Church</h3>
            <p className="text-slate-400">
              A community of faith, hope, and love, committed to following Jesus and serving others.
            </p>
          </div>

          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-slate-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-white transition-colors">Service Times</a></li>
              <li><a href="#ministries" className="text-slate-400 hover:text-white transition-colors">Ministries</a></li>
              <li><a href="#events" className="text-slate-400 hover:text-white transition-colors">Events</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Sermons</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Bible Study</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Prayer Requests</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Give Online</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
            <p className="text-slate-400">
              123 Church Street<br />
              Anytown, ST 12345
            </p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>&copy; {currentYear} Grace Community Church. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
