import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { contactEmail } from "./data.js";

export function PageIntro({ eyebrow, title, lead, number }) {
  return (
    <header className="page-intro reveal">
      <div className="eyebrow"><span>{number}</span><span>{eyebrow}</span></div>
      <h1>{title}</h1>
      {lead && <p className="page-lead">{lead}</p>}
    </header>
  );
}

export function SectionHeading({ eyebrow, title, link, to }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <p className="eyebrow section-eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {link && <Link className="text-link" to={to}>{link}<span aria-hidden="true"> ↗</span></Link>}
    </div>
  );
}

export function Tag({ children }) {
  return <span className="tag">{children}</span>;
}

export function ExternalLink({ href, children, className = "text-link" }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}<span aria-hidden="true"> ↗</span>
    </a>
  );
}

export function getYoutubeEmbedUrl(url) {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/);
  return match
    ? `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&rel=0`
    : null;
}

export function ContentDialog({ item, onClose, videoUrl }) {
  const dialogRef = useRef(null);
  const description = Array.isArray(item.description)
    ? item.description
    : item.description
      ? [item.description]
      : [];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      className="content-dialog"
      ref={dialogRef}
      aria-labelledby="content-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className="content-dialog-heading">
        <div>
          {item.publication && <p className="eyebrow">{item.publication}</p>}
          {videoUrl && <p className="eyebrow">Watch on YouTube</p>}
        </div>
        <button
          className="content-dialog-close"
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close dialog"
        >
          ×
        </button>
      </div>
      <h2 id="content-dialog-title">{item.title}</h2>
      {videoUrl ? (
        <div className="content-dialog-video">
          <iframe
            src={getYoutubeEmbedUrl(videoUrl)}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="content-dialog-copy">
          {description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      )}
    </dialog>
  );
}

export function BookCard({ book, index }) {
  const [expanded, setExpanded] = useState(false);
  const descriptionId = `book-description-${index}`;

  return (
    <article className="book-card reveal" style={{ "--delay": `${(index % 4) * 70}ms` }}>
      <div className={`book-cover${book.image ? "" : " book-cover-missing"}`}>
        {book.image ? (
          <img src={book.image} alt={`${book.title} book cover`} loading="lazy" />
        ) : (
          <span>Cover image<br />not supplied</span>
        )}
      </div>
      <div className="book-copy">
        <p className="card-kicker">{book.publisher || "Book"}</p>
        <h3>{book.title}</h3>
        <p className="book-subtitle">{book.subtitle}</p>
        {!expanded && (
          <p className="card-description book-summary">
            {book.description.slice(0, 3).join(" ")}
          </p>
        )}
        <div className="book-full-description" id={descriptionId} hidden={!expanded}>
          {book.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="book-actions">
          <button
            className="read-more-button"
            type="button"
            aria-expanded={expanded}
            aria-controls={descriptionId}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? "Read less" : "Read more"}
            <span aria-hidden="true">{expanded ? " ↑" : " ↓"}</span>
          </button>
          {book.purchase ? (
            <ExternalLink href={book.purchase} className="button button-outline buy-book-link">
              Buy this book
            </ExternalLink>
          ) : (
            <span className="link-pending">Purchase link not provided in the supplied document</span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ContactCallout({ compact = false }) {
  return (
    <aside className={`contact-callout${compact ? " contact-callout-compact" : ""}`}>
      <div>
        <p className="eyebrow">Have a story, class or conversation in mind?</p>
        <h2>Let’s talk about the web, technology and AI.</h2>
      </div>
      <a className="button button-light" href={`mailto:${contactEmail}`}>
        Get in touch <span aria-hidden="true">↗</span>
      </a>
    </aside>
  );
}

export function PlaceholderNote({ children }) {
  return <p className="placeholder-note">{children}</p>;
}
