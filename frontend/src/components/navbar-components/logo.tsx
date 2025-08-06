export default function Logo() {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg flex-shrink-0">
        <span className="text-white font-bold text-lg sm:text-xl">C</span>
      </div>
      <span
        className="font-bold text-lg sm:text-xl lg:text-2xl text-gray-900 tracking-tight hidden sm:block"
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        ClarityHealth
      </span>
    </div>
  );
}
