import { useEffect, useState } from "react";

const SECONDS_IN_MS = 1000
export default function Clock( { props } ){
    const date = new globalThis.Date();


    const [hours, setHours] = useState(date.getHours());
    const [minutes, setMinutes] = useState(date.getMinutes());
    const [seconds, setSeconds] = useState(date.getSeconds());

    // TODO: Military or general time compatibility
    useEffect(() => {
        const timeChange = () => {
            const time = new Date();

            setHours(time.getHours());
            setMinutes(time.getMinutes());
            setSeconds(time.getSeconds());
        }


        setTimeout(timeChange, SECONDS_IN_MS);
    }, [seconds]);

    return(
        <>
            <div className="clock">
                <div className="clock--time">
                    <h1>{hours}:{ (minutes < 10)? `0${minutes}`: minutes}:{(seconds < 10)? `0${seconds}` : seconds}</h1>
                </div>

                <div className="clock--ampm">
                    <p>PM</p>
                </div>
            </div>
        </>
    )
}