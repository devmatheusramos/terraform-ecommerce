variable "project_name"       { type = string }
variable "vpc_id"             { type = string }
variable "private_subnet_ids" { type = list(string) }
variable "alb_sg_id"          { type = string }
variable "target_group_arn"   { type = string }
variable "iam_profile_name"   { type = string }
variable "instance_type"      { type = string }
variable "min_size"           { type = number }
variable "max_size"           { type = number }

output "ec2_sg_id" { value = aws_security_group.ec2.id }
