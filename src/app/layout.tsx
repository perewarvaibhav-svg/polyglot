import '../styles/fonts.css';
import '../styles/theme.css';

export const metadata = {
  title: 'Aethera Studio',
  description: 'Beyond silence, we build the eternal.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-inter antialiased bg-white text-black">
        {children}
      </body>
    </html>
  );
}
