const Menu = [

  { path: '/home', icon: 'fa fa-home', title: 'ໜ້າຫຼັກ'},
  { path: '/notificationbonus', icon: 'fas fa-user', title: 'ແຈ້ງເຕືອນຈ່າຍໂບນັດ',},

  { path: '/contract', icon: 'fas fa-file-contract', title: 'ອອກສັນຍາ',
    children: [
      { path: '/contract/case', title: 'ຂາຍເຄດໃໝ່' },
      { path: '/contract/list-case', title: 'ລາຍການຂາຍເຄດໃໝ່' },
      { path: '/contract/move-contract', title: 'ຍ້າຍສັນຍາ' }
    ]
  },

  { path: '/payment', icon: 'fa fa-credit-card', title: 'ຊຳລະຄ່າປະກັນ',
    children: [
      { path: '/payment/premium', title: 'ຊຳລະເບ້ຍປະກັນ' },
      { path: '/payment/list-fee', title: 'ລາຍການຊຳລະຄ່າປະກັນ' }
    ]
  },

  { path: '/insurance-claim', icon: 'fa fa-book-open-reader', title: 'ເຄມປະກັນ',
    children: [
      { path: '/insurance-claim/claim-form', title: 'ສ້າງໃບຮຽກສິດທົດແທນ' },
      { path: '/insurance-claim/save-claim', title: 'ບັນທຶກເຄມ' },
      { path: '/insurance-claim/claim-tracking', title: 'ຕິດຕາມເຄມ' },
      { path: '/insurance-claim/claim-payment', title: 'ຈ່າຍຄ່າເຄມ' }
    ]
  },

  { path: '/notification', icon: 'fa fa-comments-dollar', title: 'ແຈ້ງເຕືອນ',
    children: [
      { path: '/notification/contract-lack', title: 'ສັນຍາຂາດຄວາມຄຸ້ມຄອງ' },
      { path: '/notification/notification-pay', title: 'ແຈ້ງເຕືອນຈ່າຍເບ້ຍປະກັນ' },
    ]
  },

  { path: '/commission', icon: 'fa fa-users-gear', title: 'ຄິດໄລ່ຄ່າຄອມຕົວແທນ'},
  { path: '/arrow-pay', icon: 'fa fa-location-arrow', title: 'ຕິດຕາມຊຳລະເບ້ຍປະກັນ'},

  { path: '/reports', icon: 'fa fa-file-invoice', title: 'ລາຍງານ',
    children: [
      { path: '/reports/sale-case', title: 'ລາຍງານຂາຍເຄດໃໝ່'},
      { path: '/reports/sale-all', title: 'ລາຍງານຂາຍທັງໝົດ' },
      { path: '/reports/sale-permonth', title: 'ລາຍງານຂາຍປະຈຳເດືອນ' },
      { path: '/reports/contract-status', title: 'ລາຍງານສະຖານະສັນຍາ' },
      { path: '/reports/commission-all', title: 'ລາຍງານຄ່າຄອມທັງໝົດ' },
      { path: '/reports/claim', title: 'ລາຍງານການເຄມ Claim' },
      { path: '/reports/contract-closed', title: 'ລາຍງານຍົກເລີກສັນຍາທັງໝົດ'},
      { path: '/reports/contract-lacks', title: 'ສະຫຼຸບສັນຍາຂາດຄວາມຄຸ້ມຄອງ'},
      { path: '/reports/bonus-pay', title: 'ລາຍງານຈ່າຍເງິນໂບນັດ' },
    ]
  },

  { path: '/admin', icon: 'fa fa-user-lock', title: 'ສິດຜູ້ໃຊ້ລະບົບ',
    children: [
      { path: '/admin/set-admin', title: 'ກຳນົດສິດຜູ້ໃຊ້'},
      { path: '/admin/add-admin', title: 'ເພິ່ມຜູ້ໃຊ້ລະບົບ'},
    ]
  },
  
  { path: '/setting', icon: 'fa fa-cogs', title: 'ຕັ້ງຄ່າລະບົບ',
    children: [
      { path: '/setting/office', title: 'ຂໍ້ມູນສຳນັກງານ' },
      { path: '/setting/agent', title: 'ຂໍ້ມູນຕົວແທນຂາຍ' },
      { path: '/setting/section', title: 'ຂໍ້ມູນພາກ',},
      { path: '/setting/pro&&dist', title: 'ຂໍ້ມູນແຂວງ ແລະ ເມືອງ' },
      { path: '/setting/plan', title: 'ຂໍ້ມູນແຜນຄຸ້ມກັນ' },
      { path: '/setting/plan-list', title: 'ຂໍ້ມູນລາຍການຄຸ້ມກັນ' },
      { path: '/setting/replacement', title: 'ຂໍ້ມູນສິນທົດແທນ Claim' },
      { path: '/setting/bank', title: 'ຂໍ້ມູນທະນະຄານ' },
      { path: '/setting/open-close', title: 'ເປີດ-ປິດ ຟັງຊັນ' },
    ]
  },
]

export default Menu;