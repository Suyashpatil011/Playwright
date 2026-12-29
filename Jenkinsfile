pipeline {
    agent any

    environment {
        CI = 'true'
        PLAYWRIGHT_HTML_OPEN = 'never'
        REPORT_EMAIL_TO = 'suyashpatil01@gmail.com'
    }

    stages {
        stage('Validate Parameters') {
            steps {
                script {
                    def runType = params.RUN_TYPE?.toString()?.trim()
                    def runSelection = params.RUN_SELECTION?.toString()?.trim()
                    def productName = params.PRODUCT_NAME?.toString()?.trim()
                    def testSuite = params.TEST_SUITE?.toString()?.trim()

                    if (runType) {
                        if (!(runType in ['Product', 'Test Suite'])) {
                            error("Unsupported RUN_TYPE: ${runType}")
                        }
                        if (!runSelection || runSelection == 'NONE') {
                            error('Please select a RUN_SELECTION!')
                        }
                        if (runType == 'Product') {
                            env.PRODUCT_NAME = runSelection
                        }
                    } else {
                        if ((!productName || productName == 'NONE') &&
                            (!testSuite || testSuite == 'NONE')) {
                            error('Please select a product or test suite!')
                        }
                        if (productName && productName != 'NONE') {
                            env.PRODUCT_NAME = productName
                        }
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
                    def runType = params.RUN_TYPE?.toString()?.trim()
                    def runSelection = params.RUN_SELECTION?.toString()?.trim()
                    def productName = params.PRODUCT_NAME?.toString()?.trim()
                    def testSuite = params.TEST_SUITE?.toString()?.trim()

                    if (runType == 'Product') {
                        command = 'npx playwright test tests/TerminalData.spec.js'
                    } else if (runType == 'Test Suite') {
                        if (runSelection == 'ALL') {
                            command = 'npx playwright test'
                        } else if (runSelection == 'TerminalData.spec.js') {
                            command = 'npx playwright test tests/TerminalData.spec.js'
                        } else if (runSelection == 'Group-Test') {
                            command = 'npm run Group-Test'
                        }
                    } else if (testSuite == 'ALL') {
                        command = 'npx playwright test'
                    } else if (testSuite == 'TerminalData.spec.js') {
                        command = 'npx playwright test tests/TerminalData.spec.js'
                    } else if (testSuite == 'Group-Test') {
                        command = 'npm run Group-Test'
                    } else if (productName && productName != 'NONE') {
                        command = 'npx playwright test tests/TerminalData.spec.js'
                    }

                    if (!command) {
                        error("Unsupported selection: ${runSelection ?: testSuite}")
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
                if (fileExists('allure-results')) {
                    if (isUnix()) {
                        sh 'npx allure generate allure-results --clean --single-file --output allure-pdf-report'
                        sh 'jar cf allure-report.zip -C allure-pdf-report index.html'
                    } else {
                        bat 'npx allure generate allure-results --clean --single-file --output allure-pdf-report'
                        bat 'jar cf allure-report.zip -C allure-pdf-report index.html'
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
                    }
                }

                def reportRecipient = params.REPORT_EMAIL_TO?.toString()?.trim()
                if (!reportRecipient) {
                    reportRecipient = env.REPORT_EMAIL_TO?.toString()?.trim()
                }

                if (reportRecipient) {
                    def hasReportZip = fileExists('allure-report.zip')

                    emailext(
                        to: reportRecipient,
                        subject: 'Playwright Testing',
                        body: """
                            <p>Playwright finished with status:
                            <b>${currentBuild.currentResult}</b>.</p>

                            <p>${hasReportZip ?
                            'The attached ZIP contains the interactive Allure report. Download and extract it, then open index.html in Chrome or Edge to use the report menus. Email previews do not run the report scripts.' :
                            'The interactive Allure report ZIP was not generated for this run.'}</p>
                        """,
                        mimeType: 'text/html',
                        attachmentsPattern: hasReportZip ? 'allure-report.zip' : ''
                    )
                } else {
                    echo 'REPORT_EMAIL_TO is empty; report email was not sent.'
                }
            }

            archiveArtifacts(
                artifacts: 'playwright-report/**, allure-results/**, allure-report/**, allure-pdf-report/**, allure-report.zip, test-results/**',
                allowEmptyArchive: true
            )
        }
    }
}