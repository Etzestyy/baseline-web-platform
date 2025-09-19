# Load Balancer Setup

## Overview
Incoming traffic is distributed across multiple backend instances using a cloud provider's load balancer (e.g., AWS ALB).

## Steps
1. Deploy multiple backend EC2 instances.
2. Create an Application Load Balancer (ALB) in AWS.
3. Register backend instances as ALB targets.
4. Configure health checks and routing rules.
5. Update DNS to point to the ALB endpoint.

## Notes
- The ALB automatically distributes traffic and scales with demand.
- Monitor instance health and traffic via AWS console.
- For other providers (e.g., GCP, Azure), follow similar steps.
