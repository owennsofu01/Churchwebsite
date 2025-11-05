import { Heart, Users, BookOpen } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Card, CardContent } from './ui/card';

export function About() {
  const values = [
    {
      icon: Heart,
      title: 'Love & Compassion',
      description: 'We believe in showing Christ\'s love through our actions and supporting one another in faith.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building strong relationships and fostering a welcoming environment for all who enter our doors.'
    },
    {
      icon: BookOpen,
      title: 'Biblical Teaching',
      description: 'Committed to teaching the Word of God with clarity, authenticity, and relevance to daily life.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="mb-6">About Our Church</h2>
            <p className="text-slate-600 mb-4">
              Grace Community Church has been serving our community for over 50 years. We are a diverse family of believers committed to growing in faith, serving others, and sharing the love of Christ.
            </p>
            <p className="text-slate-600 mb-4">
              Our mission is to help people discover and deepen their relationship with Jesus Christ, connect with others in meaningful community, and make a positive difference in the world around us.
            </p>
            <p className="text-slate-600">
              Whether you're exploring faith for the first time or have been a believer for years, we invite you to join us and experience the transforming power of God's grace.
            </p>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1608569569089-5d2e3e644ea6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBidWlsZGluZyUyMGV4dGVyaW9yfGVufDF8fHx8MTc2MjM1MjU2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Church building"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <Card key={index} className="border-slate-200">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <value.icon className="h-8 w-8 text-slate-900" />
                  </div>
                  <h3 className="mb-3">{value.title}</h3>
                  <p className="text-slate-600">{value.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
