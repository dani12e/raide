import React from 'react';
import { Code2, Zap, Users, HardHat, ShoppingBag, Palette } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: Code2,
      title: 'Java Expertise',
      description:
        'Specialized in Java development with Spring Boot, building robust backend systems, RESTful APIs, and secure web applications following industry best practices.'
    },
    {
      icon: HardHat,
      title: 'Engineering Background',
      description:
        'Mechanical Engineering graduate with hands-on industrial experience at NNPC and NPDC, bringing systematic problem-solving skills into software development.'
    },
    {
      icon: Zap,
      title: 'AI & Modern Development',
      description:
        'Experience integrating APIs, automation tools, and AI-assisted workflows into full-stack systems to enhance functionality and user experience.'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description:
        'Worked with cross-functional teams, handled API integrations, contributed to backend architecture, and collaborated closely with frontend developers.'
    },
    {
      icon: Palette,
      title: 'UI/UX & Figma Design',
      description:
        'Skilled in designing clean, intuitive user interfaces using Figma, focusing on usability, layout consistency, visual hierarchy, and interactive prototypes.'
    },
    {
      icon: ShoppingBag,
      title: 'Shopify Customization',
      description:
        'Experience customizing Shopify themes, improving storefront UI, modifying templates, and creating smoother ecommerce user flows.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Bridging engineering excellence with modern software development
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              From Mechanical Engineering to Software Innovation
            </h3>

            <div className="space-y-4 text-gray-700">
              <p>
                I'm a vision-driven Full-Stack Java Developer with a strong engineering foundation.
                After graduating with a Mechanical Engineering degree from Benson Idahosa University,
                I transitioned fully into software development—bringing the same analytical thinking,
                precision, and problem-solving approach that engineering taught me.
              </p>

              <p>
                My background includes hands-on industrial experience at NNPC Enserv and NPDC, where I
                worked on mechanical systems in high-stakes environments. That exposure shaped the way
                I build software today: reliable, scalable, secure, and optimized for real-world use.
              </p>

              <p>
                I currently work independently as a full-stack developer, specializing in Java, Spring Boot,
                Thymeleaf, and modern frontend tools. I build secure RESTful APIs, production-ready backend
                systems, responsive interfaces, and smooth UI experiences using Tailwind, Alpine.js, GSAP,
                and other modern technologies.
              </p>

              <p>
                I’m also actively developing <strong>LifeOS</strong>, an ambitious African super-app ecosystem
                designed to unify mobility, finance, education, engineering tools, and social features.
                As part of this ecosystem, I’m building <strong>MotorHub</strong>, a full vehicle marketplace
                built with Spring Boot and MySQL, currently in active development with features like multi-image
                uploads, advanced filtering, secure authentication, and a futuristic animated UI.
              </p>

              <p>
                I also work with Figma for UI/UX design and handle Shopify customization for ecommerce projects,
                allowing me to combine backend engineering with intuitive, user-focused interface design.
              </p>

              <p>
                When I'm not coding, I’m exploring new technologies, designing interfaces, contributing to
                personal projects, or sharpening my skills across the stack. I believe in continuous learning
                and building technology that can make a real impact across Africa and beyond.
              </p>
            </div>


            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
              >
                Let's Work Together
              </a>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow duration-200"
              >
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="text-blue-600" size={24} />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
