@ui
Feature:Logout

As a loggedin user
I want to Logout
so that nobody else can use my account.

Background:
Given I am logged in

@smoke
Scenario:Log out returs to login page
When I Logout
Then I should be on the login page
And I should see the message  "You logged out"

