import { Component, type ErrorInfo, type ReactNode } from 'react';
import StatusScreen from '../StatusScreen/StatusScreen';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

// Sem isto, qualquer erro de renderização deixa a tela inteira em branco.
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Erro de renderização:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <StatusScreen
          title="Algo deu errado"
          action={
            <button className="status__button" onClick={() => window.location.assign('/')}>
              Voltar ao início
            </button>
          }
        >
          Ocorreu um erro inesperado. Tente recarregar a página.
        </StatusScreen>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
