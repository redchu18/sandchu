function renderFrame(ctx, colorGrid, canvasSize) {
  const imageData = ctx.createImageData(colorGrid.width, colorGrid.height);
  imageData.data.set(colorGrid.getColorArray());
  createImageBitmap(imageData).then((imageBitMap) => {
    ctx.drawImage(imageBitMap, 0, 0, canvasSize.width, canvasSize.height);
  });
}

export default renderFrame;