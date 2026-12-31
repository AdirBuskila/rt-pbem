import { useState } from 'react'
import { CAMERAS, labelFor } from '../config/events'
import { percent } from '../config/format'

// Shows the snapshot with the detection boxes on top. Boxes are fractions (0 to 1) of the frame.
export default function CameraFrame({ event }) {
  const [brokenUrl, setBrokenUrl] = useState(null)
  const url = event.image_url
  const camera = labelFor(CAMERAS, event.camera)
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-sm bg-[#1d3329]">
        {url && url !== brokenUrl ? (
          <img
            src={url}
            alt={`Snapshot from camera: ${camera}`}
            onError={() => setBrokenUrl(url)}
            className="size-full object-fill"
          />
        ) : (
          <p className="absolute inset-x-0 bottom-3 text-center text-depot-soft">No image available for this alert</p>
        )}
        {event.detections?.map(({ label, confidence, box }, i) => (
          <div
            key={i}
            className="absolute border-2 border-plate"
            style={{
              left: `${box.x * 100}%`,
              top: `${box.y * 100}%`,
              width: `${box.width * 100}%`,
              height: `${box.height * 100}%`,
            }}
          >
            <span className="absolute left-0 top-0 max-w-full truncate bg-plate px-1 text-sm font-semibold text-ink">
              {label} {percent(confidence)}
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-2 text-muted">Camera: {camera}</figcaption>
    </figure>
  )
}
