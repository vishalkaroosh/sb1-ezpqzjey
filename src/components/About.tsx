import React from 'react';
import { Code, Palette, Zap, Users } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'Frontend', icon: Code, items: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'] },
    { name: 'Backend', icon: Zap, items: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB'] },
    { name: 'Design', icon: Palette, items: ['Figma', 'Adobe XD', 'UI/UX', 'Prototyping'] },
    { name: 'Tools', icon: Users, items: ['Git', 'Docker', 'AWS', 'Vercel'] }
  ];

  return (
    <section id="about" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About Me
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              I'm a passionate developer with 5+ years of experience creating digital solutions 
              that make a difference. I love turning complex problems into simple, beautiful designs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">My Story</h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Started my journey in web development during college, where I discovered my passion 
                  for creating user-friendly applications. Since then, I've worked with startups and 
                  established companies to bring their visions to life.
                </p>
                <p>
                  I believe in writing clean, maintainable code and creating intuitive user experiences. 
                  When I'm not coding, you can find me exploring new technologies, contributing to open 
                  source projects, or sharing knowledge with the developer community.
                </p>
                <p>
                  Currently focused on full-stack development with React, Node.js, and cloud technologies, 
                  always eager to learn and adapt to new challenges.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
                <img
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Profile"
                  className="w-full h-64 object-cover rounded-xl mb-6"
                />
                <div className="text-center">
                  <h4 className="text-xl font-semibold text-white mb-2">Always Learning</h4>
                  <p className="text-gray-300">
                    Staying updated with the latest technologies and best practices
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="bg-slate-700/50 rounded-xl p-6 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex items-center mb-4">
                  <skill.icon className="text-blue-400 mr-3" size={24} />
                  <h4 className="text-xl font-semibold text-white">{skill.name}</h4>
                </div>
                <ul className="space-y-2">
                  {skill.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-gray-300 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;