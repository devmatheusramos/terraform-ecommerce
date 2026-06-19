variable "project_name"       { type = string }
variable "vpc_id"             { type = string }
variable "private_subnet_ids" { type = list(string) }
variable "ec2_sg_id"          { type = string }
variable "db_name"            { type = string }
variable "db_username"        { type = string }
variable "db_password"        { type = string, sensitive = true }

output "cluster_endpoint"        { value = aws_rds_cluster.main.endpoint }
output "cluster_reader_endpoint" { value = aws_rds_cluster.main.reader_endpoint }
