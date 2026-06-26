import { useState } from "react";
import { logo_url } from "../Utils/constant";
import { Link } from "react-router-dom";
import useOnlineStatus from "../Utils/useOnlineStatus";
const Header = () => {
  //let loginbtn = "login";
  const [loginbtnreact, setloginbtnreact] = useState("login");
  const onlinestatus = useOnlineStatus();
  return (
      <div>
    <header className="bg-[#fbf2f2] border-2 border-[#b90000]">
      <nav aria-label="Global" className="mx-auto flex max-w-8xl items-center justify-between p-2 pt-1 pb-2">
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5">
            <img src={logo_url} alt="logo" className="h-20 w-auto" />
          </a>
        </div>
        
        <section className="hidden lg:flex lg:gap-x-12">
          <Link className="text-sm/6 font-semibold text-gray-900">Status: {onlinestatus ? "🟢 Online" : "🔴 Offline"}</Link>
          <Link className="text-sm/6 font-semibold text-gray-900" to={"/"}>Home</Link>
          <Link className="text-sm/6 font-semibold text-gray-900" to={"/about"}>About</Link>
          <Link className="text-sm/6 font-semibold text-gray-900">Product</Link>
          <Link className="text-sm/6 font-semibold text-gray-900">Blog</Link>
          <Link className="text-sm/6 font-semibold text-gray-900" to={"/contact"}>Contact</Link>
          <Link className="text-sm/6 font-semibold text-gray-900" to={"/glocery"}>Glocery</Link>
        </section>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <a className="loginbtn text-sm/6 font-semibold text-gray-900" href="#" onClick={()=>{
            if(loginbtnreact === "login"? setloginbtnreact("logout"): setloginbtnreact("login"));
            //setloginbtnreact("logout")
          }}>{loginbtnreact} <span aria-hidden="true">&rarr;</span></a>
        </div>
      </nav>
    </header>
    </div>
  );
};

export default Header;