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
        EMAIL_TO = 'suyashpatil01@gmail.com'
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
                        sh 'rm -f test-results/junit.xml test-results/playwright-summary.txt'
                    } else {
                        bat 'powershell -NoProfile -Command "if (Test-Path allure-results) { Remove-Item -Recurse -Force allure-results }; if (Test-Path allure-report) { Remove-Item -Recurse -Force allure-report }; if (Test-Path allure-report.zip) { Remove-Item -Force allure-report.zip }; if (Test-Path test-results/junit.xml) { Remove-Item -Force test-results/junit.xml }; if (Test-Path test-results/playwright-summary.txt) { Remove-Item -Force test-results/playwright-summary.txt }"'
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
                    } else {
                        bat 'npx allure generate allure-results --clean --output allure-report'
                    }
                }

                if (fileExists('test-results/junit.xml')) {
                    if (isUnix()) {
                        sh 'node scripts/create-playwright-summary.js'
                    } else {
                        bat 'node scripts/create-playwright-summary.js'
                    }
                }

                if (env.EMAIL_TO != null && !env.EMAIL_TO.trim().isEmpty()) {
                    def hasSummary = fileExists('test-results/playwright-summary.txt')
                    emailext(
                        to: env.EMAIL_TO,
                        subject: 'Playwright Testing',
                        body: """<p>Playwright finished with status: <b>${currentBuild.currentResult}</b>.</p>
                                 <p>${hasSummary ? 'The attached text report shows total, passed, failed, and skipped test cases.' : 'The test summary was not generated for this run.'}</p>
                                 <p>The full Allure report is archived with this build: <a href="${env.BUILD_URL}">Open Jenkins build</a>.</p>""",
                        mimeType: 'text/html',
                        attachmentsPattern: hasSummary ? 'test-results/playwright-summary.txt' : ''
                    )
                } else {
                    echo 'EMAIL_TO is empty; email was not sent.'
                }
            }

            archiveArtifacts artifacts: 'playwright-report/**, allure-results/**, allure-report/**, test-results/**', allowEmptyArchive: true
        }
    }
}
