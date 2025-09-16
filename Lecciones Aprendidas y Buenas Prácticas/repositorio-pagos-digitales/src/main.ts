// Este archivo es el punto de entrada de la aplicación. Inicializa la configuración y arranca el servidor.

import { loadConfig } from './config/index';
import { PaymentCore } from './modules/paymentCore';

const config = loadConfig();
const paymentCore = new PaymentCore(config);

const startServer = () => {
    // Lógica para iniciar el servidor
    console.log('Servidor iniciado con la configuración:', config);
};

startServer();