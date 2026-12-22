import { featuredPost, posts } from '../data/content.js';
import Button from './Button.jsx';
import './Blogs.css';

function PostMeta({ category, date }) {
  return (
    <p className="post__meta">
      <span>{category}</span>
      <span className="post__date">{date}</span>
    </p>
  );
}

function ReadMore({ title }) {
  return <Button href="#blogs" variant="outline" size="lg" aria-label={`Read more: ${title}`}>Read More</Button>;
}

export default function Blogs() {
  return (
    <section id="blogs" className="container">
      <div className="blogs__header">
        <h2 className="display">Our Blogs</h2>
        <Button href="#blogs" size="lg">View All</Button>
      </div>

      <article className="post post--featured">
        <img className="post__image" src={featuredPost.image} alt="" loading="lazy" />
        <div className="post__body">
          <PostMeta {...featuredPost} />
          <h3>{featuredPost.title}</h3>
          <p>{featuredPost.text}</p>
          <ReadMore title={featuredPost.title} />
        </div>
      </article>

      <div className="blogs__grid">
        {posts.map((post) => (
          <article className="post" key={post.title}>
            <img className="post__image" src={post.image} alt="" loading="lazy" />
            <div className="post__body">
              <PostMeta {...post} />
              <h3>{post.title}</h3>
              <p>{post.text}</p>
              <ReadMore title={post.title} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
