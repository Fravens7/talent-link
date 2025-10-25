import { ArrowRight, CheckCircle, Code, Database, Server, Brain, Layers, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionWrapper from '../components/ui/SectionWrapper';

const profiles = [
    { icon: <Code className="w-8 h-8 text-primary"/>, name: "Full Stack Developers" },
    { icon: <Brain className="w-8 h-8 text-primary"/>, name: "Machine Learning Engineers" },
    { icon: <Server className="w-8 h-8 text-primary"/>, name: "System & Network Administrators" },
    { icon: <Users className="w-8 h-8 text-primary"/>, name: "IT Managers" },
    { icon: <Database className="w-8 h-8 text-primary"/>, name: "Data Analysts" },
    { icon: <Layers className="w-8 h-8 text-primary"/>, name: "Software Architects" },
];

const benefits = [
    { title: "Guaranteed Quality", description: "Every candidate is rigorously vetted for technical excellence and problem-solving ability." },
    { title: "Reduced Time-to-Hire", description: "Our efficient process and extensive network significantly shorten your hiring timeline." },
    { title: "Ensured Technical & Cultural Fit", description: "We go beyond skills to match candidates who align with your team's values and workflow." },
    { title: "Access to Passive Talent", description: "We connect you with top performers who aren't actively looking but are open to the right opportunity." },
];

const ServicesPage = () => {
  return (
    <>
      {/* Page Header */}
      <section className="bg-primary-700 text-white">
        <div className="container mx-auto section-padding text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold">IT Recruitment Services</h1>
            <p className="mt-4 text-lg md:text-xl text-primary-200 max-w-3xl mx-auto">
                We specialize in sourcing, vetting, and placing high-quality technical profiles that drive innovation and growth.
            </p>
        </div>
      </section>

      {/* IT Profiles Section */}
      <SectionWrapper>
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">IT Profiles We Recruit</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Our expertise covers a wide spectrum of the most in-demand roles in technology.</p>
        </div>
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8">
          {profiles.map((profile, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4 hover:shadow-xl transition-shadow duration-300">
              {profile.icon}
              <h3 className="text-lg font-semibold text-gray-800">{profile.name}</h3>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Benefits Section */}
      <SectionWrapper className="bg-white">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Benefits of Our Service</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Partner with us to gain a competitive edge in talent acquisition.</p>
        </div>
        <div className="mt-16 max-w-4xl mx-auto space-y-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start space-x-4">
              <CheckCircle className="w-7 h-7 text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-gray-900">{benefit.title}</h3>
                <p className="text-gray-600 mt-1">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper className="bg-primary-50">
        <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Ready to build your A-Team?</h2>
            <p className="mt-4 text-lg text-gray-600">Let's discuss how we can help you find the perfect technical talent for your needs. The initial consultation is always free.</p>
            <div className="mt-8">
                <Link to="/#contact" className="inline-flex items-center justify-center bg-primary text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:bg-primary-700 transition-all duration-300">
                    Request a Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </div>
        </div>
      </SectionWrapper>
    </>
  );
};

export default ServicesPage;
