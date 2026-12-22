export const royal = {
  registrationUrl: "https://app.royalbinary.io/pt-BR/auth/sign-up?ref=mateuslimacarvalho55",
  communityUrl: "https://chat.whatsapp.com/CRQcYpXgPG4JtzzxB9kxad?s=cl&p=a&iam=2",
  investorProfitShare: 0.5,
  companyProfitShare: 0.5,
  withdrawalDays: [1, 15],
  managerCommissionDay: 5,
};

export function canAccessCommunity(openedRegistration: boolean, confirmedRegistration: boolean) {
  return openedRegistration && confirmedRegistration;
}
