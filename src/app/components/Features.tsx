import { Users, Target, Award, Heart, Lightbulb, Rocket } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Users,
      title: 'Collaborative Network',
      description: 'Connect with like-minded individuals and build lasting professional relationships.',
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Work together to achieve shared objectives and make a meaningful impact.',
    },
    {
      icon: Award,
      title: 'Recognition & Growth',
      description: 'Celebrate achievements and unlock new opportunities for personal development.',
    },
    {
      icon: Heart,
      title: 'Supportive Community',
      description: 'Experience a welcoming environment where everyone supports each other.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation Hub',
      description: 'Share ideas, explore new concepts, and drive innovation together.',
    },
    {
      icon: Rocket,
      title: 'Career Advancement',
      description: 'Access resources, mentorship, and opportunities to accelerate your career.',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Join Our Community?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the benefits of being part of a thriving community dedicated to growth and collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
