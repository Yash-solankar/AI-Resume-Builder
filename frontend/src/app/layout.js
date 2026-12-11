import { AuthProvider } from '@/context/AuthContext';
import Header from '@/components/Header'; // We'll create this next
import './globals.css';

export const metadata = {
  title: 'AI Resume Builder',
  description: 'Build your resume with the power of AI',
};

export default function RootLayout({ children }) {
  return (
    // Add suppressHydrationWarning here
    <html lang="en" suppressHydrationWarning> 
      {/* It is also best practice to add it to the body tag */}
      <body suppressHydrationWarning>
        <AuthProvider>
          <Header />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
