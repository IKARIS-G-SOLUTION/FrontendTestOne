import Link from "next/link";

export default function MenuBar() {
  return (
    <div className=" flex justify-center w-full overflow-hidden bg-[rgb(94,234,212)] text-white " role="region" aria-label="menu bar">
      <div className="flex flex-row gap-10 justify-center text-gray-600 font-bold">

        <Link href={"/categoria/category-number-1"} className="p-2 hover:text-gray-950 hover:bg-[rgba(13,148,137,0.23)] border-0 rounded-md">
          Categoria 1
        </Link>
        <Link href={"/categoria/category-number-2"} className="p-2 hover:text-gray-950 hover:bg-[rgba(13,148,137,0.23)] border-0 rounded-md"> 
          Categoria 2
        </Link>
        <Link href={"/categoria/category-number-3"} className="p-2 hover:text-gray-950 hover:bg-[rgba(13,148,137,0.23)] border-0 rounded-md">
          Categoria 3
        </Link>
        <Link href={"/categoria/category-number-4"} className="p-2 hover:text-gray-950 hover:bg-[rgba(13,148,137,0.23)] border-0 rounded-md" >
          Categoria 4
        </Link>
        <Link href={"/categoria/category-number-5"} className="p-2 hover:text-gray-950 hover:bg-[rgba(13,148,137,0.23)] border-0 rounded-md">
          Categoria 5
        </Link>
      </div>
    </div>
  );
}
