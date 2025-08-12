import Link from "next/link";
const ComingSoon = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-blue-600">Coming Soon!</h1>
        <p className="text-xl text-gray-700 mt-4">
          We're working hard to bring you something amazing. Stay tuned!
        </p>
        <div className="mt-6">
          <Link href="/">
            <a className="text-blue-500 hover:underline">Go Back to Home</a>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
