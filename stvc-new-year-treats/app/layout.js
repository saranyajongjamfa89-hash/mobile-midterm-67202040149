import "./globals.css";
export const metadata = { title: "STVC New Year Treats Mobile" };
export const viewport = { width: "device-width", initialScale: 1 };
export default function RootLayout({ children }) {
  return (<html lang="th"><body className="bg-rose-50 text-stone-900 antialiased">{children}</body></html>);
}
