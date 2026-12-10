import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FaArrowRight } from 'react-icons/fa';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const BlogDetail = () => {
    const { slug } = useParams();
    const { blogs } = useApp();

    const blog = blogs.find((b) => b.slug === slug);

    if (!blog) {
        return (
            <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
                <Card className="text-center max-w-md">
                    <h2 className="text-2xl font-heading font-bold text-white mb-3">
                        Blog Post Not Found
                    </h2>
                    <Link to="/blog">
                        <Button variant="primary">Back to Blog</Button>
                    </Link>
                </Card>
            </div>
        );
    }

    const relatedBlogs = blogs
        .filter((b) => b.category === blog.category && b.id !== blog.id)
        .slice(0, 3);

    return (
        <div className="bg-obsidian text-slate-100">
            <PageHeader
                badge={blog.category?.toUpperCase()}
                title={blog.title}
                subtitle={`${blog.author} • ${blog.publishedDate} • ${blog.readTime}`}
                breadcrumbs={[
                    { name: 'Home', path: '/' },
                    { name: 'Blog', path: '/blog' },
                    { name: blog.title },
                ]}
                image={blog.featuredImage}
            />

            <section className="section-padding">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <Card hover={false} className="p-8 md:p-12">
                            <p className="text-lg md:text-xl text-cyber-cyan/90 font-medium leading-relaxed mb-8 pb-6 border-b border-white/10">
                                {blog.excerpt}
                            </p>

                            <div className="text-slate-300 text-base md:text-lg leading-relaxed whitespace-pre-line mb-10">
                                {blog.content}
                            </div>

                            {blog.tags && blog.tags.length > 0 && (
                                <div className="pt-6 border-t border-white/10">
                                    <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400 mb-4">
                                        Tags
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {blog.tags.map((tag, index) => (
                                            <span
                                                key={index}
                                                className="px-3.5 py-1.5 bg-cyber-cyan/10 border border-cyber-cyan/30 rounded-full font-mono text-xs text-cyber-cyan"
                                            >
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </Card>
                    </div>
                </div>
            </section>

            {/* Related Posts */}
            {relatedBlogs.length > 0 && (
                <section className="section-padding bg-obsidian-400/60 border-t border-white/10">
                    <div className="container-custom">
                        <h2 className="text-3xl font-heading font-bold text-center text-white mb-12">
                            Related Articles
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                            {relatedBlogs.map((relatedBlog) => (
                                <Card key={relatedBlog.id} padding={false} className="group">
                                    <div className="aspect-video overflow-hidden border-b border-white/10">
                                        <img
                                            src={relatedBlog.featuredImage}
                                            alt={relatedBlog.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h4 className="font-heading font-bold text-white mb-2">
                                            {relatedBlog.title}
                                        </h4>
                                        <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                                            {relatedBlog.excerpt}
                                        </p>
                                        <Link
                                            to={`/blog/${relatedBlog.slug}`}
                                            className="font-mono text-xs uppercase tracking-wider text-cyber-cyan hover:text-white inline-flex items-center gap-2"
                                        >
                                            <span>Read Article</span>
                                            <FaArrowRight />
                                        </Link>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default BlogDetail;
