export const metadata = {
  title: "AI Content Blog Maker - Revolutionize Your Blogging in Minutes",
  description: "Discover how AI Content Blog Maker simplifies and accelerates blog creation with innovative tools, SEO features, and expert guidance."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, fontFamily: 'Inter' }}>{children}</body>
    </html>
  );
}