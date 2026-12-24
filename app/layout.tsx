import type { Metadata } from "next";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./styles/styles.css";
import "./styles/body.css";
import "./styles/heading.css";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "Joshua Wu",
  description: "Joshua Wu's personal website",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body id="page-top">
        <Navbar />
        {children}
      </body>
    </html>
  );
}