import { useEffect, useRef } from "react"

type Props = {
    isPlaying: boolean
    src: string
}

export const VideoPlayer = ({isPlaying, src}: Props) => {
    const videoTag = useRef<HTMLVideoElement>(null)

    useEffect(() => {
        isPlaying ? videoTag.current?.play() : videoTag.current?.pause()
    })

    return (
            <video ref={videoTag} src={src} loop playsInline/>
    )
}
