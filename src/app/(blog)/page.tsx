import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";
import Head from "next/head";


export default function HomePage() {
  return (
    <main className="flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen">
    
     <Head>
      <title>My Blog Platform</title> 
      <meta name="description" content="Read amazing articles on My Blog Platform" />
      </Head>

   
      <section className="w-full flex justify-center items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl w-full">
          <Hero />
        </div>
      </section>

      
      <section className="w-full px-4 sm:px-6 lg:px-8 mt-12">
        <div className="max-w-7xl mx-auto">
          <Features />
        </div>
      </section>

      
      <section className="w-full px-4 sm:px-6 lg:px-8 mt-12">
        <div className="max-w-7xl mx-auto">
          <CTA />
        </div>
      </section>

      <footer className="w-full mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Footer />
        </div>
      </footer>
    </main>
  );
}
