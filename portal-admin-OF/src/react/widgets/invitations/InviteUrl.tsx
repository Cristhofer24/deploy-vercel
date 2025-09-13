import React from 'react'

interface InviteUrlProps {
  url: string
  role: string
  organizationName?: string
  organizationPhone?: string
  organizationEmail?: string
}

export default function InviteUrl({ url, role, organizationName, organizationPhone, organizationEmail }: InviteUrlProps) {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff' }}>
      {/* Header Section */}
      <div style={{ 
        backgroundColor: '#2563eb', 
        padding: '40px 20px', 
        textAlign: 'center',
        borderRadius: '12px 12px 0 0'
      }}>
        <h1 style={{ 
          color: 'white', 
          fontSize: '28px', 
          fontWeight: 'bold', 
          margin: '0 0 8px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '32px' }}>🎓</span>
          <span>¡Bienvenido a OptiFace!</span>
        </h1>

        <p style={{ 
          color: 'white', 
          fontSize: '16px', 
          margin: '0',
          opacity: '0.9'
        }}>
          Tu plataforma educativa de confianza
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
          Has sido invitado como <span style={{ color: '#2563eb' }}>{role === "TEACHER" ? "Profesor" : "Estudiante"}</span>
        </h2>
        
        <p style={{ 
          color: '#4b5563', 
          fontSize: '16px', 
          lineHeight: '1.6', 
          margin: '0 0 30px 0',
          textAlign: 'center'
        }}>
          Únete a nuestra plataforma educativa y simplifica la gestión de asistencia. 
          Completa tu registro para acceder a herramientas de registro de asistencia fáciles y eficientes.
        </p>

        {/* Call to Action Button */}
        <div style={{ textAlign: 'center', margin: '40px 0' }}>
          <a 
            href={url} 
            style={{ 
              background: 'linear-gradient(135deg, #8b5cf6 0%, #2563eb 100%)',
              color: 'white', 
              padding: '16px 32px', 
              textDecoration: 'none', 
              borderRadius: '8px', 
              display: 'inline-block',
              fontSize: '16px',
              fontWeight: 'bold',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
            }}
          >
            Completar Registro
          </a>
        </div>

        <p style={{ 
          color: '#6b7280', 
          fontSize: '14px', 
          textAlign: 'center', 
          margin: '20px 0 0 0' 
        }}>
          El proceso de registro es rápido y sencillo
        </p>
      </div>

      {/* Organization Information Section */}
      {(organizationName || organizationPhone || organizationEmail) && (
        <div style={{ 
          padding: '30px', 
          backgroundColor: '#f8fafc',
          borderTop: '1px solid #e5e7eb'
        }}>
          <h3 style={{ 
            color: '#2563eb', 
            fontSize: '18px', 
            fontWeight: 'bold',
            margin: '0 0 20px 0',
            textAlign: 'center'
          }}>
            Información de la Organización
          </h3>
          
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column',
            gap: '15px',
            alignItems: 'center',
            maxWidth: '500px',
            margin: '0 auto'
          }}>
            {organizationName && (
              <div style={{ 
                backgroundColor: 'white',
                padding: '20px',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                textAlign: 'center',
                minWidth: '140px',
                width: 'auto'
              }}>
                <div style={{ fontSize: '24px', marginBottom: '10px' }}>🏢</div>
                <p style={{ margin: '0', color: '#374151', fontSize: '14px' }}>
                  <strong>Institución</strong><br />
                  {organizationName}
                </p>
              </div>
            )}
            {organizationPhone && (
              <div style={{ 
                backgroundColor: 'white',
                padding: '20px',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                textAlign: 'center',
                minWidth: '140px',
                width: 'auto'
              }}>
                <div style={{ fontSize: '24px', marginBottom: '10px' }}>📞</div>
                <p style={{ margin: '0', color: '#374151', fontSize: '14px' }}>
                  <strong>Teléfono</strong><br />
                  {organizationPhone}
                </p>
              </div>
            )}
            {organizationEmail && (
              <div style={{ 
                backgroundColor: 'white',
                padding: '20px',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                textAlign: 'center',
                minWidth: '140px',
                width: 'auto'
              }}>
                <div style={{ fontSize: '24px', marginBottom: '10px' }}>✉️</div>
                <p style={{ margin: '0', color: '#374151', fontSize: '14px' }}>
                  <strong>Email</strong><br />
                  {organizationEmail}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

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
