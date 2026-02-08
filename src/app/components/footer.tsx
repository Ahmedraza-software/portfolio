"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const nextYear = currentYear + 1;
  const yearRange = currentYear === nextYear ? currentYear : `${currentYear} - ${nextYear}`;

  return (
    <footer className="flex max-sm:flex-col justify-center  items-center  dark:text-zinc-400 text-zinc-700 text-sm sm:mt-16 mb-8 mt-20 ">
      <h3>Design & Developed by Ahmad</h3> <hr />
      <p>&copy; {yearRange}. All rights reserved.</p>
    </footer>
  );
}
