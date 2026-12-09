const REST_URL = "http://localhost:5635";
export const emptyMeme = {
  titre: '',
  text: '',
  x: 0,
  y: 17,
  fontWeight: '500',
  fontSize: 30,
  underline: false,
  italic: false,
  imageId: 2,
  color: '#000000',
  frameSizeX: 0,
  frameSizeY: 0
}
export function getImagesPromise() {
  return fetch(REST_URL + "/images").then((response) => response.json());
}
