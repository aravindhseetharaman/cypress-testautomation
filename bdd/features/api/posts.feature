@api
Feature: Posts API

  As a tester
  I want to call the posts API directly
  So that I can check the response without using a browser

  @smoke
  Scenario: Get one post
    When I request post number 1
    Then the response status should be 200
    And the post should have the fields "userId, id, title, body"

  Scenario: Get a post that does not exist
    When I request post number 99999
    Then the response status should be 404

  @smoke
  
  Scenario: Get post number 2
    When I request post number 2
    Then the response status should be 200
    And the post should have the fields "userId, id, title, body"

    


