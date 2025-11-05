import { ImageWithFallback } from './figma/ImageWithFallback';
import { Card, CardContent } from './ui/card';

export function Ministries() {
  const ministries = [
    {
      title: 'Children\'s Ministry',
      description: 'Engaging, age-appropriate programs that help children learn about God\'s love in fun and meaningful ways.',
      image: 'https://images.unsplash.com/photo-1713012633197-1426a345ca99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZHJlbiUyMHN1bmRheSUyMHNjaG9vbHxlbnwxfHx8fDE3NjIzNTI1Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Worship & Music',
      description: 'Multiple worship teams leading our congregation in Spirit-filled praise and contemporary worship.',
      image: 'https://images.unsplash.com/photo-1577733563933-0d02086b1a82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JzaGlwJTIwbXVzaWMlMjBiYW5kfGVufDF8fHx8MTc2MjMwMjU1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Community Outreach',
      description: 'Serving our neighbors through food drives, volunteer programs, and partnerships with local organizations.',
      image: 'https://images.unsplash.com/photo-1758275557784-39516582a05d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwY29tbXVuaXR5JTIwZ3JvdXB8ZW58MXx8fHwxNzYyMjc2MTA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Prayer Ministry',
      description: 'Dedicated prayer teams available to pray with you and support you through life\'s challenges.',
      image: 'https://images.unsplash.com/photo-1671275558351-ea067b3e5853?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBwcmF5ZXIlMjBoYW5kc3xlbnwxfHx8fDE3NjIzNTI1Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  return (
    <section id="ministries" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4">Our Ministries</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We offer various ministries to help you connect, grow, and serve. Find your place in our church family!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {ministries.map((ministry, index) => (
            <Card key={index} className="border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <ImageWithFallback
                  src={ministry.image}
                  alt={ministry.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="pt-6">
                <h3 className="mb-3">{ministry.title}</h3>
                <p className="text-slate-600">{ministry.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
