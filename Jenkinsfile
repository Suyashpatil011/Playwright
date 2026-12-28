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
        string(
            name: 'EMAIL_TO',
            defaultValue: 'suyashpatil01@gmail.com',
            description: 'Email address that should receive the Allure report ZIP'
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

        stage('Validate email recipient') {
            steps {
                script {
                    if (params.EMAIL_TO == null || params.EMAIL_TO.trim().isEmpty()) {
                        error('Enter EMAIL_TO with Build with Parameters to receive the Allure report.')
                    }
                }
            }
        }

        stage('Install dependencies') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'node --version'
                        sh 'java -version'
                        sh 'npm ci'
                        sh 'npx playwright install chromium'
                    } else {
                        bat 'node --version'
                        bat 'java -version'
                        bat 'npm ci'
                        bat 'npx playwright install chromium'
                    }
                }
            }
        }

        stage('Clean previous Allure output') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'rm -rf allure-results allure-report allure-report.zip'
                    } else {
                        bat 'powershell -NoProfile -Command "Remove-Item -LiteralPath allure-results,allure-report,allure-report.zip -Recurse -Force -ErrorAction SilentlyContinue"'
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
            script {
                if (fileExists('allure-results')) {
                    if (isUnix()) {
                        sh 'npx allure generate allure-results --clean --output allure-report'
                        sh 'zip -r -q allure-report.zip allure-report'
                    } else {
                        bat 'npx allure generate allure-results --clean --output allure-report'
                        bat 'powershell -NoProfile -Command "Compress-Archive -Path allure-report\\* -DestinationPath allure-report.zip -Force"'
                    }
                }

                if (env.EMAIL_TO != null && !env.EMAIL_TO.trim().isEmpty()) {
                    emailext(
                        to: env.EMAIL_TO,
                        subject: "Playwright ${currentBuild.currentResult}: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                        body: """<p>Playwright finished with status: <b>${currentBuild.currentResult}</b>.</p>
                                 <p>Allure report ZIP is attached when test results were generated.</p>
                                 <p><a href="${env.BUILD_URL}">Open Jenkins build</a></p>""",
                        mimeType: 'text/html',
                        attachmentsPattern: 'allure-report.zip'
                    )
                } else {
                    echo 'EMAIL_TO is empty; email was not sent. Enter a recipient in Build with Parameters.'
                }
            }

            archiveArtifacts artifacts: 'playwright-report/**, allure-results/**, allure-report/**, allure-report.zip, test-results/**', allowEmptyArchive: true
        }
    }
}
