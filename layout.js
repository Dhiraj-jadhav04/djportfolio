import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Dhiraj Jadhav | AI & Data Portfolio",
  description: "Portfolio of Dhiraj Jadhav - Aspiring AI and Data enthusiast",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-950 text-slate-50 min-h-screen selection:bg-slate-500/30`}>
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(17,24,39,1),rgba(9,9,11,1))] -z-10" />
        {children}
      </body>
    </html>
  );
}
