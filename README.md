# Arquitetura AWS — E-commerce Alta Disponibilidade

> Infraestrutura como código (IaC) com Terraform para uma plataforma de e-commerce em AWS com alta disponibilidade, escalabilidade automática e recuperação de desastres.

**Autor:** Matheus Keeven da Silva Ramos  
**Bootcamp:** Arquiteto de Soluções — Junho 2026

---

## Visão Geral

Este repositório contém o código Terraform que provisiona uma arquitetura de e-commerce na AWS capaz de:

- Sustentar operação **24/7** com failover automático
- Escalar de **3 a 6 instâncias EC2** conforme a demanda
- Sobreviver à falha de uma **zona de disponibilidade inteira** sem interrupção
- Recuperar o banco de dados em **menos de 30 segundos** em caso de falha

---

## Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                    INTERNET / USUÁRIOS                       │
└───────────────────────────┬─────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                   SEGURANÇA + CDN                           │
│                                                             │
│   Route 53 ──────► CloudFront ──────► WAF + ALB            │
│   (DNS + failover)  (CDN global)      (firewall + LB)      │
└───────────────────────────┬─────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                   REDE PRIVADA (VPC)                        │
│                                                             │
│   ┌─── AZ-1 (us-east-1a) ───┐  ┌─── AZ-2 (us-east-1b) ───┐│
│   │   NAT Gateway           │  │   NAT Gateway            ││
│   │   EC2 Linux (1-3 inst.) │  │   EC2 Linux (1-3 inst.)  ││
│   │   Security Group        │  │   Security Group         ││
│   │   Porta 80/443 via ALB  │  │   Porta 80/443 via ALB   ││
│   └─────────────────────────┘  └──────────────────────────┘│
│              min 3 / max 6 instâncias (Auto Scaling)        │
└───────────────────────────┬─────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                   BANCO DE DADOS (Multi-AZ)                 │
│                                                             │
│   RDS Aurora Primário ──réplica──► RDS Aurora Réplica      │
│   MySQL — AZ-1 (escrita)           MySQL — AZ-2 (leitura)  │
│                                                             │
│   Redis Cache (ElastiCache)                                 │
└───────────────────────────┬─────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                   SERVIÇOS GERENCIADOS                      │
│                                                             │
│   IAM Roles        CloudWatch       S3          AWS Backup  │
│   (acesso DB)      (logs+alertas)   (assets)    (snapshots) │
└─────────────────────────────────────────────────────────────┘
```

---

## Requisitos Atendidos

| Requisito | Solução |
|---|---|
| Múltiplas zonas de disponibilidade | AZ-1 (us-east-1a) e AZ-2 (us-east-1b) |
| Balanceamento de carga | Application Load Balancer |
| Escalonamento automático (min 3, max 6) | Auto Scaling Group com políticas de CPU |
| Instâncias Linux | EC2 com Amazon Linux 2 |
| Banco de dados gerenciado (PaaS) | RDS Aurora MySQL Multi-AZ |
| Controle de acesso IAM | IAM Role com permissão de leitura e escrita no Aurora |
| Recuperação de desastres | AWS Backup + failover Aurora em < 30s |
| Monitoramento | CloudWatch com alarmes de CPU, latência e erros |

---

## Estrutura do Repositório

```
terraform-ecommerce/
├── main.tf              # Orquestra todos os módulos
├── variables.tf         # Variáveis globais e defaults
├── outputs.tf           # DNS do ALB e endpoints do banco após deploy
└── modules/
    ├── vpc/             # VPC, subnets, NAT Gateway, route tables
    ├── alb/             # Load Balancer, Security Group, Target Group
    ├── ec2/             # Launch Template, Auto Scaling Group, alarmes CloudWatch
    ├── rds/             # Aurora MySQL Multi-AZ (primário + réplica)
    └── iam/             # IAM Role e Instance Profile para as EC2
```

---

## Pré-requisitos

- [Terraform](https://developer.hashicorp.com/terraform/install) >= 1.5.0
- [AWS CLI](https://aws.amazon.com/cli/) instalado e configurado
- Conta AWS com permissões para EC2, RDS, VPC, IAM e CloudWatch

---

## Como usar

**1. Clone o repositório**
```bash
git clone https://github.com/seu-usuario/terraform-ecommerce-aws
cd terraform-ecommerce-aws
```

**2. Configure a senha do banco**
```bash
export TF_VAR_db_password="sua-senha-aqui"
```

**3. Inicialize o Terraform**
```bash
terraform init
```

**4. Visualize o plano de execução**
```bash
terraform plan
```

**5. Provisione a infraestrutura**
```bash
terraform apply
```

**6. Acesse a aplicação**

Após o `apply`, o output `alb_dns_name` exibe o endereço do Load Balancer.

```
Outputs:
alb_dns_name = "ecommerce-alb-123456.us-east-1.elb.amazonaws.com"
```

**7. Destrua quando não precisar mais**
```bash
terraform destroy
```

---

## Variáveis

| Variável | Default | Descrição |
|---|---|---|
| `aws_region` | `us-east-1` | Região AWS |
| `project_name` | `ecommerce` | Prefixo de todos os recursos |
| `instance_type` | `t3.micro` | Tipo da instância EC2 |
| `asg_min_size` | `3` | Mínimo de instâncias |
| `asg_max_size` | `6` | Máximo de instâncias |
| `db_name` | `ecommercedb` | Nome do banco de dados |
| `db_username` | `admin` | Usuário do banco |
| `db_password` | — | Senha do banco (obrigatório) |

---

## Decisões de Arquitetura

| Decisão | Justificativa |
|---|---|
| Aurora em vez de RDS MySQL padrão | Failover automático em < 30s e throughput 5x maior |
| ALB em vez de NLB | Roteamento por path — facilita evolução para microsserviços |
| 2 AZs em vez de 3 | Atende SLA de 99,99% com custo menor |
| Sub-redes privadas para EC2 | Elimina vetor de ataque direto às instâncias |
| Redis para cache | Reduz chamadas ao banco em consultas repetitivas |

---

## Cenários de Falha

| Falha | Recuperação | Tempo |
|---|---|---|
| EC2 para de responder | Auto Scaling sobe nova instância | < 3 min |
| AZ inteira cai | Tráfego vai para a AZ sobrevivente | < 1 min |
| Banco primário falha | Aurora promove réplica automaticamente | < 30 seg |
| Pico de tráfego (CPU > 70%) | Auto Scaling adiciona instâncias | < 3 min |
| Corrupção de dados | Restauração via AWS Backup point-in-time | < 1 hora |

---

## Autor

**Matheus Keeven da Silva Ramos**  
Bootcamp Arquiteto de Soluções — Junho 2026
