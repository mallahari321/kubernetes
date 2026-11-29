import pypandoc

markdown = r"""# Kubernetes Practical Assignments

**Goal:** Build practical skills for a Kubernetes / OpenShift DevOps Engineer role.

**Suggested pace:** 1–2 hours per day  
**Lab options:** Minikube, Kind, Docker Desktop Kubernetes, or OpenShift Local

---

## Level 1: Kubernetes Fundamentals

### Assignment 1 – Deploy a Web Application

**Objective:** Understand namespaces, Deployments, Pods, Services, scaling, and rolling restarts.

**Tasks**
1. Create a namespace named `dev-environment`.
2. Deploy an NGINX application.
3. Configure three replicas.
4. Expose the application using a NodePort Service.
5. Access the application from your browser.
6. Scale the Deployment from three to five replicas.
7. Perform a rolling restart.

**Expected resources:** Namespace, Deployment, Pods, Service.

**Acceptance criteria**
- All five replicas are Running and Ready.
- The application is accessible through the NodePort.
- The rolling restart completes successfully.

### Assignment 2 – ConfigMaps and Secrets

**Objective:** Manage application configuration and sensitive values.

**Tasks**
1. Deploy a Python or NGINX application.
2. Create a ConfigMap containing application configuration.
3. Create a Secret containing sample database credentials.
4. Inject ConfigMap values into the container as environment variables.
5. Mount the ConfigMap as a volume.
6. Update the ConfigMap and observe how the mounted configuration changes.
7. Verify whether the application needs a restart to consume the updated configuration.

**Expected resources:** ConfigMap, Secret, Deployment, VolumeMount.

**Acceptance criteria**
- The application reads configuration from the ConfigMap.
- Credentials are injected from a Secret, not hard-coded in the image.
- The mounted configuration reflects updates; document any application reload or restart requirement.

### Assignment 3 – Persistent Storage

**Objective:** Understand persistent volumes and data persistence.

**Tasks**
1. Create a PersistentVolume (PV), where supported by your cluster.
2. Create a PersistentVolumeClaim (PVC).
3. Deploy PostgreSQL and mount the PVC to its data directory.
4. Create a database and insert sample records.
5. Delete and recreate the PostgreSQL Pod.
6. Verify that the records are still available.

**Expected resources:** PV, PVC, Deployment or StatefulSet, StorageClass.

**Acceptance criteria**
- The PVC is Bound.
- Data remains available after Pod recreation.
- Document the difference between Pod lifecycle and volume lifecycle.

**Note:** Minikube and cloud clusters may use dynamic provisioning through a StorageClass. If so, use a PVC and verify the dynamically provisioned PV.

---

## Level 2: Intermediate Kubernetes

### Assignment 4 – Deploy a Three-Tier Application

**Objective:** Deploy and connect frontend, backend, and database tiers.

**Application architecture**

| Component | Technology |
|---|---|
| Frontend | NGINX |
| Backend | Python FastAPI |
| Database | PostgreSQL |

**Tasks**
1. Deploy the frontend, backend, and database separately.
2. Create ClusterIP Services for internal communication.
3. Configure the frontend to call the backend.
4. Configure the backend to connect to PostgreSQL.
5. Store database credentials in a Secret.
6. Configure persistent storage for PostgreSQL.
7. Test connectivity between all tiers.

**Acceptance criteria**
- The frontend can reach the backend.
- The backend can connect to PostgreSQL.
- Database data persists after Pod recreation.
- The database is not exposed externally.

### Assignment 5 – Ingress and Networking

**Objective:** Route external HTTP/HTTPS traffic to applications.

**Tasks**
1. Install an Ingress Controller, if one is not already installed.
2. Deploy two sample applications.
3. Create separate Ingress rules for each application.
4. Access the applications using different hostnames.
5. Configure TLS using a Kubernetes TLS Secret.
6. Test communication between Pods in different namespaces.

**Acceptance criteria**
- Both applications are accessible through their configured hostnames.
- HTTPS works with the configured certificate.
- Internal Services do not need NodePort exposure.

### Assignment 6 – Resource Management and Autoscaling

**Objective:** Manage resource consumption and automatic scaling.

**Tasks**
1. Configure CPU and memory requests.
2. Configure CPU and memory limits.
3. Install or verify Metrics Server.
4. Create a Horizontal Pod Autoscaler (HPA).
5. Generate CPU load against the application.
6. Observe automatic Pod scaling.
7. Configure a ResourceQuota and LimitRange.

**Acceptance criteria**
- HPA scales Pods based on CPU utilization.
- ResourceQuota restricts namespace resource consumption.
- Explain the difference between requests and limits.

### Assignment 7 – Kubernetes Security and RBAC

**Objective:** Apply least-privilege access and network restrictions.

**Tasks**
1. Create a ServiceAccount.
2. Create a Role and RoleBinding.
3. Allow the ServiceAccount to list and view Pods, but not delete them.
4. Create a separate namespace.
5. Configure a NetworkPolicy.
6. Restrict communication between selected application Pods.
7. Test permissions using `kubectl auth can-i`.

**Acceptance criteria**
- The ServiceAccount has only the assigned permissions.
- Unauthorized operations are denied.
- NetworkPolicy restricts traffic as intended.

---

## Level 3: Advanced Kubernetes and DevOps

### Assignment 8 – Helm Chart Development

**Objective:** Package and deploy applications using Helm.

**Tasks**
1. Create a Helm chart for a FastAPI application.
2. Create templates for Deployment and Service.
3. Create a configurable `values.yaml`.
4. Support configurable replica counts and image tags.
5. Create environment-specific values files:
   - `values-dev.yaml`
   - `values-staging.yaml`
   - `values-prod.yaml`
6. Install and upgrade Helm releases.
7. Perform a rollback to a previous release.

**Acceptance criteria**
- The same Helm chart deploys to all three environments.
- Environment-specific configuration is supplied through values files.
- Rollback restores the previous release configuration.

### Assignment 9 – Kubernetes Troubleshooting

**Objective:** Diagnose and resolve common Kubernetes failures.

Intentionally introduce the following issues in a test namespace and troubleshoot them.

| Problem | What to investigate |
|---|---|
| CrashLoopBackOff | Container logs, startup command, configuration |
| ImagePullBackOff | Image name, tag, registry credentials |
| Pending Pod | CPU, memory, PVC, node selectors, taints |
| OOMKilled | Memory usage and limits |
| Failed mount | PVC, PV, StorageClass, mount path |
| Service unavailable | Labels, selectors, endpoints, target ports |
| DNS failure | CoreDNS, Service name, namespace |
| Node NotReady | Node conditions, kubelet, node resources |

**Useful commands**
```bash
kubectl get pods -A
kubectl describe pod <pod-name> -n <namespace>
kubectl logs <pod-name> -n <namespace>
kubectl logs <pod-name> -n <namespace> --previous
kubectl get events -n <namespace> --sort-by=.metadata.creationTimestamp
kubectl get svc,endpoints -n <namespace>
kubectl get nodes
kubectl describe node <node-name>
```

**Acceptance criteria**
- Identify the root cause of each issue.
- Apply a fix and verify recovery.
- Document symptoms, investigation commands, root cause, and resolution.

### Assignment 10 – CI/CD with Kubernetes

**Objective:** Automate container build and Kubernetes deployment.

**Tasks**
1. Create a Python FastAPI application.
2. Create a Dockerfile.
3. Create a GitLab CI/CD pipeline.
4. Build and test the