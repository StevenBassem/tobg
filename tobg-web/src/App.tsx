import MusicShuffler from "./MusicShuffler";

export default function App() {
  return (
    <>
      <MusicShuffler />
      <div className="w-full text-center mt-30">
        <p className="text-9xl tajawal-extrabold text-yellow-300 text-shadow-xl">
          لعبة توبجي
        </p>
        <p className="text-6xl tajawal-extrabold text-yellow-300 mt-5 text-shadow-lg">
          تفوق وأنت بتتسلى!!
        </p>
      </div>
      <div className="flex tajawal-medium max-w-auto w-auto max-h-auto h-auto">
        <div className="ml-auto flex mr-auto gap-15 mt-90">
          <p
            className={`
            bg-red-500
            text-4xl
            text-white
            p-3 
            w-100 
            text-center 
            rounded-xl 
            shadow-xl 
            cursor-pointer 
            hover:bg-red-600 
            hover:shadow-2xl`}
          >
            سجل الدخول
          </p>
          <p
            className={`
            bg-blue-500
            text-4xl
            text-white
            p-3 
            w-100 
            text-center 
            rounded-xl 
            shadow-xl 
            cursor-pointer 
            hover:bg-blue-600 
            hover:shadow-2xl`}
          >
            ابدأ دلوقتي
          </p>
        </div>
      </div>
    </>
  );
}
