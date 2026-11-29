export const accounts = [
  { name: 'Alice', balance: 5000, ciphertext: 'C₁' },
  { name: 'Bob', balance: 3000, ciphertext: 'C₂' },
  { name: 'Charlie', balance: 8000, ciphertext: 'C₃' },
] as const;

export const transfer = { from: accounts[0], to: accounts[1], amount: 1200 } as const;
export const audit = { holders: 5, required: 3, participants: [1, 3, 5] } as const;
export const units = new Intl.NumberFormat('en-US');
