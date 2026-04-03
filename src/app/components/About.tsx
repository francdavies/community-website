import { ImageWithFallback } from './figma/ImageWithFallback';
import { Users, Calendar, Globe } from 'lucide-react';

export function About() {
  const stats = [
    { icon: Users, value: '5,000+', label: 'Active Members' },
    { icon: Calendar, value: '200+', label: 'Events Annually' },
    { icon: Globe, value: '50+', label: 'Countries' },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758599669186-9eaf14f6f3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjB2b2x1bnRlZXJzJTIwaGVscGluZyUyMHRvZ2V0aGVyfGVufDF8fHx8MTc3MTc2MTcwOXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Community volunteers"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-100 rounded-2xl -z-10 hidden lg:block"></div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              About Our Community
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We are a diverse, global community of innovators, creators, and changemakers committed to making a positive impact. Our mission is to foster collaboration, drive innovation, and empower individuals to reach their full potential.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Founded on the principles of inclusivity, creativity, and continuous learning, we provide a platform where ideas flourish and meaningful connections are made. Join us in building a better future together.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
