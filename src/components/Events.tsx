import { Calendar, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

export function Events() {
  const events = [
    {
      title: 'Community Thanksgiving Dinner',
      date: 'November 21, 2025',
      time: '5:00 PM - 8:00 PM',
      location: 'Fellowship Hall',
      category: 'Community',
      description: 'Join us for a free Thanksgiving dinner open to all in our community. Come enjoy great food and fellowship!'
    },
    {
      title: 'Advent Concert',
      date: 'December 7, 2025',
      time: '7:00 PM',
      location: 'Main Sanctuary',
      category: 'Worship',
      description: 'Our choir and orchestra present a beautiful evening of Christmas music to celebrate the Advent season.'
    },
    {
      title: 'Youth Winter Retreat',
      date: 'January 17-19, 2026',
      time: 'All Weekend',
      location: 'Mountain View Camp',
      category: 'Youth',
      description: 'A transformative weekend for teens featuring worship, teaching, outdoor activities, and small group discussions.'
    },
    {
      title: 'Marriage Enrichment Workshop',
      date: 'February 14, 2026',
      time: '6:00 PM - 9:00 PM',
      location: 'Community Room',
      category: 'Family',
      description: 'Strengthen your marriage with practical tools and biblical wisdom. Dinner and childcare provided.'
    }
  ];

  return (
    <section id="events" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4">Upcoming Events</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Stay connected with what's happening at Grace Community Church. Mark your calendars and join us!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <Card key={index} className="border-slate-200 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="flex-1">{event.title}</h3>
                  <Badge variant="secondary">{event.category}</Badge>
                </div>
                <p className="text-slate-600 mb-4">{event.description}</p>
                <div className="space-y-2">
                  <div className="flex items-center text-slate-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center text-slate-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center text-slate-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
