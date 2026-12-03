'use client'

import { useState } from 'react'

/** Click-to-load YouTube player: nothing is requested from YouTube until the visitor presses play. */
export function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  const [load, setLoad] = useState(false)
  return (
    <div className="aspect-video overflow-hidden rounded-xl border border-gray-700 bg-gray-900">
      {load ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`}
          title={title}
          className="h-full w-full"
          allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoad(true)}
          className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-gray-300 hover:text-white"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-2xl text-white" aria-hidden>
            ▶
          </span>
          <span className="font-semibold">Play: {title}</span>
          <span className="max-w-sm text-xs text-gray-500">Loads the video from YouTube, which may set its own cookies.</span>
        </button>
      )}
    </div>
  )
}
