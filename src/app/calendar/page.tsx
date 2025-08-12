import CalenderUI from "./CalenderUI";

export default function Page() {
  const weekdays = ["S", "M", "T", "W", "TH", "F", "S"];
  const date = new Date();
  console.log(date, "datata");
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="shadow-md rounded-2xl bg-white p-10">
        <div className="grid grid-cols-7 gap-2 mb-4">
          {weekdays.map((day, idx) => (
            <div
              key={idx}
              className="text-center font-semibold p-3 shadow bg-grey"
            >
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2 bg-white p-3">
          {Array.from({ length: 35 }).map((_, index) => (
            <CalenderUI key={index} item={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
