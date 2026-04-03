import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, MapPin, Clock } from 'lucide-react';

export function Events() {
  const events = [
    {
      title: 'Annual Community Summit',
      date: 'March 15, 2026',
      time: '9:00 AM - 5:00 PM',
      location: 'Convention Center, Downtown',
      image: 'https://images.unsplash.com/photo-1633431303895-8236f0a04b46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBjb25mZXJlbmNlJTIwcm9vbXxlbnwxfHx8fDE3NzE3NTE0OTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Networking Mixer',
      date: 'March 22, 2026',
      time: '6:00 PM - 9:00 PM',
      location: 'Innovation Hub',
      image: 'https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjB0ZWFtd29ya3xlbnwxfHx8fDE3NzE2OTEyOTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Outdoor Community Day',
      date: 'April 5, 2026',
      time: '10:00 AM - 4:00 PM',
      location: 'Central Park',
      image: 'https://images.unsplash.com/photo-1768776179834-93e6cafc6d97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBldmVudCUyMG91dGRvb3IlMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzcxNzYxNzA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Workshop Series Launch',
      date: 'April 12, 2026',
      time: '2:00 PM - 6:00 PM',
      location: 'Learning Center',
      image: 'https://images.unsplash.com/photo-1758518731468-98e90ffd7430?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwdGVhbSUyMHByb2Zlc3Npb25hbHMlMjBzbWlsaW5nfGVufDF8fHx8MTc3MTc2MTcwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <section id="events" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Upcoming Events
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Join us at our upcoming events and connect with fellow community members.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <ImageWithFallback
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{event.title}</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-5 h-5 mr-3 text-blue-600" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-5 h-5 mr-3 text-blue-600" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-5 h-5 mr-3 text-blue-600" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <button className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium">
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
