output "alb_dns_name" {
  description = "DNS do Load Balancer — acesse a aplicacao por aqui"
  value       = module.alb.alb_dns_name
}

output "rds_endpoint" {
  description = "Endpoint do banco de dados Aurora"
  value       = module.rds.cluster_endpoint
}

output "rds_reader_endpoint" {
  description = "Endpoint de leitura do Aurora (replica)"
  value       = module.rds.cluster_reader_endpoint
}

output "vpc_id" {
  description = "ID da VPC criada"
  value       = module.vpc.vpc_id
}
