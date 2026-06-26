function createCustomerFactory() {
  let customerId = 0;
  const createCustomer = function (fullName, accountType, balance) {
    if (
      fullName === undefined ||
      accountType === undefined ||
      balance === undefined
    ) {
      return "missing info!";
    } else if (!fullName.trim()) {
      return "name is missing!";
    } else if (!["regular", "premium", "student"].includes(accountType)) {
      return "invalid account type!";
    } else if (typeof balance !== "number" || balance < 0) {
      return "invalid balance";
    }
    customerId++;
    return {
      id: customerId,
      fullName,
      accountType,
      balance,
      isActive: true,
    };
  };
  return createCustomer;
}

export function bankManager() {
  const customers = [];

  const createCustomer = createCustomerFactory();

  const menu = {
    createCustomer: function (fullName, accountType, balance) {
      const newCustomer = createCustomer(fullName, accountType, balance);
      if (typeof newCustomer === "object") {
        customers.push(newCustomer);
      }
      return newCustomer;
    },
    showCustomers: function () {
      return customers;
    },

    deposit: function (id, amount) {
      if (amount < 0) {
        return "invalid amount";
      }
      const customer = this.searchCustomer(id);
      if (customer && customer.isActive) {
        customer.balance += amount;
      } else {
        return "account is inactive or missing";
      }
    },
    withDraw: function (id, amount) {
      if (amount < 0) {
        return "invalid amount";
      }
      const customer = this.searchCustomer(id);
      if (!customer || !customer.isActive) {
        return "account is inactive or missing";
      } else if (customer.balance < amount) {
        return "not enough money to withdraw";
      }
      customer.balance -= amount;
    },
    searchCustomer: function (keyword) {
      if (typeof keyword === "string") {
        const customer = customers.find(
          (c) => c.fullName.toLowerCase() === keyword.toLowerCase(),
        );
        return customer;
      } else if (typeof keyword === "number") {
        const customer = customers.find((c) => c.id === keyword);
        if (customer) {
          return customer;
        }
      }
      return null;
    },
    closeAccount: function (keyword) {
      const account = this.searchCustomer(keyword);
      if (account && account.isActive) {
        account.isActive = false;
      }
    },
    totalCustomers: function () {
      return customers.length;
    },
    showStatistics: function () {
      console.log("===== Statistics =====");
      console.log(`total customers: ${this.totalCustomers()}
active accounts: ${this.activeAccounts()}
total money: ${this.totalMoney()}
average balance: ${this.averageBalance()}
highest balance: ${this.highestBalance()}`);
    },
    activeAccounts: function () {
      return customers.filter((c) => c.isActive).length;
    },
    totalMoney: function () {
      if (customers.length === 0) return 0;
      return customers
        .map((c) => c.balance)
        .reduce((acc, current) => acc + current, 0);
    },
    averageBalance: function () {
      if (this.totalCustomers() === 0) {
        return 0;
      }
      const avg = this.totalMoney() / this.totalCustomers();
      return Number(avg.toFixed(2));
    },
    highestBalance: function () {
      if (this.totalCustomers() === 0) {
        return 0;
      }
      return customers
        .map((c) => c.balance)
        .reduce((acc, current) => {
          if (current > acc) {
            acc = current;
          }
          return acc;
        }, 0);
    },
  };
  return menu;
}
