import SectionWrapper from '../components/ui/SectionWrapper';
import { faker } from '@faker-js/faker';
import { Linkedin, Twitter } from 'lucide-react';

const teamMembers = Array.from({ length: 4 }, () => ({
    name: faker.person.fullName(),
    title: faker.person.jobTitle(),
    avatar: faker.image.avatar(),
    bio: faker.lorem.sentence(),
}));

const AboutPage = () => {
  return (
    <>
      {/* Page Header */}
      <section className="bg-white">
        <div className="container mx-auto section-padding text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">About TalentLink</h1>
            <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                We are a team of passionate tech recruiters and industry experts dedicated to building the future of work.
            </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <SectionWrapper>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="bg-primary-50 p-10 rounded-lg">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">Our Mission</h2>
            <p className="text-xl text-gray-700 leading-relaxed">"Connecting the best tech companies with the most qualified talent, fostering innovation and growth on both sides."</p>
          </div>
          <div className="bg-gray-800 text-white p-10 rounded-lg">
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-xl leading-relaxed">"To be the leader in specialized IT recruitment, providing fast, effective, and human-centric solutions for the digital age."</p>
          </div>
        </div>
      </SectionWrapper>

      {/* Team Section */}
      <SectionWrapper className="bg-white">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Meet Our Experts</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">The driving force behind our success is our team of dedicated professionals.</p>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <img src={member.avatar} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-white shadow-lg" />
              <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
              <p className="text-primary font-medium">{member.title}</p>
              <p className="text-gray-600 mt-2 text-sm">{member.bio}</p>
              <div className="flex justify-center space-x-4 mt-4 text-gray-500">
                <a href="#" className="hover:text-primary"><Linkedin size={20} /></a>
                <a href="#" className="hover:text-primary"><Twitter size={20} /></a>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
};

export default AboutPage;
