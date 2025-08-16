import React from 'react';
import { Provider } from 'react-redux';
import { ConfigProvider } from 'antd';
import { store } from './store';
import Navigation from './components/Navigation';
import './App.css';

// Configuración de idioma español para Ant Design
import esES from 'antd/locale/es_ES';

function App() {
  return (
    <Provider store={store}>
      <ConfigProvider locale={esES}>
        <div className="App">
          <Navigation />
        </div>
      </ConfigProvider>
    </Provider>
  );
}

export default App;
