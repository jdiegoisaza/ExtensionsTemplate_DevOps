# Plantilla para Extensiones de Azure DevOps

Estructura recomendada para desarrollar extensiones con tareas personalizadas:

```markdown
my-azdevops-extension/             # **Raíz del Proyecto**
│
├── .gitignore                     # Ignora: node_modules, dist, logs
├── package.json                   # Dependencias y scripts npm
├── azure-pipelines.yml            # Pipeline principal (CI/CD)
├── package-lock.json              # Versiones exactas de paquetes
├── vss-extension.json             # Configuración principal de la extensión
│
├── static/                        # **Recursos Estáticos**
│   └── logo.png                   # Ícono de la extensión (128x128 px)
│
├── scripts/                       # **Scripts de Automatización**
│   ├── build.js                   # Compila TypeScript -> JavaScript
│   ├── install.js                 # Instala dependencias de tasks
│   └── package.js                 # Empaqueta la extensión (vsix)
│
├── tasks/                         # **Tareas Personalizadas**
│   └── my-custom-task/           
│       ├── src/                   # Código fuente (TypeScript)
│       │   └── index.ts           # Lógica principal
│       ├── task.json              # Metadatos (entradas/salidas)
│       └── package.json           # Dependencias específicas
│   └── my-custom-task-python/            
│       ├── src/   
│       │   └── python/                 
│       │   └── index.ts           
│       ├── task.json             
│       └── package.json           
│
│
├── pipelines/                     # **CI/CD Integrado**
│   ├── build.yml                  # Construye y valida la extensión
│   ├── deploy.yml                 # Despliegue a entornos específicos
│   ├── publish.yaml               # Publica en Marketplace
│   ├── validation.yaml            # Validación manual entre etapas
│   └── vars.yml                   # Variables compartidas (publisher, org, id)
│
└── docs/                          # Documentación (opcional)
    └── setup.md                   # Guía de instalación/configuración