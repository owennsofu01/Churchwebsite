import { Clock, MapPin, Calendar } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export function Services() {
  const serviceTimes = [
    {
      name: 'Sunday Morning Worship',
      time: '9:00 AM & 11:00 AM',
      description: 'Join us for uplifting worship, relevant teaching, and community fellowship.',
      icon: Calendar
    },
    {
      name: 'Wednesday Bible Study',
      time: '7:00 PM',
      description: 'Dive deeper into God\'s Word with small group discussions and prayer.',
      icon: Clock
    },
    {
      name: 'Sunday School',
      time: '10:00 AM',
      description: 'Classes for all ages exploring biblical truths and their application to life.',
      icon: MapPin
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4">Service Times</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We'd love to have you join us for worship! All are welcome, no matter where you are on your spiritual journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {serviceTimes.map((service, index) => (
            <Card key={index} className="border-slate-200 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-14 h-14 bg-slate-900 rounded-full flex items-center justify-center mb-4">
                    <service.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="mb-2">{service.name}</h3>
                  <p className="text-slate-900 mb-3">{service.time}</p>
                  <p className="text-slate-600">{service.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto bg-slate-900 text-white border-0">
            <CardContent className="pt-6">
              <h3 className="mb-3 text-white">First Time Visiting?</h3>
              <p className="text-white/90 mb-4">
                We're excited to meet you! When you arrive, look for our welcome team who will help you feel at home and answer any questions you may have.
              </p>
              <p className="text-white/90">
                Dress code is casual, and childcare is available for all services.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
