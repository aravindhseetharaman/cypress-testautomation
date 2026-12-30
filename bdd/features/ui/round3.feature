@ui
Feature:Login Test
Scenario: User is allowed to login by providing valid credentials
Given the user is in the login page
When the user provides the valid username as "tomsmith" and password as "SuperSecretPassword!"
Then the user lands in to home page