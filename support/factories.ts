export type Credentials = {
  username: string;
  password: string;
};

const demoPassword = 'secret_sauce';

export const UserFactory = {
  standard(): Credentials {
    return { username: 'standard_user', password: demoPassword };
  },
  lockedOut(): Credentials {
    return { username: 'locked_out_user', password: demoPassword };
  },
};

export type Product = {
  name: string;
};

export const ProductFactory = {
  backpack(): Product {
    return { name: 'Sauce Labs Backpack' };
  },
};

export type SortOption = {
  label: string;
  value: string;
};

export const SortFactory = {
  priceLowToHigh(): SortOption {
    return { label: 'Price (low to high)', value: 'lohi' };
  },
};

export type Buyer = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export const BuyerFactory = {
  create(overrides: Partial<Buyer> = {}): Buyer {
    return {
      firstName: 'Ada',
      lastName: 'Lovelace',
      postalCode: '94016',
      ...overrides,
    };
  },
};
