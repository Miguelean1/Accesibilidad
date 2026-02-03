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
import { useState } from 'react';

function Tabs({ tabs }) {
  const [activeTab, setActiveTab] = useState(0);
  
  const handleKeyDown = (e, index) => {
    let newIndex = index;
    
    switch(e.key) {
      case 'ArrowRight':
        newIndex = index < tabs.length - 1 ? index + 1 : 0;
        break;
      case 'ArrowLeft':
        newIndex = index > 0 ? index - 1 : tabs.length - 1;
        break;
      default:
        return;
    }
    
    e.preventDefault();
    setActiveTab(newIndex);
    document.getElementById(`tab-${newIndex}`)?.focus();
  };
  
  return (
    <div>
      <div role="tablist" aria-label="tab list">
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            id={`tab-${i}`}
            role="tab"
            aria-selected={i === activeTab}
            aria-controls={`panel-${i}`}
            tabIndex={i === activeTab ? 0 : -1}
            onClick={() => setActiveTab(i)}
            onKeyDown={e => handleKeyDown(e, i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          id={`panel-${i}`}
          role="tabpanel"
          aria-labelledby={`tab-${i}`}
          hidden={i !== activeTab}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}

export default Tabs;
    