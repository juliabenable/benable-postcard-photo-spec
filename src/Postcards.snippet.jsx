/**
 * Polaroid postcard — photo treatment (the part that matters for this spec).
 *
 * The square photo window keeps its shape. Behind it, a heavily blurred,
 * zoomed copy of the FIRST photo fills the frame. On top, the real photo(s)
 * sit at their TRUE aspect ratio and are never cropped:
 *
 *   1 photo   → single, object-fit: contain (no crop, no foreground shadow)
 *   2 photos  → "offset peek": back print on the LEFT tilted left,
 *               front (top) print on the RIGHT tilted right
 *   3+ photos → "pile": up to 4 tilted instant-prints
 *
 * Notes:
 *   - The "▶ Reel" / platform tag only renders for a SINGLE photo.
 *   - There is NO count badge.
 *   - Pass `photos` (array of image URLs). `thumbnailUrl` (single string) is
 *     still accepted as a fallback so existing single-photo call sites work.
 */
export function PolaroidPostcard({
  thumbnailUrl, photos, platform, brandName, message, signoff,
  signerAvatar, onSignerAvatarClick,
}) {
  const list = ((photos && photos.length ? photos : (thumbnailUrl ? [thumbnailUrl] : []))).filter(Boolean);
  const count = list.length;
  const backdrop = list[0];

  return (
    <div className="pc pc-polaroid">
      <div className="pc-polaroid__tape" />
      <div className="pc-polaroid__photo" data-count={count}>
        {backdrop && (
          <div
            className="pc-polaroid__photo-blur"
            style={{ backgroundImage: `url(${backdrop})` }}
          />
        )}
        <div className="pc-polaroid__photo-scrim" />
        <PhotoLayout list={list} />
        {platform && count <= 1 && (
          <span className="pc-polaroid__platform-tag">{platformIcon(platform)} {platform}</span>
        )}
      </div>
      <div className="pc-polaroid__caption">{message || 'we love what you made!'}</div>
      <div className="pc-polaroid__signoff">{signoff || `— ${brandName || ''}`}</div>
      {/* …founder soft-wave sticker omitted here; unchanged from before… */}
    </div>
  );
}

/* Renders the post photo(s) on top of the blurred backdrop. */
function PhotoLayout({ list }) {
  const count = list.length;
  if (count === 0) return null;
  if (count === 1) {
    return <img className="pc-polaroid__photo-fg" src={list[0]} alt="" />;
  }
  if (count === 2) {
    return (
      <>
        <span className="pc-polaroid__print pc-polaroid__print--peek-back">
          <img src={list[1]} alt="" />
        </span>
        <span className="pc-polaroid__print pc-polaroid__print--peek-front">
          <img src={list[0]} alt="" />
        </span>
      </>
    );
  }
  // 3+ → pile of up to four tilted prints.
  return list.slice(0, 4).map((url, i) => (
    <span key={i} className={`pc-polaroid__print pc-polaroid__print--pile pc-polaroid__print--pile-${i}`}>
      <img src={url} alt="" />
    </span>
  ));
}

/* Call site (Say-thanks step 2): pass the creator's full post list. */
// const photoList = posts.map((p) => p?.thumbnailUrl).filter(Boolean);
// <PolaroidPostcard photos={photoList} platform={post.platform} … />
