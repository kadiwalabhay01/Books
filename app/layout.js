import "./globals.css";

export const metadata = {
  title: "Book Preview",
  description: "Read a book preview using Google Books.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
