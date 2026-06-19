variable "project_name"     { type = string }
variable "vpc_id"           { type = string }
variable "public_subnet_ids" { type = list(string) }

output "alb_sg_id"        { value = aws_security_group.alb.id }
output "alb_dns_name"     { value = aws_lb.main.dns_name }
output "target_group_arn" { value = aws_lb_target_group.main.arn }
