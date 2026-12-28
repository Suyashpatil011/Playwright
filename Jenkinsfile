pipeline {
    agent any

    parameters {
        choice(
            name: 'PRODUCT_NAME',
            choices: [
                'ADIDAS ORIGINAL',
                'ZARA COAT 3',
                'iphone 13 pro',
                'Practice T-Shirt',
                'Iphone',
                'API ORDER FIXTURE'
            ],
            description: 'Product selected by TerminalData.spec.js'
        )
    }

    environment {
        CI = 'true'
        PRODUCT_NAME = "${params.PRODUCT_NAME}"
        PLAYWRIGHT_HTML_OPEN = 'never'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'node --version'
                        sh 'npm ci'
                        sh 'npx playwright install chromium'
                    } else {
                        bat 'node --version'
                        bat 'npm ci'
                        bat 'npx playwright install chromium'
                    }
                }
            }
        }

        stage('Run Playwright tests') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npx playwright test'
                    } else {
                        bat 'npx playwright test'
                    }
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
        }
    }
}
