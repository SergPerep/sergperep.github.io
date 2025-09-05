# Azure 204 certification roadmap

I'm not going to regurgutate public documentation. Istead I will show you this from a different angle.

## Classification

- Core
    - App Service
    - Containers
    - Azure Functions
    - VM
- Communication between resources
    - Event Grid
    - Messages, queues
    - VNets
    - API Management
- Storage
    - Blob storage
    - Cosmo DB
    - SQL Databases
    - Redis
- Security and auth
    - Key Vault
    - MSAL
    - Authentication of service
    - Authentication of user
    - RBAC
- Troubleshoot
    - Telemetry: Application Insights etc.
- Extra
    - App Configuration

## Build ASP .NET Core Web API:

Build ASP .NET Core Web API: Simple Web API with postgreSQ: without authentication and with public acess

Use C# because AZ-204 gives you tests in that language.

- Have a couple unti tests. Why? We conna run them in our DevOps pipiline.
- Have a dependency aka make API call to some other API. Why? Helps us to practice with Analytical tools such as Application Insights
- Have env variables e.g. Db connections string and API token. Why? To practice storing and retrieveing secrets from Azure Key Vault.

Steps:
1. Deploy to App Service, store env variables there too
2. Troubleshoot via SSH and Live logs
3. Move env variables to Key Vault
4. Connect to Application Insights