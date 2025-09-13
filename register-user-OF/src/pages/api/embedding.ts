import type { APIRoute } from 'astro';
import { config } from '@/config';

export const POST: APIRoute = async ({ request }) => {
  try {
    // Get the form data from the request
    const formData = await request.formData();
    
    // Validate that we have a file
    const file = formData.get('file') as File;
    if (!file) {
      return new Response(JSON.stringify({
        error: true,
        message: 'No se proporcionó ningún archivo'
      }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        }
      });
    }
    
    // Forward the request to the embedding API
    const response = await fetch(`${config.urlembedding}/face/embeddings`, {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json',
        [config.headers.apiKeyHeader]: config.headers.apiKeyValue,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Error from embedding API:', response.status, errorText);
      
      return new Response(JSON.stringify({
        error: true,
        status: response.status,
        message: errorText
      }), {
        status: response.status,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, api-key',
        }
      });
    }

    const data = await response.json();
    
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, api-key',
      }
    });

  } catch (error) {
    console.error('Error in embedding proxy:', error);
    
    return new Response(JSON.stringify({
      error: true,
      message: 'Error interno del servidor'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, api-key',
      }
    });
  }
};

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, api-key',
    }
  });
};
