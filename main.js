import input from "analiza-sync";
import { bankManager } from "./bank_manager.js";

function main() {
  const manager = bankManager();

  while (true) {
    console.log(`\n===== BANK MENU =====
1. create customer
2. show customers
3. deposit
4. withdraw
5. search customer
6. close account
7. show statistics
8. exit`);
    const choice = input("please choose one of the following options:");

    if (choice === "1") {
      const name = input("enter customer name: ");
      const accountType = input("enter customer account type: ");
      const balanceInp = input("enter customer balance: ");
      const balance = Number(balanceInp);
      console.log("=========================");
      const result = manager.createCustomer(name, accountType, balance);
      if (typeof result === "object" && result !== null) {
        console.log("customer created successfully");
      } else {
        console.log(`error: ${result}`);
      }
      console.log("=========================");
    } else if (choice === "2") {
      console.log(manager.showCustomers());
      console.log("=========================");
    } else if (choice === "3") {
      const idInp = input("enter customer id: ");
      const amountInp = input("enter amount of money you want to deposit: ");
      console.log("=========================");
      const id = Number(idInp);
      const amount = Number(amountInp);

      const result = manager.deposit(id, amount);
      if (!result) {
        console.log("deposit completed successfully");
      } else {
        console.log(`error: ${result}`);
      }
      console.log("=========================");
    } else if (choice === "4") {
      const idInp = input("enter customer id: ");
      const amountInp = input("enter amount of money you want to withdraw: ");
      console.log("=========================");
      const id = Number(idInp);
      const amount = Number(amountInp);

      const result = manager.withDraw(id, amount);
      if (!result) {
        console.log("withdraw completed successfully");
      } else {
        console.log(`error: ${result}`);
      }
      console.log("=========================");
    } else if (choice === "5") {
      let keyword = input("enter keyword to search customer: ");
      console.log("=========================");
      if (!isNaN(keyword)) {
        keyword = Number(keyword);
      }
      const customer = manager.searchCustomer(keyword);
      if (customer) {
        console.log(customer);
      } else {
        console.log("customer not found");
      }

      console.log("=========================");
    } else if (choice === "6") {
      const keyword = input("enter keyword to close customer account: ");
      console.log("=========================");
      if (!isNaN(keyword)) {
        keyword = Number(keyword);
      }
      const result = manager.closeAccount(keyword);
      if (!result) {
        console.log("account closed successfully");
      }
      console.log("=========================");
    } else if (choice === "7") {
      manager.showStatistics();
      console.log("=========================");
    } else if (choice === "8") {
      break;
    }
  }
}

main();
