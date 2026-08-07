import { useState } from "react";
import { lightTheme, darkTheme } from "./colors/theme";
import CTA from "./components/CTA/CTA.jsx";
import DashboardPreview from "./components/DashboardPreview/DashboardPreview";
import Footer from "./components/Footer/Footer.jsx";
import Hero from "./components/Hero/Hero";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import Navbar from "./components/Navbar/Navbar";
import ProductShowcase from "./components/ProductShowcase/ProductShowcase";
import Testimonials from "./components/Testimonials/Testimonials";

function App() {
  const [isDark, setIsDark] = useState(false);

  const colors = isDark ? darkTheme : lightTheme;

  return (
    <div
  style={{
    background: colors.background,
    color: colors.text,
    minHeight: "100vh",
    width: "100%",

    "--primary": colors.primary,
    "--secondary": colors.secondary,
    "--surface": colors.surface,
    "--border": colors.border,
    "--navbar": colors.navbar,
    "--card": colors.card,
  }}
>
      <Navbar colors={colors} isDark={isDark} setIsDark={setIsDark}/>

      <Hero colors={colors} isDark={isDark}/>

      <ProductShowcase colors={colors} />

      <DashboardPreview colors={colors} />

      <HowItWorks colors={colors} />

      <Testimonials colors={colors} />

      <CTA colors={colors} />

      <Footer colors={colors}/>
    </div>
  );
}

export default App;