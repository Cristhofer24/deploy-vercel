import React from 'react'

interface InviteUrlOrganizationProps {
  url: string
}

export default function InviteUrlOrganization({ url }: InviteUrlOrganizationProps) {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff' }}>
      {/* Header Section */}
      <div style={{ 
        backgroundColor: '#1f2937', 
        padding: '40px 20px', 
        textAlign: 'center',
        borderRadius: '12px 12px 0 0'
      }}>
        <div style={{ 
          fontSize: '48px', 
          margin: '0 0 20px 0',
          textAlign: 'center'
        }}>
          🏢
        </div>
        <h1 style={{ 
          color: 'white', 
          fontSize: '28px', 
          fontWeight: 'bold', 
          margin: '0 0 8px 0',
          textAlign: 'center'
        }}>
          ¡Únete a OptiFace!
        </h1>
        <p style={{ 
          color: 'white', 
          fontSize: '16px', 
          margin: '0',
          opacity: '0.9'
        }}>
          Plataforma de gestión educativa y asistencia
        </p>
      </div>

      {/* Main Content Section */}
      <div style={{ padding: '40px 30px', backgroundColor: 'white' }}>
        <h2 style={{ 
          color: '#1f2937', 
          fontSize: '24px', 
          fontWeight: 'bold', 
          margin: '0 0 20px 0',
          textAlign: 'center'
        }}>
          Invitación para <span style={{ color: '#2563eb' }}>Registrar tu Organización</span>
        </h2>
        
        <p style={{ 
          color: '#4b5563', 
          fontSize: '16px', 
          lineHeight: '1.6', 
          margin: '0 0 30px 0',
          textAlign: 'center'
        }}>
          Has sido invitado para registrar tu organización en OptiFace. 
          Gestiona usuarios, cursos y asistencia de manera eficiente con nuestras herramientas profesionales.
        </p>

        {/* Call to Action Button */}
        <div style={{ textAlign: 'center', margin: '40px 0' }}>
          <a 
            href={url} 
            style={{ 
              background: 'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
              color: 'white', 
              padding: '16px 32px', 
              textDecoration: 'none', 
              borderRadius: '8px', 
              display: 'inline-block',
              fontSize: '16px',
              fontWeight: 'bold',
              boxShadow: '0 4px 12px rgba(31, 41, 55, 0.3)'
            }}
          >
            Registrar Organización
          </a>
        </div>

        <p style={{ 
          color: '#6b7280', 
          fontSize: '14px', 
          textAlign: 'center', 
          margin: '20px 0 0 0' 
        }}>
          El proceso de registro es rápido y seguro
        </p>
      </div>

      {/* Footer Section */}
      <div style={{ 
        backgroundColor: '#374151', 
        padding: '30px 20px', 
        textAlign: 'center',
        borderRadius: '0 0 12px 12px'
      }}>
        <p style={{ 
          color: 'white', 
          fontSize: '16px', 
          margin: '0 0 8px 0' 
        }}>
          Saludos,
        </p>
        <p style={{ 
          color: 'white', 
          fontSize: '16px', 
          fontWeight: 'bold',
          margin: '0 0 20px 0' 
        }}>
          Equipo OptiFace
        </p>
        
        <div style={{ 
          borderTop: '1px solid #4b5563', 
          paddingTop: '20px',
          marginTop: '20px'
        }}>
          <p style={{ 
            color: '#9ca3af', 
            fontSize: '12px', 
            margin: '0' 
          }}>
            © 2024 OptiFace. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  )
}
