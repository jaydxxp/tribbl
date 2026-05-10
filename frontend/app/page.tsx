import { Input } from "@/components/ui/input";


export default function Home() {
  return (
    <div className=" flex flex-col justify-center items-center  gap-10 min-h-screen  ">
  <div className="relative flex flex-col gap-10  rounded-2xl bg-white border-2 border-black/50  px-20 py-15 ">
    <div className="font-shadow text-8xl">
      Tribbl.io
    </div>
    <div>
          <Input placeholder="Enter name" className="font-mono border-black border-3 h-12"/>
    </div>
    <button className="px-5 py-2 bg-white/20 hover:bg-black/20 font-shadow cursor-pointer border-3 border-black rounded-2xl text-4xl">Play</button>
    <button className="px-2 py-1 bg-white/20 hover:bg-black/20 font-shadow cursor-pointer border-3 border-black rounded-2xl text-2xl">Create Private Room</button>
    </div>
    </div>


    
  );
}
