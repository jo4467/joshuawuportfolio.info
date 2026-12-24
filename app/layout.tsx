import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./styles/styles.css";
import "./styles/heading.css";
import "./styles/body.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

const description =
  "Joshua Wu is an aspiring engineer with a strong background in Mechanical and Electrical Engineering and CS";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.joshuawuportfolio.info"),
  title: "Joshua Wu Portfolio Site | Mechatronics, Machine Learning, Control Systems, and Robotics Engineer",
  description,
  authors: [{ name: "Joshua Wu" }],
  openGraph: {
    title: "Joshua Wu Portfolio Site",
    description,
    url: "/",
    type: "website",
    images: ["/assets/img/headshot.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Joshua Wu Portfolio Site",
    description,
    images: ["/assets/img/headshot.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body id="page-top">
        <Navbar />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
      <GoogleAnalytics gaId="G-9KD0P7YC8C" />
    </html>
  );
}