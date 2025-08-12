import Link from "next/link";

export const Header = () => {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="24"
          height="24"
        >
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
        <Link href="/">
          <h1 className="text-xl font-bold text-gray-800">Machine Code</h1>
        </Link>
      </div>
    </header>
  );
};
