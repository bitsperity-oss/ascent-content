// Sample the browser composite, including the final WebGL pass and
// overlays. Reading an unpreserved drawing buffer can return zeros.
export async function colours(page) {
  const shot = (await page.screenshot({ type: "png" })).toString("base64");
  return page.evaluate(async (encoded) => {
    const png = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
    const scene = await createImageBitmap(new Blob([png], { type: "image/png" }));
    const ctx = new OffscreenCanvas(120, 120).getContext("2d", { willReadFrequently: true });
    ctx.drawImage(scene, 0, 0, 120, 120);
    scene.close();
    const p = ctx.getImageData(10, 25, 100, 70).data;
    let coloured = 0;
    for (let i = 0; i < p.length; i += 4) {
      const [r, g, b] = [p[i], p[i + 1], p[i + 2]];
      if (Math.max(r, g, b) - Math.min(r, g, b) > 18) coloured++;
    }
    const sky = ctx.getImageData(6, 3, 108, 13).data;
    let dark = 0;
    for (let i = 0; i < sky.length; i += 4) {
      if (Math.max(sky[i], sky[i + 1], sky[i + 2]) < 12) dark++;
    }
    return { colour: coloured / (p.length / 4), blackSky: dark / (sky.length / 4) };
  }, shot);
}
