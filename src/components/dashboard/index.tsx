import { componentList } from "@/utils/constant";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="space-y-3 w-full h-full m-2 shadow-xl p-4 bg-white rounded-b-md">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {componentList.map((item) => (
          <Link key={item.id} href={item.route}>
            <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl border hover:border-blue-500 transition duration-300 cursor-pointer">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                {item.title}
              </h2>
              {/* <p className="text-sm text-gray-500">ID: {item.id}</p> */}
              {item.createdDate === "Coming Soon" ? (
                <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">
                  Coming Soon
                </span>
              ) : (
                <Link
                  href={item.route}
                  className=" inline-block text-blue-600 text-sm font-medium hover:underline"
                >
                  View Details →
                </Link>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
