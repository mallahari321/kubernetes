# Kubernetes Practical Assignments

**Goal:** Build practical skills for a Kubernetes / OpenShift DevOps
Engineer role.

**Suggested pace:** 1--2 hours per day\
**Lab options:** Minikube, Kind, Docker Desktop Kubernetes, or OpenShift
Local

------------------------------------------------------------------------

## Level 1: Kubernetes Fundamentals

### Assignment 1 -- Deploy a Web Application

**Objective:** Understand namespaces, Deployments, Pods, Services,
scaling, and rolling restarts.

**Tasks** 1. Create a namespace named `dev-environment`. 2. Deploy an
NGINX application. 3. Configure three replicas. 4. Expose the
application using a NodePort Service. 5. Access the application from
your browser. 6. Scale the Deployment from three to five replicas. 7.
Perform a rolling restart.

**Expected resources:** Namespace, Deployment, Pods, Service.

**Acceptance criteria** - All five replicas are Running and Ready. - The
application is accessible through the NodePort. - The rolling restart
completes successfully.

### Assignment 2 -- ConfigMaps and Secrets

**Objective:** Manage application configuration and sensitive values.

**Tasks** 1. Deploy a Python or NGINX application. 2. Create a ConfigMap
containing application configuration. 3. Create a Secret containing
sample database credentials. 4. Inject ConfigMap values into the
container as environment variables. 5. Mount the ConfigMap as a volume.
6. Update the ConfigMap and observe how the mounted configuration
changes. 7. Verify whether the application needs a restart to consume
the updated configuration.

**Expected resources:** ConfigMap, Secret, Deployment, VolumeMount.

**Acceptance criteria** - The application reads configuration from the
ConfigMap. - Credentials are injected from a Secret, not hard-coded in
the image. - The mounted configuration reflects updates; document any
application reload or restart requirement.

### Assignment 3 -- Persistent Storage

**Objective:** Understand persistent volumes and data persistence.

**Tasks** 1. Create a PersistentVolume (PV), where supported by your
cluster. 2. Create a PersistentVolumeClaim (PVC). 3. Deploy PostgreSQL
and mount the PVC to its data directory. 4. Create a database and insert
sample records. 5. Delete and recreate the PostgreSQL Pod. 6. Verify
that the records are still available.

**Expected resources:** PV, PVC, Deployment or StatefulSet,
StorageClass.

**Acceptance criteria** - The PVC is Bound. - Data remains available
after Pod recreation. - Document the difference between Pod lifecycle
and volume lifecycle.

**Note:** Minikube and cloud clusters may use dynamic provisioning
through a StorageClass. If so, use a PVC and verify the dynamically
provisioned PV.

------------------------------------------------------------------------

## Level 2: Intermediate Kubernetes

### Assignment 4 -- Deploy a Three-Tier Application

**Objective:** Deploy and connect frontend, backend, and database tiers.

**Application architecture**

  Component   Technology
  ----------- ----------------
  Frontend    NGINX
  Backend     Python FastAPI
  Database    PostgreSQL

**Tasks** 1. Deploy the frontend, backend, and database separately. 2.
Create ClusterIP Services for internal communication. 3. Configure the
frontend to call the backend. 4. Configure the backend to connect to
PostgreSQL. 5. Store database credentials in a Secret. 6. Configure
persistent storage for PostgreSQL. 7. Test connectivity between all
tiers.

**Acceptance criteria** - The frontend can reach the backend. - The
backend can connect to PostgreSQL. - Database data persists after Pod
recreation. - The database is not exposed externally.

### Assignment 5 -- Ingress and Networking

**Objective:** Route external HTTP/HTTPS traffic to applications.

**Tasks** 1. Install an Ingress Controller, if one is not already
installed. 2. Deploy two sample applications. 3. Create separate Ingress
rules for each application. 4. Access the applications using different
hostnames. 5. Configure TLS using a Kubernetes TLS Secret. 6. Test
communication between Pods in different namespaces.

**Acceptance criteria** - Both applications are accessible through their
configured hostnames. - HTTPS works with the configured certificate. -
Internal Services do not need NodePort exposure.

### Assignment 6 -- Resource Management and Autoscaling

**Objective:** Manage resource consumption and automatic scaling.

**Tasks** 1. Configure CPU and memory requests. 2. Configure CPU and
memory limits. 3. Install or verify Metrics Server. 4. Create a
Horizontal Pod Autoscaler (HPA). 5. Generate CPU load against the
application. 6. Observe automatic Pod scaling. 7. Configure a
ResourceQuota and LimitRange.

**Acceptance criteria** - HPA scales Pods based on CPU utilization. -
ResourceQuota restricts namespace resource consumption. - Explain the
difference between requests and limits.

### Assignment 7 -- Kubernetes Security and RBAC

**Objective:** Apply least-privilege access and network restrictions.

**Tasks** 1. Create a ServiceAccount. 2. Create a Role and RoleBinding.
3. Allow the ServiceAccount to list and view Pods, but not delete them.
4. Create a separate namespace. 5. Configure a NetworkPolicy. 6.
Restrict communication between selected application Pods. 7. Test
permissions using `kubectl auth can-i`.

**Acceptance criteria** - The ServiceAccount has only the assigned
permissions. - Unauthorized operations are denied. - NetworkPolicy
restricts traffic as intended.

------------------------------------------------------------------------

## Level 3: Advanced Kubernetes and DevOps

### Assignment 8 -- Helm Chart Development

**Objective:** Package and deploy applications using Helm.

**Tasks** 1. Create a Helm chart for a FastAPI application. 2. Create
templates for Deployment and Service. 3. Create a configurable
`values.yaml`. 4. Support configurable replica counts and image tags. 5.
Create environment-specific values files: - `values-dev.yaml` -
`values-staging.yaml` - `values-prod.yaml` 6. Install and upgrade Helm
releases. 7. Perform a rollback to a previous release.

**Acceptance criteria** - The same Helm chart deploys to all three
environments. - Environment-specific configuration is supplied through
values files. - Rollback restores the previous release configuration.

### Assignment 9 -- Kubernetes Troubleshooting

**Objective:** Diagnose and resolve common Kubernetes failures.

Intentionally introduce the following issues in a test namespace and
troubleshoot them.

  Problem               What to investigate
  --------------------- ------------------------------------------------
  CrashLoopBackOff      Container logs, startup command, configuration
  ImagePullBackOff      Image name, tag, registry credentials
  Pending Pod           CPU, memory, PVC, node selectors, taints
  OOMKilled             Memory usage and limits
  Failed mount          PVC, PV, StorageClass, mount path
  Service unavailable   Labels, selectors, endpoints, target ports
  DNS failure           CoreDNS, Service name, namespace
  Node NotReady         Node conditions, kubelet, node resources

**Useful commands**

``` bash
kubectl get pods -A
kubectl describe pod <pod-name> -n <namespace>
kubectl logs <pod-name> -n <namespace>
kubectl logs <pod-name> -n <namespace> --previous
kubectl get events -n <namespace> --sort-by=.metadata.creationTimestamp
kubectl get svc,endpoints -n <namespace>
kubectl get nodes
kubectl describe node <node-name>
```

**Acceptance criteria** - Identify the root cause of each issue. - Apply
a fix and verify recovery. - Document symptoms, investigation commands,
root cause, and resolution.

### Assignment 10 -- CI/CD with Kubernetes

**Objective:** Automate container build and Kubernetes deployment.

**Tasks** 1. Create a Python FastAPI application. 2. Create a
Dockerfile. 3. Create a GitLab CI/CD pipeline. 4. Build and test the
container image. 5. Push the image to a container registry. 6. Deploy
the application to Kubernetes using Helm. 7. Trigger deployment when
code is merged into the deployment branch. 8. Implement a safe rollback
procedure for failed releases.

**Acceptance criteria** - A successful pipeline deploys the
application. - New image versions are deployed through the pipeline. -
Failed deployments can be rolled back. - Registry credentials are stored
securely.

### Assignment 11 -- Monitoring and Logging

**Objective:** Monitor cluster health, application metrics, and logs.

**Tasks** 1. Install Prometheus. 2. Install Grafana. 3. Configure
Kubernetes metrics collection. 4. Monitor node CPU and memory. 5.
Monitor Pod CPU and memory. 6. Create Grafana dashboards. 7. Configure
alerts for high CPU and memory utilization. 8. Collect application logs
using Loki.

**Acceptance criteria** - Dashboards show cluster and workload health. -
Alerts trigger when configured thresholds are exceeded. - Application
logs can be searched and filtered.

------------------------------------------------------------------------

## Level 4: Production-Level Projects

### Assignment 12 -- Kubernetes High Availability

**Objective:** Improve application availability during failures and
maintenance.

**Tasks** 1. Deploy an application with multiple replicas. 2. Configure
readiness and liveness probes. 3. Configure a PodDisruptionBudget. 4.
Configure topology spread constraints or pod anti-affinity. 5. Perform a
node drain in a suitable multi-node lab. 6. Simulate a Pod failure. 7.
Verify application availability and recovery.

**Acceptance criteria** - The application remains available during the
tested Pod failure. - Workloads recover or reschedule as expected. -
Document the effect of node maintenance.

### Assignment 13 -- StatefulSet and Database Management

**Objective:** Understand stateful workloads and persistent identity.

**Tasks** 1. Deploy PostgreSQL using a StatefulSet. 2. Configure a
Headless Service. 3. Configure persistent volumes for database Pods. 4.
Inspect stable Pod names and storage claims. 5. Test Pod deletion and
recreation. 6. Implement database backup and restore. 7. If time
permits, practise database replication using a suitable PostgreSQL
operator or replication setup.

**Acceptance criteria** - Stateful Pods retain stable identities. - Data
survives Pod recreation. - A backup can be restored successfully.

**Note:** Multiple PostgreSQL replicas do not automatically provide
database replication. Use a supported replication design or operator for
that exercise.

### Assignment 14 -- Kubernetes Cluster Upgrade

**Objective:** Practise Kubernetes version upgrade planning and
validation.

**Tasks** 1. Create a disposable multi-node Kubernetes cluster using
kubeadm. 2. Check the current Kubernetes version. 3. Review deprecated
APIs and compatibility notes. 4. Back up important cluster configuration
and data. 5. Upgrade the control plane and worker nodes using the
supported version-skew sequence. 6. Validate workloads and cluster
health. 7. Document issues and recovery considerations.

**Acceptance criteria** - The cluster reaches the target version. -
Nodes become Ready. - Applications and system components are healthy. -
No deprecated API dependencies remain in the manifests.

**Important:** Practise upgrades only in a disposable lab, not on a
production cluster.

### Assignment 15 -- Complete DevOps Capstone Project

**Objective:** Build a production-style Kubernetes delivery and
observability workflow.

**Suggested architecture**

  Tool                Purpose
  ------------------- ---------------------------
  GitLab              Source code and CI/CD
  Docker              Container image creation
  JFrog Artifactory   Container image registry
  Kubernetes          Application orchestration
  Helm                Application deployment
  Prometheus          Metrics collection
  Grafana             Monitoring dashboards
  Loki                Log aggregation

**Tasks** 1. Build a FastAPI application. 2. Containerize the
application. 3. Push images to JFrog Artifactory. 4. Deploy the
application using Helm. 5. Configure autoscaling. 6. Configure RBAC and
NetworkPolicies. 7. Configure persistent storage for the database. 8.
Configure monitoring and logging. 9. Automate deployment through GitLab
CI/CD. 10. Simulate application and infrastructure failures. 11.
Troubleshoot and document the incidents.

**Final deliverables** - Application source code. - Dockerfile. -
Kubernetes YAML manifests. - Helm chart and environment values files. -
GitLab CI/CD pipeline. - Monitoring and logging configuration. -
Architecture diagram. - Deployment and troubleshooting documentation.

------------------------------------------------------------------------

## Suggested 8-Week Schedule

Assuming 1--2 hours of daily practice:

  Week   Assignments   Target
  ------ ------------- ---------------------------------------
  1      1--3          Kubernetes fundamentals
  2      4--5          Application deployment and networking
  3      6--7          Resource management and security
  4      8             Helm
  5      9             Troubleshooting
  6      10--11        CI/CD and monitoring
  7      12--14        Production administration
  8      15            Capstone project

------------------------------------------------------------------------

## Recommended Lab Environments

  -----------------------------------------------------------------------------------------------------------------
  Environment             Best suited for         Documentation
  ----------------------- ----------------------- -----------------------------------------------------------------
  Minikube                Kubernetes fundamentals https://minikube.sigs.k8s.io/docs/start/
                          and local labs          

  Kind                    Multi-node local        https://kind.sigs.k8s.io/
                          clusters and CI testing 

  OpenShift Local         OpenShift and           https://developers.redhat.com/products/openshift-local/overview
                          enterprise Kubernetes   
                          practice                

  Docker Desktop          Local containers and    https://www.docker.com/products/docker-desktop/
                          Kubernetes practice     
  -----------------------------------------------------------------------------------------------------------------

------------------------------------------------------------------------

## How to Complete Each Assignment

For every assignment, maintain a Git repository with this suggested
structure:

``` text
kubernetes-practical-labs/
├── assignment-01-web-application/
│   ├── namespace.yaml
│   ├── deployment.yaml
│   ├── service.yaml
│   └── README.md
├── assignment-02-configmaps-secrets/
│   ├── configmap.yaml
│   ├── secret.yaml
│   ├── deployment.yaml
│   └── README.md
├── assignment-03-persistent-storage/
│   ├── pv.yaml
│   ├── pvc.yaml
│   ├── postgres.yaml
│   └── README.md
└── ...
```

For each assignment, document: 1. **Objective:** What are you trying to
achieve? 2. **Prerequisites:** What tools and resources are required? 3.
**Implementation:** YAML files and commands used. 4. **Validation:** How
did you verify the result? 5. **Troubleshooting:** What issues did you
encounter? 6. **Outcome:** Screenshots, command output, and lessons
learned.

## Recommended Starting Point

Start with **Assignment 1 -- Deploy a Web Application** using Minikube
or Kind. Complete it before moving to the next assignment. After
finishing the Kubernetes labs, repeat the important exercises in
OpenShift.
