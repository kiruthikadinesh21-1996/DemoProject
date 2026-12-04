Feature: Login Feature

Scenario: Validate the login page with valid username and password
Given I am on login page
When I should enter username and password
And I click the login button
Then It should navigated to Homepage


Scenario: Validate the login page with invalid username and password
Given I am on login page
When I enter invalid username and password
And I click the login button
Then It should show an invalid credentials error







