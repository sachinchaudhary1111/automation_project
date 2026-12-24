
pipeline {
    agent any

    environment {
        BASEURL = 'https://www.automationexercise.com'
        EMAIL = 'sachinchaudharyror@gmail.com'

        PASSWORD = credentials('automation_secret_pass')

        CARD_NAME = 'Sachin Chaudhary'
        CARD_NUMBER = '4111111111111111'
        CARD_CVC = '123'
        CARD_MONTH = '12'
        CARD_YEAR = '2029'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Getting project from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'node -v'
                bat 'npm -v'
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                bat 'npx playwright test --project=webkit'
            }
        }
    }

    post {
        always {
            script {
                node {
                    echo 'Publishing Playwright Report'

                    publishHTML(target: [
                        allowMissing: true,
                        alwaysLinkToLastBuild: true,
                        keepAll: true,
                        reportDir: 'playwright-report',
                        reportFiles: 'index.html',
                        reportName: 'Playwright Report'
                    ])

                    archiveArtifacts(
                        artifacts: 'playwright-report/**, test-results/**',
                        allowEmptyArchive: true
                    )
                }
            }
        }
    }
}
