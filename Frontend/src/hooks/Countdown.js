import { useEffect, useState } from "react";

export default function useCountdown(intial = 0) {
    const [seconds, setSeconds] = useState(intial);

    useEffect(() =>{
    if (seconds <= 0) return;
        const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
        return () => clearTimeout(timer);
    }, [seconds]);
      return [seconds, setSeconds];
}