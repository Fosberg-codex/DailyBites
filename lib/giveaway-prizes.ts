export type GiveawayPrize = {
  id: string;
  label: string;
  detail: string;
  color: string;
};

export const giveawayPrizes: GiveawayPrize[] = [
  {
    id: "drink",
    label: "Free Drink",
    detail: "Claim a free soft drink with your next order. Call us to redeem.",
    color: "#29562c",
  },
  {
    id: "ten-off",
    label: "10% Off",
    detail: "Enjoy 10% off your next DailyBites order. Mention this prize when you call.",
    color: "#cb0a0a",
  },
  {
    id: "fries",
    label: "Free Fries",
    detail: "Score a free Cheese Loaded Fries with any main. Call to claim.",
    color: "#782922",
  },
  {
    id: "try-again",
    label: "Try Again",
    detail: "So close! Close and spin once more for another shot.",
    color: "#922423",
  },
  {
    id: "wings",
    label: "Free Wings",
    detail: "Win Wings Regular (6pcs) free with your order. Call us to redeem.",
    color: "#29562c",
  },
  {
    id: "fifteen-off",
    label: "15% Off",
    detail: "Launch special — 15% off your next meal. Quote this when you call.",
    color: "#cb0a0a",
  },
];
