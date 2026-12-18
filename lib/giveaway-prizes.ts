export type GiveawayPrize = {
  id: string;
  label: string;
  /** Shown once the counter confirms the ticket. */
  detail: string;
  color: string;
};

export const giveawayPrizes: GiveawayPrize[] = [
  {
    id: "coke-300",
    label: "Coke 300ml",
    detail: "Please wait a few minutes while we get your free Coke 300ml ready.",
    color: "#29562c",
  },
  {
    id: "fried-rice-10-off",
    label: "GHS 10 Off Fried Rice",
    detail: "Your GHS 10 discount will be taken off your fried rice order.",
    color: "#cb0a0a",
  },
  {
    id: "doughnuts",
    label: "Doughnuts",
    detail: "Please wait a few minutes while we get your free doughnuts ready.",
    color: "#29562c",
  },
  {
    id: "jollof-5-off",
    label: "GHS 5 Off Jollof",
    detail: "Your GHS 5 discount will be taken off your jollof order.",
    color: "#782922",
  },
  {
    id: "t-shirt",
    label: "T-Shirt",
    detail: "Please wait a few minutes while we get your DailyBites T-shirt.",
    color: "#29562c",
  },
  {
    id: "burger-10-off",
    label: "GHS 10 Off Burger",
    detail: "Your GHS 10 discount will be taken off your burger order.",
    color: "#cb0a0a",
  },
  {
    id: "burger-small",
    label: "Burger Small",
    detail: "Please wait a few minutes while we prepare your free small burger.",
    color: "#29562c",
  },
  {
    id: "fosman-small-20-off",
    label: "GHS 20 Off Fosman Pizza Small",
    detail: "Your GHS 20 discount will be taken off your Fosman All in 1 Pizza (Small).",
    color: "#782922",
  },
  {
    id: "pizza-slice",
    label: "Pizza Slice",
    detail: "Please wait a few minutes while we prepare your free pizza slice.",
    color: "#29562c",
  },
  {
    id: "burger-small-coke",
    label: "Burger Small + Coke",
    detail: "Please wait a few minutes while we prepare your free small burger and Coke.",
    color: "#cb0a0a",
  },
];
