import Navbar from "../ui/navbar";

export default function layout({ children }: { children: React.ReactNode }) {

 return (
  <div>
   <header className="fixed w-full top-0 z-10 ">
    <Navbar />
   </header>
   <div>{children}</div>
  </div>
 );
}