/*
Implementa un componente de pestañas (tabs) totalmente accesible con navegación por teclado.
import { useState } from 'react';

function Tabs() {
  const [activeTab, setActiveTab] = useState(0);
  
  const tabs = [
    { id: 1, label: 'Perfil', content: 'Información de perfil' },
    { id: 2, label: 'Configuración', content: 'Opciones de configuración' },
    { id: 3, label: 'Notificaciones', content: 'Preferencias de notificaciones' }
  ];
  
  return (
    <div>
      <div>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(i)}
            style={{
              fontWeight: i === activeTab ? 'bold' : 'normal'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      <div style={{ marginTop: '20px' }}>
        {tabs[activeTab].content}
      </div>
    </div>
  );
}

export default Tabs;
Explicación

    Añadir role="tablist", role="tab", role="tabpanel"
    Implementar aria-selected y aria-controls
    Añadir navegación con flechas (ArrowLeft, ArrowRight)
    Solo el tab activo debe tener tabindex="0", los demás tabindex="-1"


*/
    