provider "aws" {
  region = "us-east-1"
}

resource "aws_instance" "backend" {
  ami           = "ami-0c94855ba95c71c99" # Amazon Linux 2
  instance_type = "t3.micro"
  tags = {
    Name = "baseline-backend"
  }
}

resource "aws_db_instance" "postgres" {
  allocated_storage    = 20
  engine               = "postgres"
  engine_version       = "14.5"
  instance_class       = "db.t3.micro"
  name                 = "baseline"
  username             = "postgres"
  password             = "postgrespassword"
  skip_final_snapshot  = true
  publicly_accessible  = true
  tags = {
    Name = "baseline-db"
  }
}

resource "aws_s3_bucket" "frontend" {
  bucket = "baseline-frontend-bucket"
  acl    = "public-read"
  tags = {
    Name = "baseline-frontend"
  }
}
