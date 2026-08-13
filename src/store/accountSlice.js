import { createSlice } from "@reduxjs/toolkit";

// Initial table data
const initialAccounts = [
  {
    id: 1,
    name: "Freda",
    email: "freda@abc.com",
    phone: "9867657090",
    website: "https://freda.com",
    industry: "Real Estate",
    status: "Active",
    remark: "Priority account",
  },
  {
    id: 2,
    name: "Ayesha",
    email: "ayesha@xyz.com",
    phone: "9897110002",
    website: "https://ayesha.com",
    industry: "Finance",
    status: "Inactive",
    remark: "Follow up next week",
  },
  {
    id: 3,
    name: "Dak",
    email: "dak@reference.com",
    phone: "9810311652",
    website: "https://dak.io",
    industry: "Hospitality",
    status: "Active",
    remark: "Needs onboarding",
  },
  {
  id: 4,
  name: "Kori",
  email: "kori@adventure.com",
  phone: "9830250100",
  website: "https://kori.com",
  industry: "Education",
  status: "Active",
  remark: "Important account",
},
{
  id: 5,
  name: "Heal",
  email: "heal@sunset.com",
  phone: "9868233025",
  website: "https://heal.net",
  industry: "Healthcare",
  status: "Inactive",
  remark: "Waiting for response",
},
{
  id: 6,
  name: "Sharon",
  email: "sharon@digital.com",
  phone: "9833685001",
  website: "https://sharon.com",
  industry: "Automotive",
  status: "Active",
  remark: "Quick follow-up",
},
{
  id: 7,
  name: "Hedge",
  email: "hedge@bright.com",
  phone: "9895609900",
  website: "https://hedge.com",
  industry: "Financial Services",
  status: "Active",
  remark: "High-value account",
},
{
  id: 8,
  name: "Huda",
  email: "huda@network.com",
  phone: "9876490001",
  website: "https://huda.io",
  industry: "Packaging",
  status: "Active",
  remark: "Discuss proposal",
},
{
  id: 9,
  name: "Sian",
  email: "sian@creative.com",
  phone: "9826457008",
  website: "https://sian.com",
  industry: "Media",
  status: "Inactive",
  remark: "Email campaign",
},
{
  id: 10,
  name: "Jana",
  email: "jana@global.com",
  phone: "4222098888",
  website: "https://jana.jp",
  industry: "Technology",
  status: "Active",
  remark: "New account",
},
{
  id: 11,
  name: "Rahul",
  email: "rahul@orbit.com",
  phone: "9811122233",
  website: "https://orbit.com",
  industry: "Logistics",
  status: "Active",
  remark: "Contract review",
},
{
  id: 12,
  name: "Neha",
  email: "neha@prime.com",
  phone: "9822233445",
  website: "https://prime.com",
  industry: "Retail",
  status: "Active",
  remark: "Demo scheduled",
},
];

const accountSlice = createSlice({
  name: "accounts",

  initialState: initialAccounts,

  reducers: {
    addAccount: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addAccount } = accountSlice.actions;

export default accountSlice.reducer;