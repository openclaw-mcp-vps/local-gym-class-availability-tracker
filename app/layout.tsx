import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GymAlert – Track & Get Notified When Fitness Classes Open Up",
  description:
    "Monitor local gym class schedules and receive instant email or SMS alerts when spots become available in your favourite waitlisted classes."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="9cb528a8-bca7-44ca-9e20-aba7255aef69"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
