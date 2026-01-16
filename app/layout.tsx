import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LearnThatMath - Free Algebra Learning Platform",
  description: "Learn algebra with AI-powered personalized feedback",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <nav className="bg-blue-600 text-white p-4 shadow-lg">
          <div className="container mx-auto flex justify-between items-center">
            <a href="/" className="text-2xl font-bold">LearnThatMath</a>
            <div className="space-x-4">
              <a href="/" className="hover:underline">Courses</a>
              <a href="/admin" className="hover:underline">Admin</a>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
