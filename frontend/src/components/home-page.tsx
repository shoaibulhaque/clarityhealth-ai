import { Link } from "react-router-dom";
import { Button } from "./ui/button";

export default function HomePage() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="absolute inset-0 bg-grid-slate-100/[0.03] bg-[size:75px_75px]" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 sm:mb-8">
            <div className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
              <span className="mr-1.5 sm:mr-2">🚀</span>
              <span className="text-xs sm:text-sm">
                Revolutionizing Healthcare with AI
              </span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-gray-900">
            <span className="block">Intelligent Healthcare</span>
            <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Solutions
            </span>
          </h1>

          <p className="mt-6 sm:mt-8 text-lg sm:text-xl lg:text-2xl leading-7 sm:leading-8 text-gray-600 max-w-3xl mx-auto font-light px-4 sm:px-0">
            Empower your healthcare practice with cutting-edge artificial
            intelligence. Get precise diagnostics, personalized treatment plans,
            and actionable insights that improve patient outcomes.
          </p>

          <div className="mt-8 sm:mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6 px-4 sm:px-0">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Link to="/dashboard">
                Start Analyzing Documents
                <svg
                  className="ml-2 h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg font-semibold border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 transition-all duration-300"
            >
              Watch Demo
              <svg
                className="ml-2 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1m-6-8h1m4 0h1M12 21l-3-9h6l-3 9z"
                />
              </svg>
            </Button>
          </div>

          <div className="mt-12 sm:mt-16 grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4 px-4 sm:px-0">
            <div className="flex flex-col items-center">
              <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                99.7%
              </div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium text-center">
                Accuracy Rate
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                10k+
              </div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium text-center">
                Healthcare Providers
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                24/7
              </div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium text-center">
                AI Support
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                50M+
              </div>
              <div className="text-xs sm:text-sm text-gray-600 font-medium text-center">
                Patients Served
              </div>
            </div>
          </div>

          <div className="mt-12 sm:mt-16 px-4 sm:px-0">
            <p className="text-xs sm:text-sm font-medium text-gray-500 mb-3 sm:mb-4">
              Trusted by leading healthcare institutions
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8 opacity-60">
              <div className="text-sm sm:text-base lg:text-lg font-semibold text-gray-400">
                Mayo Clinic
              </div>
              <div className="text-sm sm:text-base lg:text-lg font-semibold text-gray-400">
                Johns Hopkins
              </div>
              <div className="text-sm sm:text-base lg:text-lg font-semibold text-gray-400">
                Cleveland Clinic
              </div>
              <div className="text-sm sm:text-base lg:text-lg font-semibold text-gray-400">
                Stanford Health
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
