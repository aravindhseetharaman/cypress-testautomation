Feature: Repeat Login
Scenario: Providing valid details in the signin page takes to landing page
Given user visit the signin page
When user enters the valid username as "tomsmith" and password as "SuperSecretPassword!"
Then user reaches the login screen