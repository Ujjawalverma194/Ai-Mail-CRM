# System Architecture

## Component Hierarchy & Routing

```mermaid
graph TD
    A[App Root] --> B[Global Error Boundary]
    B --> C[Theme Provider]
    C --> D[Auth Provider]
    D --> E[Sidebar & Notification Providers]
    E --> F[Suspense Boundary]
    F --> G[AppRoutes]
    
    G --> H[Auth Layout]
    G --> I[Dashboard Layout]
    
    H --> J[Login / Register]
    
    I --> K[Dashboard]
    I --> L[Contacts Module]
    I --> M[Campaigns Module]
    I --> N[AI Workspace]
    I --> O[Settings Workspace]
```

## API & Service Layer

```mermaid
graph LR
    A[React Component] -->|useContext / useEffect| B[Domain API]
    B -->|useMockApi == true| C[Mock JSON Data]
    B -->|useMockApi == false| D[apiClient axios]
    
    D --> E[Request Interceptor]
    E -->|Inject JWT| F[Network Request]
    F -->|401 Error| G[Token Refresh Queue]
    F -->|Success| H[Response Interceptor]
    F -->|Other Errors| I[Global Error Handler]
```

## State Management

```mermaid
graph TD
    A[Context API] --> B[AuthContext]
    A --> C[ThemeContext]
    A --> D[NotificationContext]
    
    B --> E[Memoized values to prevent re-renders]
    C --> E
    
    F[Local Component State] --> G[Form State]
    F --> H[UI Toggle State]
```
