import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "THREADLOCK — Wear what matters",
  description: "Premium everyday clothing, designed with intention and made to last.",
};

function Header() {
  return <>
    <div className="announcement">A considered approach to everyday clothing · India</div>
    <header className="header"><div className="wrap nav">
      <Link className="logo" href="/">THREADLOCK<span>®</span></Link>
      <nav className="navlinks"><Link href="/shop">Shop</Link><Link href="/shop#essentials">Essentials</Link><Link href="/about">Our story</Link><Link href="/responsibility">Responsibility</Link></nav>
      <div className="navright"><Link className="account" href="/about">Account</Link><Link href="/shop">Bag (0)</Link><button className="menu" aria-label="Open menu">☰</button></div>
    </div></header>
  </>;
}
function Footer(){return <footer className="footer"><div className="wrap"><div className="footer-top"><div><Link className="logo" href="/">THREADLOCK®</Link><p style={{fontSize:13,color:"#6e716d",maxWidth:300,marginTop:14}}>Designed with intention. Made to last. Worn without limits.</p></div><div className="footer-links"><Link href="/shop">Shop</Link><Link href="/about">About</Link><Link href="/responsibility">Responsibility</Link><a href="mailto:hello@threadlock.devs.surf">Contact</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} THREADLOCK</span><span>Wear what matters.</span></div></div></footer>}
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body><Header/>{children}<Footer/></body></html>}
