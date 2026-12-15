import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  books,
  aiCourseCopy,
  career,
  contactEmail,
  interviews,
  lecturerContent,
  platforms,
  principles,
  publicAsset,
  profile,
  seminars,
  series,
  testimonialImages,
  videoCallouts,
} from "./data.js";
import {
  BookCard,
  ContactCallout,
  ContentDialog,
  ExternalLink,
  getYoutubeEmbedUrl,
  PageIntro,
  SectionHeading,
  Tag,
} from "./components.jsx";

function PageFrame({ children, className = "" }) {
  return <div className={`page-content ${className}`}>{children}</div>;
}

function PageTitle({ title, description }) {
  useEffect(() => {
    document.title = `${title} | CyberSimman`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [title, description]);
  return null;
}

function FeaturedBook({ book }) {
  return (
    <Link className="featured-book" to="/books">
      {book.image && <img src={book.image} alt="" loading="lazy" />}
      <span className="featured-book-copy">
        <span className="card-kicker">From the bookshelf</span>
        <strong>{book.title}</strong>
        <span>{book.subtitle}</span>
        <span className="text-link">Explore all books <span aria-hidden="true">↗</span></span>
      </span>
    </Link>
  );
}

export function HomePage() {
  const featuredBooks = [books[1], books[0], books[6]];
  return (
    <PageFrame className="home-page">
      <PageTitle
        title="Journalist, Writer & Educator"
        description="Meet CyberSimman, an independent journalist and technology writer chronicling the internet and AI."
      />
      <section className="hero reveal">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" />A Tamil journalist’s digital profile</div>
          <h1>The internet<br />is my <em>beat.</em></h1>
          <p className="hero-role">{profile.title}</p>
          <p className="hero-lead">{profile.introduction}</p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/cybersimman-things">Discover my story <span aria-hidden="true">↗</span></Link>
            <Link className="button button-outline" to="/books">Explore the books</Link>
          </div>
          <div className="hero-note">
            <span className="note-line" />
            <span>{profile.tagline}</span>
          </div>
        </div>
        <figure className="hero-photo">
          <img src={publicAsset("images/Hero%20Image.jpg")} alt="CyberSimman speaking at an event" />
          <figcaption><span>Curiosity, context, criticism.</span><span>01 / 04</span></figcaption>
          <span className="photo-stamp" aria-hidden="true">25+<small>years<br />online</small></span>
        </figure>
        <a className="hero-scroll" href="#first-notes"><span>Scroll to explore</span><span aria-hidden="true">↓</span></a>
      </section>

      <section className="intro-band" id="first-notes">
        <div className="intro-mark" aria-hidden="true">“</div>
        <div>
          <p className="eyebrow">A beat shaped by the web</p>
          <p className="intro-statement">
            “Internet journalist” feels like the most apt introduction. For over 25 years, I have written consistently about the internet and technology.
          </p>
        </div>
        <Link className="round-link" to="/cybersimman-things" aria-label="Read the story">↗</Link>
      </section>

      <section className="section-block">
        <SectionHeading eyebrow="What I bring to the page" title="A curious mind. A critical lens." link="My approach" to="/cybersimman-things" />
        <div className="skill-grid">
          {profile.skills.map((skill, index) => (
            <div className="skill-item" key={skill}>
              <span className="skill-number">{String(index + 1).padStart(2, "0")}</span>
              <span>{skill}</span>
              <span className="skill-mark" aria-hidden="true">↗</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block shelf-section">
        <SectionHeading eyebrow="Ideas in print" title="Series that became books." link="All books" to="/books" />
        <div className="featured-books">
          {featuredBooks.map((book) => <FeaturedBook key={book.title} book={book} />)}
        </div>
      </section>

      <section className="home-journey">
        <div>
          <p className="eyebrow">From the newsroom to the classroom</p>
          <h2>More than a quarter-century following what comes next.</h2>
        </div>
        <p>Newspapers, independent writing, books and nearly seven years teaching digital journalism have all shaped the way I make sense of the internet.</p>
        <Link className="text-link" to="/experience">Follow the journey <span aria-hidden="true">↗</span></Link>
      </section>

      <ContactCallout />
    </PageFrame>
  );
}

export function CybersimmanPage() {
  return (
    <PageFrame>
      <PageTitle title="Cybersimman Things" description="The story and journalistic approach behind the CyberSimman identity." />
      <PageIntro
        number="01"
        eyebrow="The person behind the byline"
        title={<>An internet journalist.<br /><em>And now an AI critic.</em></>}
        lead="CyberSimman began as a blog name. Over time, it became a digital identity—and a way to describe the beat that has held my attention for more than 25 years."
      />
      <section className="story-grid story-opening">
        <div className="story-photo-wrap">
          <img src={publicAsset("images/Profile%20image.jpeg")} alt="CyberSimman at a teaching event" loading="lazy" />
          <span className="image-caption">A life spent learning, writing and sharing.</span>
        </div>
        <div className="story-copy">
          <p className="eyebrow">The beat</p>
          <h2>Technology is never only technology.</h2>
          <p>I often describe myself as an independent journalist, blogger, author and guest lecturer in digital journalism. “Internet journalist” feels most apt: a journalist’s beat is the field they follow deeply, and for me that field has been the internet.</p>
          <p>My journalistic work has also ranged across business, cinema, literature, politics and agriculture. The internet and technology eventually became my focus—and I now write about artificial intelligence with a critical eye.</p>
          <div className="tag-row"><Tag>Internet</Tag><Tag>Technology</Tag><Tag>AI criticism</Tag></div>
        </div>
      </section>

      <section className="section-block timeline-story">
        <SectionHeading eyebrow="A beginning online" title="The Yahoo era." />
        <div className="editorial-copy">
          <p>I entered journalism in the early 1990s, but discovered the internet toward the end of that decade—through Yahoo. For many years, Yahoo was my gateway to the web and my preferred search engine.</p>
          <p>Its news portal was one of the best ways to keep up with current events online, and it led me to many useful websites. That experience became one of the inspirations behind my newsletter.</p>
        </div>
      </section>

      <section className="section-block split-section">
        <div className="split-heading">
          <p className="eyebrow">Writing for the web</p>
          <h2>A newspaper column became a lifelong beat.</h2>
        </div>
        <div className="editorial-copy">
          <p>At the daily newspaper Maalai Chudar, I was given a regular column on the internet. In a time when internet access was rare, being able to use it and document its events and trends every day became instrumental in my growth as an internet journalist.</p>
          <p>After more than a decade writing about internet-related topics for the newspaper, I began blogging in 2008 under the name “CyberSimman.” The blog started as an extension of my column and grew into its own identity.</p>
          <p>My first internet series appeared in Chutti Vikatan. I also wrote for Vikatan.com about the Arab Spring and the role of social media.</p>
        </div>
      </section>

      <section className="section-block publications-block">
        <SectionHeading eyebrow="The digital path" title="Following the questions wherever they lead." />
        <p className="wide-lead">After a year and a half at the Tamil edition of India Today, I became an independent journalist. Alongside my own blog, I contributed articles and series to publications including:</p>
        <div className="publication-list">
          {["Tamil Computer", "Puthiya Thalaimurai Kalvi", "4TamilMedia", "Puthiyathalaimurai", "Dinamani", "Tamil YourStory", "Dinamalar Pattam", "Hindu Tamil Thisai", "Vikatan.com", "Vanigamani"].map((item) => <span key={item}>{item}</span>)}
        </div>
        <p className="editorial-copy">I have written columns and recurring features for Tamil Hindu in print supplements and its digital edition, including series on artificial intelligence for Hindu Tamil Kamadhenu and Dinamalar Pattam.</p>
      </section>

      <section className="section-block approach-section">
        <SectionHeading eyebrow="My journalistic approach" title="A literary sensibility, applied to technology." />
        <div className="principle-list">
          {principles.map((principle, index) => (
            <article className="principle-row" key={principle}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{principle}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactCallout compact />
    </PageFrame>
  );
}

export function ExperiencePage() {
  return (
    <PageFrame>
      <PageTitle title="Experience" description="A career across Tamil journalism, independent writing and digital media." />
      <PageIntro
        number="02"
        eyebrow="A career in journalism"
        title={<>The work changed.<br /><em>The questions stayed.</em></>}
        lead="A route through Tamil newsrooms, independent journalism, writing about the internet and the classroom."
      />
      <section className="section-block career-section">
        <div className="career-note">
          <p className="eyebrow">Career path</p>
          <p>A timeline of roles across Tamil newsrooms.</p>
        </div>
        <ol className="career-timeline" aria-label="Career timeline">
          {career.map((item) => (
            <li key={item.organisation}>
              <span className="career-period">{item.period}</span>
              <div><h2>{item.organisation}</h2><p>{item.role}</p></div>
              <span className="career-dot" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </section>
      <section className="section-block experience-notes">
        <SectionHeading eyebrow="After the newsroom" title="Independent by choice. Internet by beat." />
        <div className="experience-card-grid">
          <article className="detail-card"><span className="card-kicker">Since 2008</span><h3>CyberSimman</h3><p>A blog that began as an extension of a newspaper column and grew into a distinct digital identity.</p></article>
          <article className="detail-card"><span className="card-kicker">Independent work</span><h3>Writing &amp; columns</h3><p>Articles, series and recurring features across Tamil publications on the internet, technology and AI.</p></article>
          <article className="detail-card"><span className="card-kicker">2017 onward</span><h3>Digital journalism educator</h3><p>An opportunity to teach at Loyola Kaushal Kendra led to nearly seven years of teaching and mentoring.</p></article>
        </div>
      </section>
      <section className="section-block testimonial-section">
        <SectionHeading eyebrow="Teaching, journalism & community" title="Testimonials" />
        <div className="testimonial-grid">
          {testimonialImages.map((item) => (
            <figure className="testimonial-card" key={item.title}>
              <img src={item.image} alt={item.alt} loading="lazy" />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <ContactCallout compact />
    </PageFrame>
  );
}

export function BooksPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 6;
  const totalPages = Math.ceil(books.length / booksPerPage);
  const visibleBooks = books.slice(
    (currentPage - 1) * booksPerPage,
    currentPage * booksPerPage,
  );

  function showPage(page) {
    setCurrentPage(page);
    document.getElementById("books-list")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <PageFrame>
      <PageTitle title="Books" description="Books by CyberSimman on computing, internet history, journalism and artificial intelligence." />
      <PageIntro
        number="03"
        eyebrow="Ideas gathered between covers"
        title={<>A shelf full of<br /><em>connected worlds.</em></>}
        lead="Books on the history of the internet, technology, journalism and the people whose work deserves to be remembered."
      />
      <section className="book-list" id="books-list" aria-label="Books">
        {visibleBooks.map((book, index) => <BookCard key={book.title} book={book} index={index} />)}
      </section>
      <nav className="book-pagination" aria-label="Book pages">
        <button type="button" onClick={() => showPage(currentPage - 1)} disabled={currentPage === 1}>
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, index) => {
          const page = index + 1;
          return (
            <button
              type="button"
              key={page}
              aria-label={`Go to books page ${page}`}
              aria-current={currentPage === page ? "page" : undefined}
              onClick={() => showPage(page)}
            >
              {page}
            </button>
          );
        })}
        <span aria-live="polite" aria-atomic="true">Page {currentPage} of {totalPages}</span>
        <button type="button" onClick={() => showPage(currentPage + 1)} disabled={currentPage === totalPages}>
          Next
        </button>
      </nav>
      <ContactCallout compact />
    </PageFrame>
  );
}

export function SeriesPage() {
  const [selectedSeries, setSelectedSeries] = useState(null);

  return (
    <PageFrame>
      <PageTitle title="Series" description="Selected newspaper and magazine series on the web, technology, business and culture." />
      <PageIntro
        number="04"
        eyebrow="Writing in chapters"
        title={<>Stories of a changing web.<br /><em>Written in chapters.</em></>}
        lead="Explore the 18 series named in the supplied profile, from machines and aviation to search engines, startups and social media."
      />
      <section className="series-grid" aria-label="Selected writing series">
        {series.map((item, index) => (
          <article className="series-card reveal" key={item.title} style={{ "--delay": `${(index % 3) * 55}ms` }}>
            <span className="series-number">{String(index + 1).padStart(2, "0")}</span>
            <p className="card-kicker">{item.publication}</p>
            <h2>{item.title}</h2>
            <p>{item.description[0]}</p>
            <button
              className="series-bottom series-open-button"
              type="button"
              aria-label={`Read the full ${item.title} series description`}
              onClick={() => setSelectedSeries(item)}
            >
              <span>Read full story</span><span aria-hidden="true">↗</span>
            </button>
          </article>
        ))}
      </section>
      {selectedSeries && <ContentDialog item={selectedSeries} onClose={() => setSelectedSeries(null)} />}
      <ContactCallout compact />
    </PageFrame>
  );
}

export function LecturerPage() {
  return (
    <PageFrame>
      <PageTitle title="Lecturer & AI Course" description="Digital journalism teaching at Loyola Kaushal Kendra and AI course mentorship." />
      <PageIntro
        number="05"
        eyebrow="Learning goes both ways"
        title={<>Digital journalism<br /><em>in the classroom.</em></>}
        lead="My teaching journey at Loyola College’s Kaushal Kendra—shared here with the full account from my profile."
      />
      <section className="lecturer-feature">
        <div className="lecturer-copy">
          <p className="eyebrow">Loyola Kaushal Kendra</p>
          <h2>Lecturer in Digital Journalism</h2>
          <p className="lecturer-institution">Loyola College · Kaushal Kendra</p>
          <p>Teaching became a rewarding part of my work as an independent journalist. The full story includes the journey into the classroom, what I learned with students, and the experiences I continue to carry with me.</p>
        </div>
        <div className="lecturer-photo">
          <img src={publicAsset("images/Prism.jpeg")} alt="Prism event photo" loading="lazy" />
        </div>
      </section>

      <section className="section-block lecturer-full-copy">
        <SectionHeading eyebrow="The journey & the process" title="A new role, and a shared process of learning." />
        <div className="lecturer-content-grid">
          <article className="lecturer-copy-card">
            <p className="eyebrow">The Journey</p>
            {lecturerContent.journey.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </article>
          <article className="lecturer-copy-card">
            <p className="eyebrow">The Process</p>
            {lecturerContent.process.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </article>
        </div>
      </section>

      <section className="lecturer-experience-panel">
        <div className="lecturer-experience-number">~7<small>years</small></div>
        <div>
          <p className="eyebrow">Experience</p>
          <h2>Guest lecturer in Digital Journalism</h2>
          <p>{lecturerContent.experience}</p>
        </div>
      </section>

      <section className="section-block after-loyola-section">
        <SectionHeading eyebrow="After Loyola" title="Returning to writing, while keeping the classroom close." />
        <div className="after-loyola-copy">
          {lecturerContent.afterLoyola.map((paragraph, index) => (
            <p key={paragraph}><span>{String(index + 1).padStart(2, "0")}</span>{paragraph}</p>
          ))}
        </div>
        <aside className="next-teaching-note">
          <span className="next-teaching-mark" aria-hidden="true">↗</span>
          <p>{lecturerContent.nextTeachingOpportunity}</p>
        </aside>
      </section>

      <section className="section-block takeaways-section">
        <SectionHeading eyebrow="Takeaways" title="What teaching continues to mean to me." />
        <ol className="lecturer-takeaways">
          {lecturerContent.takeaways.map((item, index) => (
            <li key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></li>
          ))}
        </ol>
      </section>

      <section className="student-memory student-memory-full">
        <div className="student-photo">
          <img src={publicAsset("images/prism2.jpeg")} alt="Prism2 event photo" loading="lazy" />
        </div>
        <div>
          <p className="eyebrow">Wishes from Students</p>
          <h2>A joy I never expected.</h2>
          {lecturerContent.studentWishes.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="signature">Thank you to all my students.</p>
        </div>
      </section>

      <section className="ai-course-section" id="ai-course">
        <div className="course-topline"><span className="eyebrow">AI Training Course</span><span className="course-badge">AI / TRAINING</span></div>
        <h2>Understanding AI beyond the hype.</h2>
        <div className="ai-course-copy">
          {aiCourseCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>
      <section className="section-block">
        <SectionHeading eyebrow="Teaching, together" title="The classroom is still my platform." />
        <p className="wide-lead">I gladly embrace opportunities to teach through lectures, workshops and special events, and remain open to discussions with students.</p>
        <Link className="button button-dark" to="/contact">Invite me to teach <span aria-hidden="true">↗</span></Link>
      </section>
    </PageFrame>
  );
}

export function SeminarsPage() {
  const [selectedSeminar, setSelectedSeminar] = useState(null);

  return (
    <PageFrame>
      <PageTitle title="Seminars & Speaking" description="Seminars, workshops and classroom talks on internet technology, journalism and AI." />
      <PageIntro
        number="06"
        eyebrow="This is my platform"
        title={<>From hesitation<br />to a room full of <em>questions.</em></>}
        lead="I have spoken at college programmes, workshops and public events. The classroom remains the platform I enjoy most: a place to share experience and encourage the next generation."
      />
      <section className="origin-story">
        <div className="origin-mark" aria-hidden="true">2012</div>
        <div>
          <p className="eyebrow">The first invitation</p>
          <h2>A friend opened the door.</h2>
          <p>Senior journalist and friend Aravindan recognised my experience and invited me to teach internet technology to journalism students at Namma Chennai magazine. I was working at Maalai Chudar. I prepared carefully, with notes and plenty of inner tension; those first classes became the foundation for many more.</p>
        </div>
      </section>
      <section className="section-block">
        <SectionHeading eyebrow="Talks, workshops & classrooms" title="Sharing what the work has taught me." />
        <div className="series-grid seminar-series-grid">
          {seminars.map((item, index) => (
            <article className="series-card reveal" key={item.title} style={{ "--delay": `${(index % 3) * 55}ms` }}>
              <span className="series-number">{String(index + 1).padStart(2, "0")}</span>
              <p className="card-kicker">Talks, workshops & classrooms</p>
              <h2>{item.title}</h2>
              <p>{item.description[0]}</p>
              <button
                className="series-bottom series-open-button"
                type="button"
                aria-label={`Read the full ${item.title} seminar description`}
                onClick={() => setSelectedSeminar(item)}
              >
                <span>Read full story</span><span aria-hidden="true">↗</span>
              </button>
            </article>
          ))}
        </div>
      </section>
      {selectedSeminar && <ContentDialog item={selectedSeminar} onClose={() => setSelectedSeminar(null)} />}
      <ContactCallout />
    </PageFrame>
  );
}

export function InterviewsPage() {
  const [selectedInterview, setSelectedInterview] = useState(null);

  return (
    <PageFrame>
      <PageTitle title="Interviews & Videos" description="Selected media conversations and video features with CyberSimman." />
      <PageIntro
        number="07"
        eyebrow="In conversation"
        title={<>A few questions can open<br /><em>a whole new world.</em></>}
        lead="Conversations about Tamil in the digital era, journalism, literature, blogging and artificial intelligence."
      />
      <section className="interview-grid" aria-label="Media interviews">
        {interviews.map((item, index) => (
          <article className="interview-card" key={item.title}>
            <div className="video-art" aria-hidden="true"><span>▶</span><span className="video-index">{String(index + 1).padStart(2, "0")}</span></div>
            <div className="interview-copy">
              <p className="card-kicker">Media conversation</p>
              <h2>{item.title}</h2>
              {item.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {item.url && getYoutubeEmbedUrl(item.url) ? (
                <button className="text-link video-watch-button" type="button" onClick={() => setSelectedInterview(item)}>
                  Watch interview <span aria-hidden="true">▶</span>
                </button>
              ) : item.url ? (
                <ExternalLink href={item.url}>Read interview</ExternalLink>
              ) : (
                <span className="link-pending">Video link not included in the supplied document</span>
              )}
            </div>
          </article>
        ))}
      </section>
      {selectedInterview && <ContentDialog item={selectedInterview} videoUrl={selectedInterview.url} onClose={() => setSelectedInterview(null)} />}
    </PageFrame>
  );
}

export function PlatformsPage() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <PageFrame>
      <PageTitle title="Platforms" description="Explore the online platforms and writing channels named in the profile." />
      <PageIntro
        number="08"
        eyebrow="Find me online"
        title={<>The writing lives<br /><em>across platforms.</em></>}
        lead="Explore the blog, newsletter, news guide and videos through their official platform links."
      />
      <section className="platform-list">
        {platforms.map((platform, index) => (
          <article className="platform-row" key={platform.name}>
            <span className="platform-index">{String(index + 1).padStart(2, "0")}</span>
            <div><h2>{platform.name}</h2><p>{platform.detail}</p></div>
            <ExternalLink href={platform.url} className="button button-outline platform-visit-link">
              Visit platform
            </ExternalLink>
          </article>
        ))}
      </section>
      <section className="section-block youtube-section">
        <SectionHeading eyebrow="Cybersimman YouTube" title="Web stories, explainers & curiosities." />
        <div className="video-callouts">
          {videoCallouts.map((video, index) => (
            <article className="video-callout" key={video.url}>
              <span className="callout-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="callout-title">{video.title}</span>
              <div className="callout-links">
                <button className="callout-watch-button" type="button" onClick={() => setSelectedVideo(video)}>
                  Watch here <span aria-hidden="true">▶</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
      {selectedVideo && <ContentDialog item={selectedVideo} videoUrl={selectedVideo.url} onClose={() => setSelectedVideo(null)} />}
      <ContactCallout compact />
    </PageFrame>
  );
}

export function ContactPage() {
  return (
    <PageFrame className="contact-page">
      <PageTitle title="Contact" description="Contact CyberSimman by email or phone for writing, lectures and conversations." />
      <PageIntro
        number="09"
        eyebrow="For work, ideas and invitations"
        title={<>Let’s start with<br /><em>a good question.</em></>}
        lead="For writing opportunities, guest lectures, workshops or a conversation about the internet and AI, get in touch."
      />
      <section className="contact-panel">
        <div className="contact-panel-heading">
          <p className="eyebrow">Direct contact</p>
          <h2>Choose the way that works for you.</h2>
        </div>
        <a className="contact-method" href={`mailto:${contactEmail}`}>
          <span className="contact-method-label">Email</span>
          <span className="contact-method-value">enarasimhan@gmail.com</span>
          <span className="contact-method-arrow" aria-hidden="true">↗</span>
        </a>
        <a className="contact-method" href="tel:+919677058746">
          <span className="contact-method-label">Phone</span>
          <span className="contact-method-value">+91 9677058746</span>
          <span className="contact-method-arrow" aria-hidden="true">↗</span>
        </a>
      </section>
      <div className="contact-topics">
        <p className="eyebrow">Good reasons to say hello</p>
        <div className="tag-row"><Tag>Writing &amp; columns</Tag><Tag>Guest lectures</Tag><Tag>Workshops</Tag><Tag>Internet &amp; AI</Tag></div>
      </div>
      <Link className="back-home" to="/">← Back to the beginning</Link>
    </PageFrame>
  );
}

export function NotFoundPage() {
  return (
    <PageFrame className="not-found-page">
      <PageTitle title="Page not found" description="The requested page could not be found." />
      <p className="eyebrow">404 / Lost in the web</p>
      <h1>This page wandered<br /><em>off the internet.</em></h1>
      <p className="page-lead">The address may have changed, or the page may not exist.</p>
      <Link className="button button-dark" to="/">Return home <span aria-hidden="true">↗</span></Link>
    </PageFrame>
  );
}
