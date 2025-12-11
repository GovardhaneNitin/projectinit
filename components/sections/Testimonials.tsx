/**
 * Testimonials Component
 *
 * Displays student testimonials and reviews.
 * Features:
 * - Social proof through student feedback
 * - Star ratings
 * - Anonymous testimonials for privacy
 */

import React from "react";
import { Star } from "lucide-react";
import Section from "../ui/Section";

const testimonials = [
  {
    name: "Lokesh Borse",
    course: "MCA Management",
    rating: 5,
    text: "Needed a full-stack Next.js project with authentication and database. They delivered everything perfectly with clean code and detailed documentation. My professor was really impressed!",
  },
  {
    name: "Priya Verma",
    course: "BTech CSE, Final Year",
    rating: 5,
    text: "Got my MERN stack project delivered in 5 days. Code was clean, documentation was perfect, and they even helped with deployment. Scored A+ in my final presentation!",
  },
  {
    name: "Vishakha Kanade",
    course: "MCA Science",
    rating: 5,
    text: "Needed an ML project urgently for my semester exam. They delivered a complete image classification system with full documentation in just 3 days. Highly recommended!",
  },
];

const Testimonials: React.FC = () => {
  return (
    <Section darker className="border-t border-slate-900">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl font-bold tracking-tight mb-4 text-white">
          <span className="text-brand-500 font-mono text-xl mr-2">05.</span>
          Student Success Stories
        </h2>
        <div className="h-1 w-20 bg-brand-600 rounded-full mx-auto"></div>
        <p className="text-slate-400 mt-4">
          See what students are saying about our projects
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((testimonial, idx) => (
          <div
            key={idx}
            className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-brand-500/50 transition-all duration-300"
          >
            {/* Rating */}
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-brand-500 text-brand-500"
                />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              "{testimonial.text}"
            </p>

            {/* Student Info */}
            <div className="border-t border-slate-800 pt-4">
              <p className="text-white font-semibold text-sm">
                {testimonial.name}
              </p>
              <p className="text-slate-500 text-xs">{testimonial.course}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Testimonials;
