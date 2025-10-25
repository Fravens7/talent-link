import { faker } from '@faker-js/faker';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionWrapper from '../components/ui/SectionWrapper';

const blogPosts = Array.from({ length: 6 }, () => ({
    id: faker.string.uuid(),
    title: faker.lorem.sentence(8),
    category: faker.commerce.department(),
    author: faker.person.fullName(),
    date: faker.date.past().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    excerpt: faker.lorem.paragraph(2),
    imageUrl: `https://picsum.photos/seed/${faker.string.uuid()}/800/600`,
}));

const BlogPage = () => {
  return (
    <>
      {/* Page Header */}
      <section className="bg-white">
        <div className="container mx-auto section-padding text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">Tech & Recruitment Insights</h1>
            <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                Stay updated with the latest trends, tips, and best practices in the IT industry and talent acquisition.
            </p>
        </div>
      </section>

      {/* Blog List Section */}
      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {blogPosts.map(post => (
            <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group">
              <img src={post.imageUrl} alt={post.title} className="h-56 w-full object-cover" />
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-sm font-semibold text-primary uppercase">{post.category}</p>
                <h2 className="mt-2 text-xl font-bold text-gray-900 group-hover:text-primary transition-colors duration-300">{post.title}</h2>
                <p className="mt-3 text-gray-600 flex-grow">{post.excerpt}</p>
                <div className="mt-6 flex items-center justify-between text-sm text-gray-500">
                    <span>By {post.author}</span>
                    <span>{post.date}</span>
                </div>
                <Link to="#" className="mt-4 inline-flex items-center font-semibold text-primary">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
};

export default BlogPage;
