pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Environment Check') {
            steps {
                sh 'node --version'
                sh '/usr/bin/npm --version'
                sh 'docker --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh '/usr/bin/npm ci'
            }
        }

        stage('Automated Tests') {
            steps {
                sh 'node --test'
            }
        }

        stage('Security Audit') {
            steps {
                sh '/usr/bin/npm audit'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t africanbeast/mukwiye-boris-2026:latest .'
            }
        }
    }
}
