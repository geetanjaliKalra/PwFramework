# Playwright E2E Framework Configuration
# Jenkins Pipeline Configuration

pipeline {
    agent any

    environment {
        BASE_URL = 'https://practice.expandtesting.com'
        NODE_VERSION = '18'
    }

    options {
        timeout(time: 60, unit: 'MINUTES')
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {
        stage('Setup') {
            steps {
                echo 'Setting up Node.js environment...'
                sh 'node --version'
                sh 'npm --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing project dependencies...'
                sh 'npm ci'
                sh 'npx playwright install --with-deps'
            }
        }

        stage('Run Tests - Chrome') {
            steps {
                echo 'Running tests on Chrome...'
                sh 'npm run test:chrome'
            }
        }

        stage('Run Tests - Firefox') {
            steps {
                echo 'Running tests on Firefox...'
                sh 'npm run test:firefox'
            }
        }

        stage('Run Tests - WebKit') {
            steps {
                echo 'Running tests on WebKit...'
                sh 'npm run test:webkit'
            }
        }
    }

    post {
        always {
            echo 'Publishing test results...'
            junit 'test-results/junit.xml'
            publishHTML([
                reportDir: 'test-results/html-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Test Report'
            ])
            archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true
        }
        success {
            echo 'All tests passed!'
        }
        failure {
            echo 'Tests failed!'
        }
    }
}
