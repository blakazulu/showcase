import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import s from "./not-found.module.css";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className={`wrap ${s.main}`}>
        <p className={s.kicker}>404 / Not found</p>
        <h1 className={s.title}>This page doesn&apos;t exist.</h1>
        <p className={s.sub}>
          The project or route you requested may have moved. Browse the full archive of
          shipped work on the home page.
        </p>
        <Link href="/" className={s.btn}>
          Back to portfolio
        </Link>
      </main>
      <Footer />
    </>
  );
}
