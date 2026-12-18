import { useState } from "react";

export default function Clock(){
    const date = new globalThis.Date();
    const [hours, setHours] = useState(date.getHours());
    const [minutes, setMinuetes] = useState(date.getMinutes());


    if(hours > 12){
        setHours(hours - 12);
    }

    return(
        <>
            <div className="clock">
                <div className="clock--time">
                    <h1>{hours}:{minutes}</h1>
                </div>

                <div className="clock--ampm">
                    <p>PM</p>
                </div>
            </div>
        </>
    )
}