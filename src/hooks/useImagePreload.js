import { useState , useEffect } from "react";
import imagesLoaded from "imagesloaded";
const useImagePreload = (selector = '.grid__img') => {
    const [isLoaded, setIsLoaded] = useState(null);

    useEffect(() => {
        const imgs = document.querySelectorAll(selector);

        return new Promise((resolve) => {
            imagesLoaded(imgs, {background: true}, resolve)
        }).then(() => {
            setIsLoaded(true)
        }).catch(() => {
            setIsLoaded(false)
        }).finally(() => {
            setIsLoaded(true)
        })

    }, [selector])


    return isLoaded
}

export default useImagePreload