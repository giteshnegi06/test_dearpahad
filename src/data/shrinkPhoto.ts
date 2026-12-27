/** The longest side the API keeps, in pixels. */
const longest = 1600;

/**
 * Makes a photo from a phone small enough to send. The host of the API refuses requests over about
 * 4.5 MB, which two photos would reach. A picture this browser cannot open is sent as it is.
 */
export async function shrinkPhoto(photo: File): Promise<File> {
  try {
    const picture = await createImageBitmap(photo);
    const scale = Math.min(1, longest / Math.max(picture.width, picture.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(picture.width * scale);
    canvas.height = Math.round(picture.height * scale);
    const context = canvas.getContext("2d");
    if (!context) return photo;
    // JPEG has no transparency, which would turn black.
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(picture, 0, 0, canvas.width, canvas.height);
    picture.close();
    const small = await new Promise<Blob | null>((done) =>
      canvas.toBlob(done, "image/jpeg", 0.78),
    );
    return small && small.size < photo.size
      ? new File([small], photo.name.replace(/\.\w+$/, "") + ".jpg", {
          type: "image/jpeg",
        })
      : photo;
  } catch {
    return photo;
  }
}
