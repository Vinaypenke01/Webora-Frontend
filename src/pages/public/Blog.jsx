import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FaBlog, FaArrowRight } from 'react-icons/fa';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Pagination from '../../components/ui/Pagination';
import EmptyState from '../../components/ui/EmptyState';
import Loader from '../../components/ui/Loader';
import Reveal from '../../components/ui/Reveal';

const Blog = () => {
    const { blogs, loading } = useApp();
    const [currentPage, setCurrentPage] = useState(1);
    const blogsPerPage = 6;

    const totalPages = Math.ceil(blogs.length / blogsPerPage);
    const indexOfLastBlog = currentPage * blogsPerPage;
    const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
    const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);
    const featuredBlog = blogs[0];

    if (loading) {
        return (
            <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#09090B] flex items-center justify-center">
                <Loader text="Loading Articles..." />
            </div>
        );
    }

    return (
        <div className="bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100">
            <PageHeader
                badge="JOURNAL // INSIGHTS"
                title="Our Blog"
                subtitle="Engineering deep dives, UI/UX trends, and digital strategy from our studio"
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Blog' },
                ]}
            />

            <section className="section-padding">
                <div className="container-custom">
                    {/* Featured Post */}
                    {featuredBlog && (
                        <Reveal className="mb-14">
                            <Card variant="rgb" padding={false} className="overflow-hidden">
                                <div className="grid grid-cols-1 md:grid-cols-2">
                                    <div className="aspect-video md:aspect-auto overflow-hidden border-b md:border-b-0 md:border-r border-white/10">
                                        <img
                                            src={
                                                featuredBlog.featuredImage ||
                                                'https://via.placeholder.com/800x450?text=Blog+Post'
                                            }
                                            alt={featuredBlog.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="p-8 md:p-10 flex flex-col justify-center">
                                        <span className="cyber-badge w-fit mb-4">
                                            FEATURED // {featuredBlog.category}
                                        </span>
                                        <h2 className="text-2xl md:text-3xl font-heading font-bold text-zinc-950 dark:text-white mb-4">
                                            {featuredBlog.title}
                                        </h2>
                                        <p className="text-zinc-600 dark:text-zinc-400 mb-5 leading-relaxed">
                                            {featuredBlog.excerpt}
                                        </p>
                                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400 mb-6">
                                            <span>{featuredBlog.author}</span>
                                            <span className="text-cyber-cyan">•</span>
                                            <span>{featuredBlog.publishedDate}</span>
                                            <span className="text-cyber-cyan">•</span>
                                            <span>{featuredBlog.readTime}</span>
                                        </div>
                                        <Link to={`/blog/${featuredBlog.slug}`} className="w-fit">
                                            <Button
                                                variant="primary"
                                                icon={<FaArrowRight />}
                                                iconPosition="right"
                                            >
                                                Read Article
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        </Reveal>
                    )}

                    {/* Blog Grid */}
                    {currentBlogs.length > 0 && (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-12">
                                {currentBlogs.slice(featuredBlog ? 1 : 0).map((blog, idx) => (
                                    <Reveal key={blog.id} delay={idx * 0.05}>
                                        <Card padding={false} className="group h-full flex flex-col">
                                            <div className="aspect-video overflow-hidden border-b border-white/10">
                                                <img
                                                    src={
                                                        blog.featuredImage ||
                                                        'https://via.placeholder.com/400x250?text=Blog+Post'
                                                    }
                                                    alt={blog.title}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                            </div>
                                            <div className="p-6 flex-1 flex flex-col justify-between">
                                                <div>
                                                    <span className="font-mono text-xs uppercase tracking-wider text-cyber-cyan">
                                                        {blog.category}
                                                    </span>
                                                    <h3 className="text-xl font-heading font-bold text-zinc-950 dark:text-white mt-2 mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                                        {blog.title}
                                                    </h3>
                                                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4 line-clamp-3">
                                                        {blog.excerpt}
                                                    </p>
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 font-mono text-xs text-slate-500 mb-4">
                                                        <span>{blog.author}</span>
                                                        <span>•</span>
                                                        <span>{blog.readTime}</span>
                                                    </div>
                                                    <Link
                                                        to={`/blog/${blog.slug}`}
                                                        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyber-cyan hover:text-white transition-colors"
                                                    >
                                                        <span>Read More</span>
                                                        <FaArrowRight />
                                                    </Link>
                                                </div>
                                            </div>
                                        </Card>
                                    </Reveal>
                                ))}
                            </div>

                            {totalPages > 1 && (
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    onPageChange={setCurrentPage}
                                />
                            )}
                        </>
                    )}

                    {blogs.length === 0 && (
                        <EmptyState
                            title="No Articles Found"
                            description="Our journal is being updated. Check back soon for new engineering posts!"
                            icon={FaBlog}
                        />
                    )}
                </div>
            </section>
        </div>
    );
};

export default Blog;
