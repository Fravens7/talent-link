import { ArrowRight, BrainCircuit, Search, Users, Handshake, Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionWrapper from '../components/ui/SectionWrapper';
import { faker } from '@faker-js/faker';

const services = [
  {
    icon: <Search className="h-10 w-10 text-primary" />,
    title: "Specialized IT Recruitment",
    description: "We find the perfect match for your technical needs, from niche roles to entire teams.",
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: "High-Demand Profile Selection",
    description: "Access our curated network of top-tier talent in areas like AI, DevOps, and Data Science.",
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "Consulting for Team Optimization",
    description: "Enhance your team's structure and performance with our expert guidance.",
  },
  {
    icon: <Handshake className="h-10 w-10 text-primary" />,
    title: "Technical Skills Assessment",
    description: "Ensure candidate quality with our rigorous, real-world technical testing.",
  },
];

const processSteps = [
    { number: "01", title: "Evaluate Needs", description: "We dive deep to understand your company culture, technical stack, and project goals." },
    { number: "02", title: "Search & Select", description: "Leveraging our network, we identify and vet candidates with precision-matched skills." },
    { number: "03", title: "Interview & Verify", description: "We conduct thorough technical and cultural interviews to ensure the perfect fit." },
    { number: "04", title: "Onboard & Follow-up", description: "Our support continues post-placement to guarantee a smooth integration and long-term success." },
];

const testimonials = Array.from({ length: 3 }, () => ({
    name: faker.person.fullName(),
    title: faker.person.jobTitle(),
    company: faker.company.name(),
    avatar: faker.image.avatar(),
    text: faker.lorem.paragraph(),
}));

const HomePage = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary-50">
        <div className="container mx-auto section-padding text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                Connecting <span className="text-primary">IT Talent</span> with the Companies of the Future
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Specialized recruitment solutions for the tech industry. We bridge the gap between ambitious companies and exceptional engineers.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/#contact" className="inline-flex items-center justify-center bg-primary text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105">
                    Find Your Ideal Candidate
                </Link>
                <Link to="/services" className="inline-flex items-center justify-center bg-white text-primary font-semibold px-8 py-4 rounded-lg shadow-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 border border-primary-200">
                    Explore Our Solutions <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </div>
        </div>
      </section>

      {/* Services Section */}
      <SectionWrapper>
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Services</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">From single hires to full team build-outs, we provide comprehensive recruitment services.</p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* How It Works Section */}
      <SectionWrapper className="bg-white">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">How Our Process Works</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">A streamlined, transparent process designed for efficiency and accuracy.</p>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
                <div key={step.number} className="relative">
                    <div className="absolute -left-4 -top-4 text-6xl font-extrabold text-primary-100 -z-10">{step.number}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                </div>
            ))}
        </div>
      </SectionWrapper>

      {/* Testimonials Section */}
      <SectionWrapper>
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Clients Say</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">We're proud to have partnered with innovative companies worldwide.</p>
        </div>
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg flex flex-col">
              <Quote className="w-10 h-10 text-primary-200 mb-4" />
              <p className="text-gray-600 italic mb-6 flex-grow">"{testimonial.text}"</p>
              <div className="flex items-center">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.title}, {testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Contact Form Section */}
      <SectionWrapper id="contact" className="bg-primary-800 text-white">
        <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
                <h2 className="text-3xl md:text-4xl font-bold">Ready to Find the Talent You Need?</h2>
                <p className="mt-4 text-lg text-primary-200">Let's build your dream team. Fill out the form, and one of our experts will be in touch shortly.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-2xl text-gray-800">
                <form className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                            <input type="text" id="name" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" />
                        </div>
                        <div>
                            <label htmlFor="company" className="block text-sm font-medium text-gray-700">Company</label>
                            <input type="text" id="company" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" id="email" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" />
                    </div>
                     <div>
                        <label htmlFor="profile_type" className="block text-sm font-medium text-gray-700">What profile are you looking for?</label>
                        <input type="text" id="profile_type" placeholder="e.g., Senior React Developer" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                        <textarea id="message" rows={4} className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"></textarea>
                    </div>
                    <div>
                        <button type="submit" className="w-full bg-primary text-white font-semibold px-6 py-4 rounded-lg shadow-md hover:bg-primary-700 transition-all duration-300">
                            Get in Touch
                        </button>
                    </div>
                </form>
            </div>
        </div>
      </SectionWrapper>
    </>
  );
};

export default HomePage;
