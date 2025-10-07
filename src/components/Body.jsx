import { useState } from "react"
import { IoStar } from "react-icons/io5";
import imageerr from "../assets/wallpaper.jpg"
function Body(){
const [tougglemenu,setTougglemenu] = useState("Close")
function Touggle(){
         if(tougglemenu==="Close"){
            setTougglemenu("Open")
         }
         else{
            setTougglemenu("Close")
         }
    }
    return(
        <div className=" p-20 w-full h-135 flex justify-center" >
            <ul className={`font-display rounded-xl ${tougglemenu==="Open"?"pr-50":""} p-10 pt-5
                 hover:shadow-cyan-500/50 hover:shadow-lg bg-gray-300
                 hover:-translate-y-1 transition-translate duration-300
                  grid ${tougglemenu==="Close"?"grid-rows-3":"grid-cols-4 "}${tougglemenu==="Open"?"grid-rows-5 gap-0":""}`}>
                 
                 
                 <li className="[grid-area:1/1/2/2]">
                     <img src={imageerr} alt="" className="w-50 rounded-xl"/>
                 </li>


                 <li className={`[grid-area:2/1/3/2] ${tougglemenu==="Open"?"mt-30":"mt-15"}`}>
                     <h1 className="">Name_Items</h1>
                    <p>Price:???</p>
                    <h1><IoStar />(5)</h1>
                 </li>
                
                
                <li className={`[grid-area:3/1/4/2]  ${tougglemenu==="Open"?"mt-30":"mt-10"} content-center justify-center`}>
                
                    <button className="cursor-pointer 
                 shadow-lg shadow-cyan-500/50 
                 rounded-md ml-12 p-2 bg-cyan-500  
                 hover:bg-cyan-700" onClick={Touggle}>Continue</button>  
                 
                </li>
                
                
                <li className={`${tougglemenu==="Close"?"hidden":""} [grid-area:1/2/2/3]`}>
               {(tougglemenu==="Open")?
                 <img src={imageerr} className="transition-all duration-300 w-50 ml-10 rounded-xl" />:<img src="" className=" hidden transition-all duration-300 w-1 ml-10" />
                }
                
                 </li>
                
                
                 <li className={`${tougglemenu==="Close"?"hidden":""} [grid-area:1/3/2/4]`}>
                     {(tougglemenu==="Open")?
                 <img src={imageerr} className="transition-all duration-300 w-50 ml-10 rounded-xl" />:<img src="" className="hidden transition-all duration-300 w-1 ml-10" />
                }
                    </li>
                
                
                    <li className={`${tougglemenu==="Close"?"hidden":""} [grid-area:1/4/2/5]`}>
                         {(tougglemenu==="Open")?
                 <img src={imageerr} className="transition-all duration-300 w-50 ml-10 rounded-xl" />:<img src="" className="hidden transition-all duration-300 w-1 ml-10" />
                }
                
                
                    </li>
                  
                  
                    <li className={`${tougglemenu==="Close"?"hidden":""} [grid-area:2/2/4/5]`}>
                      {(tougglemenu==="Open")?
                    <h1 className="ml-10 mt-30 font-bold">Describe Items </h1>:<h1 className="hidden"></h1>
                    }
                     {(tougglemenu==="Open")?
                    <p className="ml-10 ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi officia odit debitis, corrupti asperiores neque beatae atque! Consequatur earum commodi maxime quas quasi possimus adipisci? Exercitationem quidem sequi aut ut?</p>:<p className="hidden"></p>
                     }
                    </li>
            
            </ul>
            
        </div>
    )
}
export default Body