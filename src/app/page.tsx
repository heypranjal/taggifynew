'use client';

import { useScroll, useTransform, motion, MotionValue } from 'motion/react';
import React, { useRef } from 'react';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import Link from 'next/link';

interface SectionProps {
  scrollYProgress: MotionValue<number>;
}

const Section1: React.FC<SectionProps> = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -5]);
  return (
    <motion.section
      style={{ scale, rotate }}
      className='sticky font-semibold top-0 h-screen bg-gradient-to-t to-[#dadada] from-[#ebebeb] flex flex-col items-center justify-center text-black'
    >
      <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>

      <h1 className='2xl:text-7xl text-5xl md:text-6xl px-8 font-semibold text-center tracking-tight leading-[120%]'>
        Content Marketing <br />
        <span className='text-gray-500'>That Converts 👇</span>
      </h1>
      <p className='mt-6 text-gray-600 text-lg md:text-xl text-center max-w-2xl px-8'>
        Strategic content that grows your brand, engages your audience, and drives measurable results.
      </p>
      <Link href="/services" className='mt-8 bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors'>
        Explore Services
      </Link>
    </motion.section>
  );
};

const Section2: React.FC<SectionProps> = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, 0]);

  return (
    <motion.section
      style={{ scale, rotate }}
      className='relative h-screen bg-gradient-to-t to-[#1a1919] from-[#06060e] text-white '
    >
      <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>
      <article className='container mx-auto relative z-10 px-4 pt-20'>
        <h2 className='text-4xl md:text-6xl leading-[100%] py-10 font-semibold tracking-tight'>
          Trusted by Industry <br /> Leading Brands
        </h2>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
          <img
            src='https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop'
            alt='Content Strategy'
            className='object-cover w-full rounded-md h-48 grayscale hover:grayscale-0 transition-all duration-300'
          />
          <img
            src='https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&auto=format&fit=crop'
            alt='Team Collaboration'
            className='object-cover w-full rounded-md h-48 grayscale hover:grayscale-0 transition-all duration-300'
          />
          <img
            src='https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&auto=format&fit=crop'
            alt='Analytics'
            className='object-cover w-full rounded-md h-48 grayscale hover:grayscale-0 transition-all duration-300'
          />
          <img
            src='https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop'
            alt='Creative Team'
            className='object-cover w-full rounded-md h-48 grayscale hover:grayscale-0 transition-all duration-300'
          />
        </div>
        <div className='flex flex-wrap gap-4 mt-10'>
          <Link href="/about" className='bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors'>
            About Us
          </Link>
          <Link href="/contact" className='border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition-colors'>
            Get Started
          </Link>
        </div>
      </article>
    </motion.section>
  );
};

const AboutSection: React.FC<SectionProps> = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, 0]);

  return (
    <motion.section
      style={{ scale, rotate }}
      className='relative h-screen bg-gradient-to-t to-[#dadada] from-[#ebebeb] flex flex-col items-center justify-center text-black'
    >
      <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>

      <div className='container mx-auto relative z-10 px-4'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          <div>
            <span className='text-gray-500 uppercase tracking-widest text-sm'>About Us</span>
            <h2 className='text-4xl md:text-6xl leading-[100%] py-4 font-semibold tracking-tight'>
              Meet the Team <br />
              <span className='text-gray-500'>Behind Taggify</span>
            </h2>
            <p className='text-gray-600 text-lg max-w-xl mt-4'>
              Founded in 2012, we&apos;ve grown from a small content agency to a full-service
              content marketing powerhouse. We believe in the power of strategic storytelling.
            </p>
            <Link href="/about" className='mt-8 inline-block bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors'>
              Learn More
            </Link>
          </div>
          <div className='relative'>
            <img
              src='https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop'
              alt='Team collaboration'
              className='rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 w-full'
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const ServicesSection: React.FC<SectionProps> = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 0]);

  return (
    <motion.section
      style={{ scale, rotate }}
      className='relative h-screen bg-gradient-to-t to-[#1a1919] from-[#06060e] flex flex-col items-center justify-center text-white'
    >
      <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>

      <div className='container mx-auto relative z-10 px-4'>
        <div className='text-center mb-12'>
          <span className='text-gray-500 uppercase tracking-widest text-sm'>Our Services</span>
          <h2 className='text-4xl md:text-6xl leading-[100%] py-4 font-semibold tracking-tight'>
            Content Marketing <br />
            <span className='bg-gradient-to-r from-gray-200 to-gray-500 bg-clip-text text-transparent'>Solutions</span>
          </h2>
          <p className='text-gray-400 text-lg max-w-xl mx-auto mt-4'>
            From strategy to execution, we deliver content that drives results.
          </p>
        </div>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto'>
          <div className='text-center p-6'>
            <span className='text-4xl mb-4 block'>📝</span>
            <h3 className='font-semibold'>Content Strategy</h3>
          </div>
          <div className='text-center p-6'>
            <span className='text-4xl mb-4 block'>🎯</span>
            <h3 className='font-semibold'>SEO Optimization</h3>
          </div>
          <div className='text-center p-6'>
            <span className='text-4xl mb-4 block'>📱</span>
            <h3 className='font-semibold'>Social Media</h3>
          </div>
          <div className='text-center p-6'>
            <span className='text-4xl mb-4 block'>📊</span>
            <h3 className='font-semibold'>Analytics</h3>
          </div>
        </div>
        <div className='text-center mt-8'>
          <Link href="/services" className='inline-block bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition-colors'>
            View All Services
          </Link>
        </div>
      </div>
    </motion.section>
  );
};

const BlogSection: React.FC<SectionProps> = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, 0]);

  return (
    <motion.section
      style={{ scale, rotate }}
      className='relative h-screen bg-gradient-to-t to-[#dadada] from-[#ebebeb] flex flex-col items-center justify-center text-black'
    >
      <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>

      <div className='container mx-auto relative z-10 px-4'>
        <div className='text-center mb-12'>
          <span className='text-gray-500 uppercase tracking-widest text-sm'>Blog</span>
          <h2 className='text-4xl md:text-6xl leading-[100%] py-4 font-semibold tracking-tight'>
            Latest Insights <br />
            <span className='text-gray-500'>& Resources</span>
          </h2>
          <p className='text-gray-600 text-lg max-w-xl mx-auto mt-4'>
            Expert tips, industry trends, and actionable strategies for marketers.
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto'>
          <img
            src='https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&auto=format&fit=crop'
            alt='Blog post'
            className='rounded-xl grayscale hover:grayscale-0 transition-all duration-300 w-full h-48 object-cover'
          />
          <img
            src='https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&auto=format&fit=crop'
            alt='Blog post'
            className='rounded-xl grayscale hover:grayscale-0 transition-all duration-300 w-full h-48 object-cover'
          />
          <img
            src='https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&auto=format&fit=crop'
            alt='Blog post'
            className='rounded-xl grayscale hover:grayscale-0 transition-all duration-300 w-full h-48 object-cover'
          />
        </div>
        <div className='text-center mt-8'>
          <Link href="/blog" className='inline-block bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors'>
            Read Our Blog
          </Link>
        </div>
      </div>
    </motion.section>
  );
};

const ContactSection: React.FC<SectionProps> = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 0]);

  return (
    <motion.section
      style={{ scale, rotate }}
      className='relative h-screen bg-gradient-to-t to-[#1a1919] from-[#06060e] flex flex-col items-center justify-center text-white'
    >
      <div className='absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]'></div>

      <div className='container mx-auto relative z-10 px-4 text-center'>
        <span className='text-gray-500 uppercase tracking-widest text-sm'>Contact</span>
        <h2 className='text-4xl md:text-6xl leading-[100%] py-4 font-semibold tracking-tight'>
          Let&apos;s Start Your <br />
          <span className='bg-gradient-to-r from-gray-200 to-gray-500 bg-clip-text text-transparent'>Journey</span>
        </h2>
        <p className='text-gray-400 text-lg max-w-xl mx-auto mt-4'>
          Ready to transform your content marketing? Get in touch with our team today.
        </p>
        <div className='flex flex-wrap gap-4 justify-center mt-8'>
          <Link href="/contact" className='inline-block bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition-colors'>
            Contact Us
          </Link>
          <Link href="mailto:hello@taggify.com" className='inline-block border border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition-colors'>
            hello@taggify.com
          </Link>
        </div>
      </div>
    </motion.section>
  );
};

export default function Home() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  // Segmented scroll progress for each of the 6 sections
  const section1Progress = useTransform(scrollYProgress, [0, 0.167], [0, 1]);
  const section2Progress = useTransform(scrollYProgress, [0.167, 0.333], [0, 1]);
  const aboutProgress = useTransform(scrollYProgress, [0.333, 0.5], [0, 1]);
  const servicesProgress = useTransform(scrollYProgress, [0.5, 0.667], [0, 1]);
  const blogProgress = useTransform(scrollYProgress, [0.667, 0.833], [0, 1]);
  const contactProgress = useTransform(scrollYProgress, [0.833, 1], [0, 1]);

  return (
    <>
      <Navbar />
      <main ref={container} className='relative h-[600vh] bg-black'>
        <Section1 scrollYProgress={section1Progress} />
        <Section2 scrollYProgress={section2Progress} />
        <AboutSection scrollYProgress={aboutProgress} />
        <ServicesSection scrollYProgress={servicesProgress} />
        <BlogSection scrollYProgress={blogProgress} />
        <ContactSection scrollYProgress={contactProgress} />
        <section className='group bg-[#06060e]'>
          <h1 className='text-[12vw] md:text-[16vw] translate-y-20 leading-[100%] uppercase font-semibold text-center bg-gradient-to-r from-gray-400 to-gray-800 bg-clip-text text-transparent transition-all ease-linear'>
            TAGGIFY
          </h1>
          <div className='bg-black text-white h-40 relative z-10 grid place-content-center text-2xl rounded-tr-full rounded-tl-full'></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
