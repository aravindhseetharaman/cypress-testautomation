@ui
Feature: Login

  As a registered user
  I want to log in to the web application
  So that I can reach the secure area

  Background:
    Given I am on the login page

  @smoke
  Scenario: Successful login
    When I log in with valid credentials
    Then I should see the secure area
    And I should see the message "You logged into a secure area!"

  Scenario: Login fails with a wrong password
    When I log in with a wrong password
    Then I should stay on the login page
    And I should see the message "Your password is invalid!"

  Scenario Outline: Login fails for different bad users
    When I log in with username "<username>" and password "<password>"
    Then I should see the message "<message>"

    Examples:
      | username | password             | message                  |
      | nobody   | SuperSecretPassword! | Your username is invalid! |
      | tomsmith | wrong                | Your password is invalid! |
