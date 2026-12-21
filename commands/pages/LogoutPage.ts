import { Given,When,Then} from "@badeball/cypress-cucumber-preprocessor";
import { loginPage } from "./LoginPage";
import { securePage } from "./SecurePage";
import { assertUrlContains}from "../assertions/common";
import { PATHS } from "../../constants/urls";
import { VALID_USER } from "../../testdata/users";


Given("I am logged in",()=>{
loginPage.open();
loginPage.login (VALID_USER);
securePage.assertIsOpen;
});

When("I log out", ()=>{
    securePage.logout();
});

Then ("I should be on the loginpage",()=>{
    assertUrlContains(PATHS.login);
});