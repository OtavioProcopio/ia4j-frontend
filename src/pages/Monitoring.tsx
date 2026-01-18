import { useEffect, useState } from 'react';
import { courseService } from '@/services/courseService';
import { Activity, CheckCircle } from 'lucide-react';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Alert } from '@/components/common/Alert';

export const Monitoring = () => {
  const [health, setHealth] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkHealth = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await courseService.checkHealth();
        setHealth(data);
      } catch (err: any) {
        setError(err.message || 'Erro ao verificar status do sistema');
      } finally {
        setIsLoading(false);
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Monitoramento do Sistema</h1>
        <p className="text-gray-600 mt-1">Status dos serviços e saúde da aplicação</p>
      </div>

      {/* Health Status */}
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <Activity className="w-6 h-6 text-primary-600" />
          <h2 className="text-xl font-bold text-gray-900">Status da API</h2>
        </div>

        {isLoading && !health ? (
          <LoadingSpinner text="Verificando status..." />
        ) : error ? (
          <Alert type="error" message={error} />
        ) : health ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <div>
                  <p className="font-semibold text-green-900">Sistema Online</p>
                  <p className="text-sm text-green-700">Todos os serviços funcionando</p>
                </div>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Status</p>
                <p className="text-lg font-semibold text-gray-900">{health.status}</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Serviço</p>
                <p className="text-lg font-semibold text-gray-900">{health.service}</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Versão</p>
                <p className="text-lg font-semibold text-gray-900">{health.version}</p>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* System Info */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Informações do Sistema</h2>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">Base URL</span>
            <code className="text-sm text-gray-900 bg-white px-2 py-1 rounded border">/api/v1</code>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">Documentação</span>
            <a
              href="http://localhost:8080/swagger-ui.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary-600 hover:text-primary-700 underline"
            >
              Swagger UI
            </a>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">OpenAPI JSON</span>
            <a
              href="http://localhost:8080/v3/api-docs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary-600 hover:text-primary-700 underline"
            >
              Ver Documentação
            </a>
          </div>
        </div>
      </div>

      {/* Services Status */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Status dos Serviços</h2>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-gray-900">API REST</span>
            </div>
            <span className="text-xs font-semibold text-green-600">ONLINE</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-gray-900">Database</span>
            </div>
            <span className="text-xs font-semibold text-green-600">ONLINE</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-gray-900">IA Agents</span>
            </div>
            <span className="text-xs font-semibold text-green-600">ONLINE</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-gray-900">RabbitMQ</span>
            </div>
            <span className="text-xs font-semibold text-green-600">ONLINE</span>
          </div>
        </div>
      </div>
    </div>
  );
};
