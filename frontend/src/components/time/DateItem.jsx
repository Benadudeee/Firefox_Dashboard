import { useState, useEffect } from "react";

export default function Date(){
    const date = new globalThis.Date();
    const startYear = 1900;


    return (
        <>
            <p>{date.getMonth() +1}/{date.getDate()}/{startYear + date.getYear()}</p>
        </>
    )
}