import Human from '@vladmandic/human';
const human = new Human({
  cacheSensitivity: 0,
  face: {
    enabled: true,
    detector: { modelPath: 'https://vladmandic.github.io/human/models/' },
    mesh: { enabled: false },
    iris: { enabled: false },
    description: { enabled: true }, 
  },
});
export const extractFaceEncoding = async (imageBase64: string): Promise<number[] | null> => {
  await human.load();
  const img = new Image();
  img.src = imageBase64;
  await new Promise((res) => (img.onload = res));
  const result = await human.detect(img);
  if (result.face.length === 0 || !result.face[0].embedding) {
    console.warn('No se detectó rostro o no se pudo generar encoding.');
    return null;
  }

  return result.face[0].embedding; 
};
