import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { event } from "@/lib/content";

// Inter is the MiTran Global site's sans; used for every headline and body line.
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// Condensed caps for the event lock-up tile only.
const oswald = Oswald({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-lockup", display: "swap" });

// Title and description follow the active event format (lib/content.ts)
const title = event.metaTitle;
const description = event.metaDescription;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "MiTran Global" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#08090c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
     <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
            // Remove name, email and phone from the thank-you link before Meta reads it
if(location.pathname.indexOf('/thank-you')===0&&location.search){
var q=new URLSearchParams(location.search),keep=new URLSearchParams();
q.forEach(function(v,k){if(k.indexOf('utm_')===0||k==='fbclid'||k==='gclid')keep.set(k,v)});
var qs=keep.toString();history.replaceState(history.state,'',location.pathname+(qs?'?'+qs:''))}
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1842531586795434');
fbq('track', 'PageView');
            `,
          }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=1842531586795434&ev=PageView&noscript=1" />`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
