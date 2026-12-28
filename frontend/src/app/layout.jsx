import localFont from "next/font/local";
import "./globals.css";

const GTM_ID = "GTM-THWGH5GB";

// Self-hosted (bundled from @fontsource-variable/manrope) so the build never
// needs to reach fonts.googleapis.com.
const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

export const metadata = {
  title: "Makeup Academy in Dehradun | The Big Tree Beauty Academy",
  description:
    "Build a beauty career with practical makeup, hair, nail and skincare courses at The Big Tree Beauty Academy in Dehradun, Uttarakhand. Enquire about admissions.",
  keywords:
    "beauty academy in Dehradun, makeup academy in Dehradun, Makeup Classes in Dehradun, beauty courses in Dehradun, cosmetology courses in Dehradun, hair course in Dehradun, nail art course in Dehradun, skincare course in Dehradun, beauty school in Dehradun, beauty institute in Uttarakhand, professional makeup courses, makeup courses in Dehradun, cosmetology courses in Dehradun, beauty therapy courses, professional beauty training, practical makeup classes, makeup training in Dehradun, best beauty academy in Dehradun, cosmetology training, professional beauty education, beauty academy, student makeup work, professional makeup training",
  icons: {
    icon: "/assets/images/logos/the-big-tree-mark.png",
    apple: "/assets/images/logos/the-big-tree-mark.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
