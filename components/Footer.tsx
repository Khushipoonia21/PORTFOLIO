export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-violet-100 bg-[#faf9fc]">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">
          &copy; {year} Khushi. All rights reserved.
        </p>
        <p className="text-sm text-slate-400">
          Built with Next.js &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
