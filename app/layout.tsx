import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sleep Quality Environment Optimizer",
  description: "Optimize your bedroom environment for better sleep. Track temperature, humidity, light, and noise. Get personalized recommendations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b9de48f7-02b7-4b03-ac38-01b3a5cb7df0"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
