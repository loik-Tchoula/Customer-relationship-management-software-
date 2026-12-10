import './globals.css';
import Sidebar from '@/components/Sidebar';

export const metadata = {
  title: 'PulseCRM - Customer Relationship Management',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex bg-slate-100 text-slate-900 antialiased">
        <Sidebar />
        <main className="flex-1 p-8 overflow-y-auto">{children}</main>
      </body>
    </html>
  );
}
