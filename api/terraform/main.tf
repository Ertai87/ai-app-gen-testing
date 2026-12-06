terraform {
  required_version = ">= 1.5.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = ">= 5.0, < 7.0"
    }
  }
}

variable "aws_region" {
  description = "AWS region where the User table will be created."
  type        = string
  default     = "us-east-2"
}

provider "aws" {
  region = var.aws_region
}

resource "aws_dynamodb_table" "user" {
  name           = "User"
  billing_mode   = "PROVISIONED"
  read_capacity  = 1
  write_capacity = 1
  hash_key       = "account_id"

  attribute {
    name = "account_id"
    type = "S"
  }
}
