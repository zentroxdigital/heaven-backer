export interface BranchOutlet {
  id: string;
  outletNumber: number;
  outletLabel: string;
  branch: string;
  phone: string;
  telHref: string;
}

export const BRANCH_OUTLETS: BranchOutlet[] = [
  {
    id: "outlet-1",
    outletNumber: 1,
    outletLabel: "Outlet No. 1",
    branch: "B.M Showroom",
    phone: "01898-867591",
    telHref: "tel:01898867591",
  },
  {
    id: "outlet-2",
    outletNumber: 2,
    outletLabel: "Outlet No. 2",
    branch: "CBS Showroom",
    phone: "01898-867592",
    telHref: "tel:01898867592",
  },
  {
    id: "outlet-3",
    outletNumber: 3,
    outletLabel: "Outlet No. 3",
    branch: "Chhagalnaiya Showroom",
    phone: "01898-867593",
    telHref: "tel:01898867593",
  },
  {
    id: "outlet-4",
    outletNumber: 4,
    outletLabel: "Outlet No. 4",
    branch: "Baroiyarhat Showroom",
    phone: "01898-867594",
    telHref: "tel:01898867594",
  },
  {
    id: "outlet-5",
    outletNumber: 5,
    outletLabel: "Outlet No. 5",
    branch: "Zorargonj Showroom",
    phone: "01898-867595",
    telHref: "tel:01898867595",
  },
  {
    id: "outlet-6",
    outletNumber: 6,
    outletLabel: "Outlet No. 6",
    branch: "Mithachora Showroom",
    phone: "01898-867596",
    telHref: "tel:01898867596",
  },
  {
    id: "outlet-7",
    outletNumber: 7,
    outletLabel: "Outlet No. 7",
    branch: "Abu Torab Showroom",
    phone: "01898-867597",
    telHref: "tel:01898867597",
  },
  {
    id: "outlet-8",
    outletNumber: 8,
    outletLabel: "Outlet No. 8",
    branch: "Mirsharai Showroom",
    phone: "01898-867598",
    telHref: "tel:01898867598",
  },
  {
    id: "outlet-9",
    outletNumber: 9,
    outletLabel: "Outlet No. 9",
    branch: "Sonagazi Showroom",
    phone: "01898-867599",
    telHref: "tel:01898867599",
  },
];