export default function Home() {
  return (
 <div className="flex flex-col gap-6 max-w-sm mx-auto mt-8" >
<div className="flex flex-col gap-1 text-center">
 <p className="">道中で寄れるお店</p>
<p className=" text-sm">現在地 → 目的地</p>
</div>
  <div className="border p-4 flex flex-col gap-4 rounded-3xl bg-white text-gray-900 ">
    <div className="bg-gray-300 h-40 text-gray-900 flex items-center justify-center relative rounded-2xl">
    <div className="absolute top-2 left-2 bg-pink-300 text-gray-900 rounded-full px-3 py-1 text-sm">寄り道 5分</div>
  <div className="absolute top-2 right-2 bg-amber-200 text-gray-900 rounded-full px-3 py-1 text-sm">L.O.まで 45分</div>
  店の写真
    </div>
    <h1 className="text-2xl">うどん屋さん</h1>
    <p>うどん・そば</p>
  <div className="flex gap-2">
  <div className="bg-gray-200 text-gray-900 rounded-full px-3 py-1">駐車場あり</div>
  <div className="bg-gray-200 text-gray-900 rounded-full px-3 py-1">予算 〜1,500円</div>
</div>
<p className="text-sm">到着 19:05ごろ / 営業中</p>
 <p className="text-sm">保留 2件</p>
  </div>
  <div className="flex  gap-4 justify-center ">
  <button className="bg-gray-600 rounded-full w-16 h-16 flex flex-col items-center justify-center text-white">
  <span>←</span>
  <span>なし</span>
  </button>
  <button className="bg-orange-400 rounded-full w-16 h-16 flex flex-col items-center justify-center">
  <span>↑</span>
  <span>保留</span>
  </button>
  <button className="bg-green-500 rounded-full w-16 h-16 flex flex-col items-center justify-center">
  <span>→</span>
  <span>決定</span>
  </button>
  </div>
  </div>
  );
}