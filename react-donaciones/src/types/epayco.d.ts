// Declaración de tipos para ePayco Smart Checkout
declare global {
  interface Window {
    ePayco: {
      checkout: {
        configure: (config: {
          sessionId: string;
          type: 'onpage' | 'standard';
          test: boolean;
        }) => {
          open: () => void;
          onCreated: (callback: () => void) => void;
          onErrors: (callback: (errors: any) => void) => void;
          onClosed: (callback: () => void) => void;
        };
      };
    };
  }
}

export {};
