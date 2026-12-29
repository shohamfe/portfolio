interface Size {
  width: number;
  height: number;
}

/** Whether a point in `box` misses the media fitted inside it with
 *  object-contain, i.e. lands on the empty space around it. */
export const isOutsideContainedMedia = (
  point: { x: number; y: number },
  box: Size,
  media: Size,
): boolean => {
  const scale = Math.min(box.width / media.width, box.height / media.height);
  const horizontalMargin = (box.width - media.width * scale) / 2;
  const verticalMargin = (box.height - media.height * scale) / 2;

  return (
    point.x < horizontalMargin ||
    point.x > box.width - horizontalMargin ||
    point.y < verticalMargin ||
    point.y > box.height - verticalMargin
  );
};
