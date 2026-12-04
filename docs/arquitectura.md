# Arquitectura (Andes Market)

```
Usuarios (Internet)
        |
   ALB (Ingress)  -- subredes publicas (junto al NAT Gateway)
   /            /api
   |              |
frontend (Nginx)  api (REST, HPA 2 a 6)  ---->  db (PostgreSQL, StatefulSet + EBS)
        namespace andes-prod -- subredes privadas, nodos EKS

Complementos: metrics-server, AWS Load Balancer Controller, EBS CSI driver
CI/CD: GitHub Actions (OIDC) -> Amazon ECR -> Deployment api
Observabilidad: CloudWatch (logs y metricas de pods)
```