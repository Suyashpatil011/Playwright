pipeline {
    agent any

    environment {
        CI = 'true'
        PLAYWRIGHT_HTML_OPEN = 'never'
        EMAIL_TO = 'suyashpatil01@gmail.com'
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
                    def hasHtml = fileExists('allure-pdf-report/index.html')
                    def interactiveReportLink = ''

                    if (hasInteractiveReport) {
                        interactiveReportLink = "<a href='${env.BUILD_URL}allure/'>Open the interactive Allure report</a> to browse test results and details."
                    } else if (hasHtml) {
                        interactiveReportLink = "<a href='${env.BUILD_URL}artifact/allure-pdf-report/index.html'>Open the interactive Allure report</a> to browse test results and details."
                    } else {
                        interactiveReportLink = 'The interactive Allure report was not generated for this run.'
                    }

                    emailext(
                        to: env.EMAIL_TO,
                        subject: 'Playwright Testing',
                        body: """
                            <p>Playwright finished with status:
                            <b>${currentBuild.currentResult}</b>.</p>

                            <p>${hasHtml ?
                            'The attached HTML file is the interactive Allure report. Download it and open it in a browser.' :
                            'The Allure HTML report was not generated for this run.'}</p>

                            <p>${hasPdf ?
                            'The attached PDF shows the Allure overview and test status counts.' :
                            'The Allure PDF was not generated for this run.'}</p>

                            <p>${interactiveReportLink}</p>
                        """,
                        mimeType: 'text/html',
                        attachmentsPattern: hasHtml && hasPdf ?
                            'allure-pdf-report/index.html,allure-pdf-report/allure-overview.pdf' :
                            hasHtml ? 'allure-pdf-report/index.html' :
                            hasPdf ? 'allure-pdf-report/allure-overview.pdf' : ''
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