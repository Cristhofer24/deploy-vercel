import { S3Client } from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage';
import type { PutObjectCommandInput } from '@aws-sdk/client-s3';

const s3Client = new S3Client({
  region: import.meta.env.AWS_REGION,
  credentials: {
    accessKeyId: import.meta.env.AWS_ACCESS_KEY_ID ?? '',
    secretAccessKey: import.meta.env.AWS_SECRET_KEY ?? '',
  },
});

/**
 * Sube un archivo a S3 usando lib-storage para mejor rendimiento
 * @param file Archivo tipo File
 * @returns URL pública del archivo subido
 */
export async function uploadFileToS3(file: File): Promise<string> {
  try {
    const bucket = import.meta.env.AWS_BUCKET ?? '';
    const region = import.meta.env.AWS_REGION ?? '';
    const key = file.name;

    const params: PutObjectCommandInput = {
      Bucket: bucket,
      Key: key,
      Body: file,
      ContentType: file.type,
      CacheControl: 'public, max-age=31536000', 
      ContentDisposition: 'inline',
    };
    const upload = new Upload({
      client: s3Client,
      params,
      queueSize: 4, 
      partSize: 5 * 1024 * 1024, 
      leavePartsOnError: false,
    });

  
    await upload.done();
    const publicUrl = `https://${bucket}.s3.${region}.amazonaws.com/${key}`;
    return publicUrl;
  } catch (error) {
    console.error('Error en uploadFileToS3:', error);
    throw new Error(`Error al subir archivo a S3: ${error instanceof Error ? error.message : 'Error desconocido'}`);
  }
}

/**
 * Sube un archivo a S3 con callback de progreso
 * @param file Archivo tipo File
 * @param onProgress Callback para progreso (opcional)
 * @returns URL pública del archivo subido
 */
export async function uploadFileToS3WithProgress(
  file: File, 
  onProgress?: (progress: number) => void
): Promise<string> {
  try {
    const bucket = import.meta.env.AWS_BUCKET ?? '';
    const region = import.meta.env.AWS_REGION ?? '';
    const key = file.name;

    const params: PutObjectCommandInput = {
      Bucket: bucket,
      Key: key,
      Body: file,
      ContentType: file.type,
      CacheControl: 'public, max-age=31536000',
      ContentDisposition: 'inline',
    };

    const upload = new Upload({
      client: s3Client,
      params,
      queueSize: 4,
      partSize: 5 * 1024 * 1024,
      leavePartsOnError: false,
    });

    if (onProgress) {
      upload.on('httpUploadProgress', (progressEvent) => {
        if (progressEvent.loaded && progressEvent.total) {
          const progress = Math.round((progressEvent.loaded / progressEvent.total) * 100);
          onProgress(progress);
        }
      });
    }

    await upload.done();

    const publicUrl = `https://${bucket}.s3.${region}.amazonaws.com/${key}`;
    return publicUrl;
  } catch (error) {
    console.error('Error en uploadFileToS3WithProgress:', error);
    throw new Error(`Error al subir archivo a S3: ${error instanceof Error ? error.message : 'Error desconocido'}`);
  }
}
