import type { Metadata } from "next";
import { LOGO_WHITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Your place is saved | MiTran Global",
  robots: { index: false, follow: false },
};

// Meta Lead event. Runs once per browser tab, so a refresh is not counted again.
const leadScript = `
(function(){
  try {
    if (sessionStorage.getItem('pls_lead_sent')) return;
    sessionStorage.setItem('pls_lead_sent', '1');
  } catch (e) {}
  if (window.fbq) fbq('track', 'Lead', { content_name: 'Parent Live Session' });
})();
`;

export default function ThankYou() {
  return (
    <main className="stage flex min-h-screen flex-col items-center justify-center px-5 py-16 text-center">
      <script dangerouslySetInnerHTML={{ __html: leadScript }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LOGO_WHITE} alt="MiTran Global" className="h-16 w-auto" />
      <h1 className="mt-10 text-display-1">Thank you! Your place is saved.</h1>
      <p className="mt-6 max-w-[48ch] text-lead">
        We will send the Zoom link on WhatsApp before the masterclass on Saturday, 2 January 2027, 7:00 PM IST.
      </p>
    </main>
  );
}
