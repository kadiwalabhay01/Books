const bookUrl =
  "https://books.google.co.in/books?id=J8dqtO6XqPMC&lpg=PP1&pg=PP1&output=embed";

export default function Home() {
  return (
    <main className="page">
      <section className="book-preview">
        <h1>Book Preview</h1>
        <iframe
          title="Google Books preview"
          src={bookUrl}
          width={500}
          height={500}
          frameBorder="0"
          scrolling="no"
          className="book-frame"
        />
        <a
          href="https://books.google.co.in/books?id=J8dqtO6XqPMC&lpg=PP1&pg=PP1"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Books ↗
        </a>
      </section>
    </main>
  );
}
