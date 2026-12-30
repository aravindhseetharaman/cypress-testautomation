@ui
Feature:Practice Login

Scenario: Valid user can login
    Given I open the login page
    When I signin as "tomsmith" with password "SuperSecretPassword!"
    Then I should land on the secure page

Scenario: Wrong Password is Rejected
    Given I open the login page
    When I signin as "tomsmith" with password "wrong"
    Then I should see the error "Your password is invalid"

Scenario: Choose from a drop down
    Given I open the drop down page 
    When I choose "Option 2"
    Then the selected value should be "2"

