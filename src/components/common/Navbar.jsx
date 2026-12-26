import NavLinks from "./Navlinks"
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import Searchbar from "./Searchbar";
import Deals from "./Deals";
import { useState } from "react";
import { Link } from "react-router-dom";
function Navbar() {
    const [visible, setVisible] = useState(false)
    const [isDeals, setIsDeals] = useState(false)
    // const [name, setName] = useState("Wasi")
    // const[counting, setcounting]= useState(0) 
    // function increase(){
    //     console.log("Button Clicked")
    //    setcounting (counting+1)
    // }
    // // let name = "Wasi"
    // function changeName() {
    //     console.log("Button Clicked")
    //     setName("Farha")
    //     setVisible(!visible)
    //     console.log(name)
    // }
    return (
        <nav className="bg-sky-900 text-white">
            <div className="flex gap-5 justify-between p-4 items-center">
                <div>
                    <h1 className="text-3xl"> Velora.</h1>
                </div>
                <div className="flex gap-5 items-center">



                    {visible && <Searchbar />}
                    {visible ? <X onClick={() => {
                        setVisible(!visible)
                    }} className="hover:text-yellow-600 w-5 h-5 cursor-pointer transition-colors duration-300" /> : <Search size={20} className="hover:text-yellow-600 w-5 h-5 cursor-pointer transition-colors duration-300" onClick={() => {
                        setVisible(!visible)
                    }} />}
                    <Heart size={20} className="hover:text-yellow-600 w-5 h-5 cursor-pointer transition-colors duration-300" />
                    <ShoppingBag size={20} className="hover:text-yellow-600 w-5 h-5 cursor-pointer transition-colors duration-300" />
                    <Link to={"/login"}>
                        <User size={20} className="hover:text-yellow-600 w-5 h-5 cursor-pointer transition-colors duration-300" />
                    </Link>
                    <Menu className="hover:text-yellow-600 w-5 h-5 cursor-pointer transition-colors duration-300" />
                </div>
            </div>
            <div className="bg-gray-800 flex  justify-center gap-7 py-2  " >
                <p className= " hover:text-amber-200 cursor-pointer" onMouseEnter={() => {
                    setIsDeals(true)
                }} onMouseLeave={() => {
                    setIsDeals(false)
                }}>Deals</p>
                <p className="hover:text-amber-200 cursor-pointer">Gift Cards</p>
                <p className="hover:text-amber-200 cursor-pointer">Categories</p>

            </div>
            <Deals isOpen={isDeals} onClick={() => setIsDeals(false)} />
        </nav>
        
    )

}
export default Navbar;