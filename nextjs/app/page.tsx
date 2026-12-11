import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Included from '@/components/sections/Included';
import Fleet from '@/components/sections/Fleet';
import Instructors from '@/components/sections/Instructors';
import Areas from '@/components/sections/Areas';
import Nervous from '@/components/sections/Nervous';
import Method from '@/components/sections/Method';
import Passed from '@/components/sections/Passed';
import Prices from '@/components/sections/Prices';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main" className="page-main">
        <Opening />
        <Included />
        <Fleet />
        <Instructors />
        <Areas />
        <Nervous />
        <Method />
        <Passed />
        <Prices />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
