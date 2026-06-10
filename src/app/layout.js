import "./globals.css";
import { DataProvider } from "@/context/DataContext";
import DockNav from "@/components/DockNav";
import Footer from "@/components/Footer";
// import AdminPanel from "@/components/AdminPanel";  // disabled — re-enable when needed

export const metadata = {
  title: "Shawkath — Full Stack Developer",
  description:
    "Portfolio of Muhammed Shawkath — Full Stack Engineer crafting elegant digital experiences with Next.js, React and modern web technologies.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body style={{ background: '#080808', color: '#f0ede8' }}>
        <DataProvider>
          {children}
          <Footer />
          <DockNav />
          {/* <AdminPanel /> */}
        </DataProvider>
      </body>
    </html>
  );
}
