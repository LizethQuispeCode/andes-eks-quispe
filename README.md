# andes-eks-quispe

Andes Market: aplicacion de 3 capas (frontend Nginx, API Node.js, PostgreSQL) en Kubernetes.

## Estructura
- infra/: Terraform (VPC, EKS, node group)
- apps/: frontend y api con sus Dockerfile
- k8s/: manifiestos (namespace, configmap, db, api, frontend, ingress, hpa)
- .github/workflows/: pipeline de GitHub Actions
- load-test/: generador de carga para el HPA
- docs/: informe PDF y diagrama

## Crear (local con kind)
    kind create cluster --name andes --config k8s/kind-config.yaml

## Crear en AWS
    cd infra
    terraform init
    terraform apply

## Destruir
    cd infra
    terraform destroy
    kind delete cluster --name andes

## Video
https://drive.google.com/drive/folders/1BZwmJqT6Q11kbGv5KYcnDw0guFiCJark?usp=sharing

## Desplegar la app en kind (despues de crear el cluster)
    docker build -t andes-api:v1.0.0 apps/api
    docker build -t andes-frontend:v1.0.0 apps/frontend
    kind load docker-image andes-api:v1.0.0 andes-frontend:v1.0.0 --name andes
    kubectl apply -f k8s/00-namespace.yaml
    kubectl create secret generic db-credentials -n andes-prod --from-literal=DB_USER=andes --from-literal=DB_PASSWORD=<tu-clave>
    kubectl apply -f k8s/01-configmap.yaml -f k8s/02-db.yaml -f k8s/03-api.yaml -f k8s/04-frontend.yaml -f k8s/05-ingress-local.yaml -f k8s/06-hpa.yaml
