import "./globals.css";

export const metadata = {
  title: "Healthcare Education",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-800">{children}</body>
    </html>
  );
}
