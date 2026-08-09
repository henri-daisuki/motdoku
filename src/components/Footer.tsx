export default function Footer() {
  return (
    <footer className="w-full py-6 mt-8 border-t border-slate-200/80 text-center text-xs text-slate-500">
      <p className="flex items-center justify-center gap-1">
        Fait avec <span className="text-red-500">❤️</span> par{" "}
        <a
          href="https://ko-fi.com/henricool"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-slate-700 hover:text-indigo-600 underline decoration-slate-300 hover:decoration-indigo-500 transition-colors"
        >
          henri.cool
        </a>
      </p>
    </footer>
  );
}