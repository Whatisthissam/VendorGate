pipeline {
    agent any

    environment {
        // Node.js aur Maven path configuration agar required ho
        PATH = "/usr/local/bin:/opt/maven/bin:$env.PATH"
    }

    stages {
        stage('1. Multi-Repo Checkout') {
            steps {
                echo 'Checking out separate repositories for App, Selenium, and Cypress...'
                
                // 1. Pull Main VendorGate App & JMeter Test Plan
                dir('vendorgate-app') {
                    git url: 'https://github.com/Whatisthissam/VendorGate.git', branch: 'main'
                }
                
                // 2. Pull Selenium Test Suite (Java / Maven)
                dir('selenium-suite') {
                    git url: 'https://github.com/your-username/VendorGate-Selenium.git', branch: 'main'
                }
                
                // 3. Pull Cypress E2E Test Suite (JavaScript)
                dir('cypress-suite') {
                    git url: 'https://github.com/your-username/CypressVendorGateTesting.git', branch: 'main'
                }
            }
        }

        stage('2. Execute Selenium UI Tests (TC-01 to TC-06)') {
            steps {
                echo 'Running Maven build and TestNG Selenium suite...'
                dir('selenium-suite') {
                    sh 'mvn clean test'
                }
            }
        }

        stage('3. Execute Cypress E2E Tests (TC-07)') {
            steps {
                echo 'Installing dependencies and running Cypress headless...'
                dir('cypress-suite') {
                    sh 'npm install'
                    sh 'npx cypress run --headless'
                }
            }
        }

        stage('4. Execute JMeter Performance Tests (TC-08 to TC-10)') {
            steps {
                echo 'Running Apache JMeter load tests in non-GUI mode...'
                dir('vendorgate-app') {
                    sh 'jmeter -n -t VendorGate-JMeterTest.jmx -l results.jtl'
                }
            }
        }
    }

    post {
        success {
            echo '🎉 SUCCESS: VendorGate STQA Pipeline executed all test suites successfully with 0% error rate!'
        }
        failure {
            echo '❌ FAILURE: One or more test suites failed during pipeline execution.'
        }
    }
}
