import {
  BookOpen,
  TrendingUp,
  ShieldCheck,
  BarChart3,
  PieChart,
  Activity,
  Wallet,
  Brain,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Courses() {
  const courses = [
    {
      title: "Stock Market Basics",
      description:
        "Learn stock market fundamentals in simple Tamil with practical examples.",
      price: "₹2,999",
      features: [
        "Beginner Friendly",
        "Tamil Explanation",
        "Live Market Examples",
        "Lifetime Access",
      ],
      icon: BookOpen,
      slug: "stock-market-basics",
    },
    {
      title: "Technical Analysis Mastery",
      description:
        "Master chart patterns, indicators & trading strategies.",
      price: "₹4,999",
      features: [
        "Live Chart Analysis",
        "Risk Management",
        "Strategy Building",
        "Community Access",
      ],
      icon: BarChart3,
      slug: "technical-analysis",
    },
    {
      title: "Portfolio Building Blueprint",
      description:
        "Build a powerful long-term investment portfolio.",
      price: "₹3,999",
      features: [
        "Asset Allocation",
        "Diversification Strategy",
        "Passive Income Setup",
        "Real Case Studies",
      ],
      icon: PieChart,
      slug: "portfolio-building",
    },
    {
      title: "Intraday & Swing Trading",
      description:
        "Learn short-term trading strategies with proper risk control.",
      price: "₹3,499",
      features: [
        "Entry & Exit Strategy",
        "Capital Protection",
        "Live Practice Setup",
        "Community Support",
      ],
      icon: Activity,
      slug: "trading-strategies",
    },
    {
      title: "Passive Income Strategies",
      description:
        "Generate consistent income through smart investing methods.",
      price: "₹3,299",
      features: [
        "Dividend Strategy",
        "Long-Term Planning",
        "Compound Growth",
        "Financial Freedom Roadmap",
      ],
      icon: Wallet,
      slug: "passive-income",
    },
    {
      title: "Money Mindset & Financial Discipline",
      description:
        "Develop the right financial mindset for long-term success.",
      price: "₹1,999",
      features: [
        "Wealth Psychology",
        "Investment Discipline",
        "Goal Planning",
        "Financial Confidence",
      ],
      icon: Brain,
      slug: "money-mindset",
    },
  ];

  return (
    <div className="bg-white text-gray-800">

      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-b from-indigo-50 to-white">
        <h1 className="text-4xl md:text-5xl font-bold">
          Our Courses
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-gray-600 text-lg">
          Structured Tamil-based stock market education designed to turn
          beginners into confident investors.
        </p>
      </section>

      {/* Courses Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => {
            const Icon = course.icon;

            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl transition duration-300 p-8 flex flex-col justify-between"
              >
                <div>
                  <Icon className="size-8 text-indigo-600 mb-4" />

                  <h2 className="text-2xl font-semibold mb-4">
                    {course.title}
                  </h2>

                  <p className="text-gray-600 mb-6">
                    {course.description}
                  </p>

                  <ul className="space-y-2 text-sm text-gray-700">
                    {course.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <ShieldCheck className="size-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <p className="text-2xl font-bold mb-4">
                    {course.price}
                  </p>

                  <Link
                    to={`/courses/${course.slug}`}
                    className="block w-full text-center bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
                  >
                    Enroll Now
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Our Courses */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">
            Why Choose Our Courses?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="p-6 bg-white rounded-xl shadow-sm">
              <BookOpen className="size-8 text-indigo-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg">
                Structured Learning
              </h3>
              <p className="mt-2 text-gray-600">
                Step-by-step Tamil explanation designed for beginners.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow-sm">
              <TrendingUp className="size-8 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg">
                Real Market Examples
              </h3>
              <p className="mt-2 text-gray-600">
                Practical investing approach using real stock analysis.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow-sm">
              <BarChart3 className="size-8 text-purple-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg">
                Wealth Focused
              </h3>
              <p className="mt-2 text-gray-600">
                Build disciplined investment habits for financial freedom.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-16">
        <h2 className="text-3xl font-bold mb-4">
          Start Your Investment Journey Today
        </h2>
        <p className="text-gray-600 mb-6">
          Limited seats available for our upcoming batch.
        </p>

        <Link
          to="/seminar-register"
          className="bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transition"
        >
          Join Now
        </Link>
      </section>

    </div>
  );
}