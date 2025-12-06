import React, { useState } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const Hero: React.FC = () => {
  const [isImageExpanded, setIsImageExpanded] = useState(false);

  const downloadResume = () => {
    const input = document.getElementById('cv-content');
    if (!input) {
      console.error('CV content element not found');
      return;
    }

    html2canvas(input, { scale: 2 })
      .then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        if (pdfHeight > 297) {
          pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, 297);
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, -297 + (pdfHeight - 297), pdfWidth, pdfHeight - 297);
        } else {
          pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        }

        pdf.save('Gbede_Daniel_CV.pdf');
      })
      .catch((error) => {
        console.error('Error generating PDF:', error);
      });
  };

  const handleImageClick = () => setIsImageExpanded(true);
  const handleCloseImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsImageExpanded(false);
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">

          {/* Profile Image */}
          <div className="mb-8">
            <img
              src="/images/WhatsApp Image 2025-09-08 at 13.23.27_7a4ce336.jpg"
              alt="Profile"
              className="w-32 h-32 mx-auto rounded-full border-4 border-white shadow-xl cursor-pointer transition-all duration-300 hover:shadow-2xl"
              onClick={handleImageClick}
            />
          </div>

          {/* Main Content */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Hi, I'm <span className="text-blue-600">Gbede Daniel</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Full-Stack Java Developer | Engineering Graduate | UI/UX Designer | Shopify Customization
          </p>

          <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
            Full-Stack Java Developer with a strong engineering foundation, skilled in building backend systems with Spring Boot, RESTful APIs, and MySQL. I design intuitive interfaces in Figma, work with modern frontend tools, and customize Shopify stores for ecommerce clients. Currently developing LifeOS and MotorHub—two active full-stack projects—while deploying applications using Render and Vercel.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a
              href="#projects"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2"
            >
              View My Work
              <ArrowDown size={20} />
            </a>
            <button
              onClick={downloadResume}
              className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors duration-200 flex items-center gap-2"
            >
              Download Resume
              <Download size={20} />
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">8+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {new Date().getFullYear() - 2023}+
              </div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
              <div className="text-gray-600">Industry Internships</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <a href="#about" className="animate-bounce">
          <ArrowDown className="text-gray-600" size={24} />
        </a>
      </div>

      {/* Hidden CV Content for PDF Generation */}
      <div
        id="cv-content"
        style={{
          position: 'absolute',
          left: '-9999px',
          top: '0',
          padding: '20px',
          fontFamily: 'Arial, sans-serif',
          color: '#000',
          width: '210mm',
          background: '#fff',
        }}
      >
        <div style={{ padding: '20px' }}>
          <h1 style={{ textAlign: 'center', fontSize: '24px', marginBottom: '10px' }}>
            Gbede Daniel
          </h1>
          <p style={{ textAlign: 'center', fontSize: '14px', marginBottom: '20px' }}>
            09037919639 •{' '}
            <a href="mailto:danielgbede2@gmail.com">danielgbede2@gmail.com</a> •{' '}
            <a href="https://linkedin.com">LinkedIn</a> |{' '}
            <a href="https://github.com/dani12e">GitHub</a>
          </p>

          <h2 style={{ fontSize: '18px', marginBottom: '10px' }}>
            Full-Stack Java Developer | UI/UX Designer | Shopify Customization | API Integration
          </h2>

          <h3 style={{ fontSize: '16px', marginTop: '20px', marginBottom: '10px' }}>
            Professional Summary
          </h3>
          <p style={{ marginBottom: '10px' }}>
            Full-Stack Java Developer and Mechanical Engineering graduate with strong skills in backend development using Spring Boot, RESTful API design, database management, and scalable architecture. Experienced in UI/UX design with Figma and Shopify theme customization. Currently building LifeOS and MotorHub—two in-progress full-stack systems—while deploying applications on Render and Vercel. Engineering experience at NNPC Enserv and NPDC strengthened my problem-solving, teamwork, and communication abilities.
          </p>

          <h3 style={{ fontSize: '16px', marginTop: '20px', marginBottom: '10px' }}>
            Technical Skills
          </h3>
          <ul style={{ marginBottom: '10px' }}>
            <li>Java, Spring Boot, REST APIs, Microservices</li>
            <li>PostgreSQL, MySQL, Git, Postman, Docker</li>
            <li>React, Vite, Tailwind, Alpine.js</li>
            <li>UI/UX Design: Figma, Prototyping, Wireframing</li>
            <li>Shopify Theme Customization, Liquid Templates</li>
            <li>Render, Vercel, VS Code, IntelliJ IDEA</li>
          </ul>

          <h3 style={{ fontSize: '16px', marginTop: '20px', marginBottom: '10px' }}>
            Work Experience
          </h3>

          <p>
            <strong>Independent Full-Stack Developer</strong>
          </p>
          <p>2025 – Present</p>
          <ul style={{ marginBottom: '10px' }}>
            <li>Building full-stack applications using Java, Spring Boot, and REST APIs.</li>
            <li>Designing UI/UX interfaces using Figma for client and personal projects.</li>
            <li>Customizing Shopify themes and enhancing ecommerce workflows.</li>
            <li>Developing LifeOS and MotorHub full-stack applications.</li>
            <li>Deploying applications on Render and Vercel.</li>
          </ul>

          <p>
            <strong>Engineering Intern (SIWES)</strong>
          </p>
          <p>NNPC Enserv — July 2023 – Sept 2023</p>
          <ul style={{ marginBottom: '10px' }}>
            <li>Assisted with mechanical systems maintenance and inspections.</li>
            <li>Shadowed engineers and contributed to safety assessments.</li>
            <li>Prepared technical reports and documentation.</li>
          </ul>

          <p>
            <strong>Industrial Trainee (SIWES)</strong>
          </p>
          <p>NPDC — April 2024 – Sept 2024</p>
          <ul style={{ marginBottom: '10px' }}>
            <li>Performed mechanical diagnostics on field equipment.</li>
            <li>Assisted with maintenance on pumps and compressors.</li>
            <li>Documented engineering operations and findings.</li>
          </ul>

          <h3 style={{ fontSize: '16px', marginTop: '20px', marginBottom: '10px' }}>Education</h3>
          <p>Benson Idahosa University</p>
          <p>Bachelor of Engineering (B.Eng), Mechanical Engineering — 2025</p>

          <h3 style={{ fontSize: '16px', marginTop: '20px', marginBottom: '10px' }}>
            Projects & Highlights
          </h3>
          <ul style={{ marginBottom: '10px' }}>
            <li>
              LifeOS (In Development): Multi-module ecosystem for mobility, finance, learning, and
              productivity.
            </li>
            <li>
              MotorHub (In Development): Full vehicle marketplace with secure auths, image uploads,
              filtering, and admin panel.
            </li>
            <li>Notepad Web App (React + Java): Deployed on Render/Vercel.</li>
            <li>Secure Blog Platform: Role-based access + user profiles.</li>
            <li>Password Reset Module: Token-based email reset system.</li>
            <li>Full-Stack Microservices Prototypes.</li>
            <li>Portfolio Website built with Dualite.</li>
          </ul>

          <h3 style={{ fontSize: '16px', marginTop: '20px', marginBottom: '10px' }}>
            Certifications
          </h3>
          <ul style={{ marginBottom: '10px' }}>
            <li>Java Full Stack Development</li>
            <li>Git & GitHub for Teams</li>
            <li>Basic AI Automation with APIs</li>
            <li>LCAT Technical Certificate</li>
          </ul>
        </div>
      </div>

      {/* Expanded Image Modal */}
      {isImageExpanded && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
          onClick={handleCloseImage}
        >
          <div className="relative">
            <img
              src="/images/WhatsApp Image 2025-09-08 at 13.23.27_7a4ce336.jpg"
              alt="Profile Expanded"
              className="max-w-[90vw] max-h-[90vh] rounded-lg shadow-2xl"
            />
            <button
              onClick={handleCloseImage}
              className="absolute top-2 right-2 text-white text-3xl bg-gray-800 rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
