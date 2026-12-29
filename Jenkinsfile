pipeline {
    agent any

    parameters {
        choice(
            name: 'PRODUCT_NAME',
            choices: [
                'NONE',
                'ADIDAS ORIGINAL',
                'ZARA COAT 3',
                'iphone 13 pro',
                'Practice T-Shirt',
                'Iphone',
                'API ORDER FIXTURE'
            ],
            description: 'Select a product'
        )

        choice(
            name: 'TEST_SUITE',
            choices: [
                'NONE',
                'ALL',
                'TerminalData.spec.js',
                'Group-Test'
            ],
            description: 'Select a test suite'
        )
    }

    environment {
        CI = 'true'
        PRODUCT_NAME = "${params.PRODUCT_NAME}"
        PLAYWRIGHT_HTML_OPEN = 'never'
        EMAIL_TO = 'suyashpatil01@gmail.com'
    }

    stages {
        stage('Validate Parameters') {
            steps {
                script {
                    if (params.PRODUCT_NAME == 'NONE' &&
                        params.TEST_SUITE == 'NONE') {

                        error('Please select at least one parameter!')
                    }
                }
            }
        }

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
                        sh 'rm -rf allure-results allure-report allure-pdf-report allure-report.zip'
                    } else {
                        bat 'powershell -NoProfile -Command "if (Test-Path allure-results) { Remove-Item -Recurse -Force allure-results }; if (Test-Path allure-report) { Remove-Item -Recurse -Force allure-report }; if (Test-Path allure-pdf-report) { Remove-Item -Recurse -Force allure-pdf-report }; if (Test-Path allure-report.zip) { Remove-Item -Force allure-report.zip }"'
                    }
                }
            }
        }

        stage('Run Playwright tests') {
            steps {
                script {
                    def command = ''

                    if (params.TEST_SUITE == 'ALL') {
                        command = 'npx playwright test'
                    }
                    else if (params.TEST_SUITE == 'TerminalData.spec.js') {
                        command = 'npx playwright test tests/TerminalData.spec.js'
                    }
                    else if (params.TEST_SUITE == 'Group-Test') {
                        command = 'npm run Group-Test'
                    }
                    else if (params.PRODUCT_NAME != 'NONE') {
                        command = 'npx playwright test tests/TerminalData.spec.js'
                    }

                    echo "Running: ${command}"

                    if (isUnix()) {
                        sh command
                    } else {
                        bat command
                    }
                }
            }
        }
    }

    post {
        always {
            script {
                def hasInteractiveReport = false

                if (fileExists('allure-results')) {
                    if (isUnix()) {
                        sh 'npx allure generate allure-results --clean --single-file --output allure-pdf-report'
                        sh 'node scripts/create-allure-pdf.js allure-pdf-report/index.html allure-pdf-report/allure-overview.pdf'
                    } else {
                        bat 'npx allure generate allure-results --clean --single-file --output allure-pdf-report'
                        bat 'node scripts/create-allure-pdf.js allure-pdf-report/index.html allure-pdf-report/allure-overview.pdf'
                    }

                    catchError(
                        buildResult: 'UNSTABLE',
                        stageResult: 'UNSTABLE',
                        catchInterruptions: false,
                        message: 'Allure report publishing failed. Install the Allure Jenkins plugin and configure an Allure 2 tool.'
                    ) {
                        allure includeProperties: false,
                               jdk: '',
                               results: [[path: 'allure-results']]

                        hasInteractiveReport = true
                    }
                }

                if (env.EMAIL_TO != null && !env.EMAIL_TO.trim().isEmpty()) {
                    def hasPdf = fileExists('allure-pdf-report/allure-overview.pdf')

                    emailext(
                        to: env.EMAIL_TO,
                        subject: 'Playwright Testing',
                        body: """
                            <p>Playwright finished with status:
                            <b>${currentBuild.currentResult}</b>.</p>

                            <p>${hasPdf ?
                            'The attached PDF shows the Allure overview and test status counts.' :
                            'The Allure PDF was not generated for this run.'}</p>

                            <p>${hasInteractiveReport ?
                            "<a href='${env.BUILD_URL}allure/'>Open the interactive Allure report</a> to browse test results and details." :
                            'The interactive Allure report was not published for this run.'}</p>
                        """,
                        mimeType: 'text/html',
                        attachmentsPattern: hasPdf ?
                            'allure-pdf-report/allure-overview.pdf' : ''
                    )
                } else {
                    echo 'EMAIL_TO is empty; email was not sent.'
                }
            }

            archiveArtifacts(
                artifacts: 'playwright-report/**, allure-results/**, allure-report/**, allure-pdf-report/**, test-results/**',
                allowEmptyArchive: true
            )
        }
    }
}