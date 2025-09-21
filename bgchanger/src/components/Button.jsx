import { useState } from "react";

const Btn = ({data:{color,name,count},setColor}) => {
    const [c,setc]=useState(count);
    const handelColor=(data)=>{
        setc(c+1);
        setColor(data);
    }

    
    return(
        <button className={`${color?color:"bg-red-400"} p-2 rounded-md cursor-pointer`} onClick={()=>handelColor(color)} >{name||"None"}: {c }</button>
    )
}

export default Btn