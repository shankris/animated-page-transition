import "./globals.css";

import Navigation from "@/components/Navigation/Navigation";
import PageTransition from "@/components/PageTransition/PageTransition";
import { TransitionProvider } from "@/components/PageTransition/TransitionContext";

export const metadata = {
  title: "Animated Page Transition",
  description: "Animated page transition recreated with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body>
        <TransitionProvider>
          <Navigation />

          <PageTransition>{children}</PageTransition>
        </TransitionProvider>
      </body>
    </html>
  );
}
