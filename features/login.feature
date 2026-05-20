Feature: User Login

  Scenario: Successful login with valid credentials
    Given I navigate to the home page
    When I log in with valid credentials
    Then I should see the dashboard
