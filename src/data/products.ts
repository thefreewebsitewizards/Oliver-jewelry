export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  images?: string[]; // Optional additional images for the detail page gallery
  category?: string;
  description?: string;
  metalType?: string; // e.g., "18k White Gold" - for display in listings
}

export const products: Product[] = [
  {
    id: 'midnight-emerald-ring',
    name: 'The Midnight Emerald Ring',
    price: '$3,250.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpJZif0PShUZt7kS9HlLlzm80OBaUomoZ0zm9w96itmwqzb0iLkqtczNmwoZIuWKMg5Ay5JTkEgK0Iqu2MpmYOshMkHr_TrRz98AzIIjmnZr5r-eOVLU-3T5p1Jc83jdftkkunAfcKh7H2OKOuWVuwAQdpDlEkheIOmPI5wKISqzTLt50ptXCNsJil8PLcXASM2zm6MJuwfA4tECRJnzfNtpCpf0LqczY_UKFJxXP4bg9g2Ld5GVkugzmadrtBKiiNx5ZliuUtOzE',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAnTLoR-MD-AQLHW8K5CKpJJrBxFa3GRqWvnek2DTwm1lGbdmgu5tJV8J19V1JRS0x_n1pjKCODJNwM-0s3irlXbSNB0RfdhNOEix5VBhtkX-bPkJHQXKBHtLeNTWQKOtLoWvBP24wGcCszjehAtTWIcsSj-L374tF9ezLO5s5nV0ae077PFIjoe7Tgr2WKtUD1QqHJApBZWB1MIQ7lVVQWINBkuUp-KAXwk9vYjHCDZS63pJe6KcB8fCOfD076wYl9LlYHAZN3ug8',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAZrLnIiR5bBtJFLNWtpRS2LQWRKoHRUl3f8hgNtamqDlPvHTbFIOwHW9WpQx5fbyj4GXoVcS5YZC71BQ9GISvn40BXsV40Wc53r3qJehw2aQzKrbpsTLN6zXStPn8CTSdJWlTxkiCT1a_5rT7up5Hou3Xu8jJ379aFeHCVJUd11DA8uYoOngqSbGh-TsdEydTri2atdOWu-7ToX99kO_LjyoyEskrmeQN_xLsHYk0fhrssd08AIC5QYx5IxE5JUaz_38ZWr-onpHc',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB0Ppksq6QB_HokKms2YvfnOBoPHXmhkbRgRdqpR-M2zDzaF0RxC98SY9kjXd6YLbt6y0c28Rro8iwLzLUE0CEtMSmK6nrALruWQKSMxHN-vOe2twCxM7oL12_tOYceW4tUEN_Hnh3NtyWVOYQYbcItdq3bMCMsJpA4d2tCVIxue1YvJ6JLg4WrAGCP0fcgM65pS3jHIVPVtcZF8QPdMaa0rsG1Zq_q_pa5hsfE5RdlVa_uYg5coPWhEJk_s9j35O7dTeeL-ICMnmk',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC45YD4hdMDx7GWTgrPt54hKRcPUEGINc3QVSfClmdpCCCHgADmbxt6G9r9buNBMtZg_trX7vuqxUxpIGp-w8q3jBailj_uaBfPhfw97Kg_Jgr8sPJFCQ5B1LKb1VinFZFUPqkeuBGAH1fff6-zwEPSHyNlHsviUtcbedTKNIWOqwhhe4_ez-bLBAwObZ1-hFcNNUWmcICjrKSYGVnC5MaK9THCu1cx30YJ4IKNMSDt6JthsBNgHzFA844ZVtmk3x-hybxmG4QRrUs',
    ],
    description: 'An embodiment of timeless elegance, this ring features a captivating emerald-cut gemstone, cradled in a delicate setting. Its minimalist design speaks volumes, making it a perfect statement of sophisticated grace.',
  },
  {
    id: 'sapphire-solitaire-pendant',
    name: 'Sapphire Solitaire Pendant',
    price: '$1,250',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8CvAqECjVybllp_DuttZHsn8oU896q-ONO-AqxKL4KKNuajZymeCNhALlQXFE_-HGm_oWBX4qrguGCfYaRt3utx06iRUM-anIxSKjgMVN1vuSa9aKvqCwiF4fOp2EgyEwnWbn512zhuniUe9F5KCNY9Q6Ds38K8HLQrqWbopp1kRPIvB4RIJQBVCiia6SG2PnNA3HMvIYindpI-XPRIfX0FzNkr3v8-K2TsnLT3oL-VdC8cceXhaVfM9T2hKOpl8j30omXaK1YVk',
    description: 'A radiant gold pendant necklace with a small sapphire, perfect for adding a touch of color to any outfit.',
  },
  {
    id: 'astra-pearl-earrings',
    name: 'Astra Pearl Earrings',
    price: '$890',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAw5ptv-Zd0FyRIOPbvThse8cbr4qor6A-0McMfQhZuv-29c1z89OtzESwvl0E13o289rNbVOZ7xP1KdtXz1R2uFDAo-PAxHir2FTUBHX8c863fNQRdQL_U3lQDJY64nT7N0teIHQ_WyN14cXxUD3IUAtb_elIK-pAc86jon9bNmHEqNVKE6gkZc_2r3p83gLRXNSGuQGHzCj44haQOAzJBbSf4vr18ULen3dxKX8SWZosl5Wthh9m8dT-vOEq5zIOMhINoFFtaRIk',
    description: 'A pair of delicate pearl drop earrings that exude sophistication and charm.',
  },
  {
    id: 'orion-platinum-band',
    name: 'Orion Platinum Band',
    price: '$1,500',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHwKMYw7G6KmZeIjXkhInIn-5FsGNIDGsS2UHplBZirhWLMJMReFgvKBawG9CbCqHhc7io5ABGIUUQrBiLehkDpzMybRfeTregcx0VvvpGXnAZiv7uRtEgflHw_JWvVXberRwp63kn7b8AK0gyu2cT37Fegh1iKGKZABXauide7UcOr4b8vkSLX2-SkUvvzLnJxbUBtX1ijiEhgfzn7KhMnMx4M6bUxXbeR6_3P8d1s8FNIA4ymxP0HS3OhFokm7veHkIkDrioQ_8',
    description: 'A minimalist platinum band ring, offering a sleek and modern look.',
  },
  {
    id: 'helios-link-bracelet',
    name: 'Helios Link Bracelet',
    price: '$980',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUCYMquUcvR_YkM6GP2OE31vPZjJvpbhBHtgflJifj15CHdHXNJdsoANMNQRKk-mzdFv6GiNWw5PzHYRWotrS-Ye13k9IDwqNz5pb8f30wvHk0auDKHOxBnsfLotQR-9vehwyGy3QIsRxmSrZo-qBDmSRGWCi6TwFec9JpEbCuvUsd2-WuyBnwX6FC5sc2Ywo8JKF5bHlATbDmpAaGuoY8cDHTWwUWZ6F2sK54AMeAEydvYh7utew6vYRPjd8rsmybxQxQmouhSu0',
    description: 'An intricate silver bracelet with interlocking links, designed for durability and style.',
  },
  {
    id: 'ruby-cluster-ring',
    name: 'Ruby Cluster Ring',
    price: '$2,400',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3_ndAJ_sXmPJbJo1hu7W0qve3Q7myESV1EiVWdLQuSruw5zBLaKzbWhlWbluyuEQ-6xNT1wPYxiPRLhQU8sIL55E1qcV_kEKOEQnu49W-8oI7QMtD2TNa2IdLG339uBfzj5il2XWCEXzV5_GDH0vUeWScwIhPQr9VPd03_FsZRICpLT8ir_fNhlPm2GMcaZOsvzY1G15xc6PUn4NsWD3-Nrk8t2bDuUx8XgD3_9lxsYJfu6F_5EkjNHECzvTLkuQjLnfhzJ8s84o',
    description: 'A stunning ruby and diamond clustered ring that makes a bold statement.',
  },
  {
    id: 'sapphire-droplet-earrings',
    name: 'Sapphire Droplet Earrings',
    price: '$2,800.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsJE9OrBi6IyzuRKTv8uyL43dpR583SB-5tcuzhUDBtvW18GjqcBb3mR6OYKEz87uJQvJ257QbcaC2r8vZMzd9hBp6yFcfvr8WEFgouxYAu__VfIZ8rX2AS2R0fPEGnj09pBnlGSJjO8uGhCGcD-eHGfwxoghdwvg4FfztUxBtxzk4JcvKITBuAbj1mU-qznrkdXMkv8U7mQCUdUqmh74YMOt4mY4dRCptsU3yPo-qQa-XcBciF8BGP5Qqc0oCFyr3ss7a8zoBGqQ',
    metalType: '18k White Gold',
    description: 'Elegant sapphire earrings with a droplet design, crafted in 18k White Gold.',
  },
  {
    id: 'diamond-eternity-band',
    name: 'Diamond Eternity Band',
    price: '$4,500.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAo64FApn6Azsz9qCaMItz0g4C0ZT_1e0uON9_ysgiJByQC1Kz64bMSDsCA_LpZYgrpN-KkY6vRtBtyhrl58STn_3rx7fHv5ndK9T-kKLnCjVRvSR0vEV-PjKgQEzeaQ_IFSding1Ih0y41_AZzKOptz54pyt6Q3jELpdmkpe6riPDN308dRGPna-7JdNwtxFsCrnKuWxfgc1tw6ds4sA-1fFvjgIF_XcDKLIuIlan9pnu3GvYDmD0x0tqo8Psgr76BVAYvsqScivg',
    metalType: 'Platinum',
    description: 'A timeless diamond eternity band, symbolizing never-ending love.',
  },
  {
    id: 'emerald-solitaire-ring',
    name: 'Emerald Solitaire Ring',
    price: '$4,200',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUHROhVxMG_X9IgjBJvX3e7xrkn_YE_0yZw3kVNRPBxue0osm9dIA1fwOU0zFln1P_T8tlg04o3C6eJti9fDIwbiLzik0lSSYZnP0pu-qNeYD8BabYJVgKpRMpQjVZD9oIKSyf_G07y-vxE2lOz6WlFYiW3YJ8kFd3mBwXTKC5DeIRgBowfAXofJtbSZi7c4rbZP44iDyEDG0xN6UZVTtrDIrjDTqNdOl27H8pXkBTTTV7ltE7nPEhr-rsYH2xPMBAIUMXwzaQltg',
    metalType: '18K Gold',
    description: 'A radiant emerald solitaire ring featuring a stunning Zambian Emerald set in 18K Gold.',
  },
  {
    id: 'sapphire-pendant-necklace',
    name: 'Sapphire Pendant Necklace',
    price: '$3,500',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAb113t9qPInEJqYB6NweJUju7rCH33CDNfyWf97siVgk7kTBskSFX2iAP6yyI1lD3_KO0L1_RDIOwoL5rN0oPqVr-WDr4hi2DmFrnj2ByTZ__ONrUH8Lmf2jLKWYAOw2YaUSlyRGmCNz3TBWyRlj753yF1ymjUvcEDF0-JrPJ0i2eN3QYoonV_s_ASBAeYgA83pXrPJzl_MRdFlwy3zcmMbGLnsvULSGcv0MQHnbLqYClB4CPgMkSCYTjA_1WbboS_LPBYd155O6E',
    metalType: '14K White Gold',
    description: 'A delicate sapphire pendant necklace crafted in 14K White Gold with a Ceylon Sapphire.',
  },
  {
    id: 'diamond-stud-earrings',
    name: 'Diamond Stud Earrings',
    price: '$7,800',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn2XlqvYGy_wGAz9Nid1Ldrr5UiKkS5b-40T7EIMfpx3oSH7-OPWuOFi1mFrVgAAwA51eNKT27viWGyUTSLQMZN4_DxOhucBRyidi0WQ8mtEWmtLTmeqzv_voshqlcRsPWtNgY7LVwvqIwAtdFS_f2bDKhpeWzwlnPfML7DTekQ6zO9rGqHkU9fks8aVSdOMRwIOC3iMk5YuzC5hyaJK2ivyypuaYjj4_oaCUmN6pnK24F_vaV9pf5qnqMmGMDMNvJDDkef4IiV2E',
    metalType: 'Platinum',
    description: 'A pair of sparkling diamond stud earrings featuring 2.0ct Diamonds set in Platinum.',
  },
  {
    id: 'gold-bangle-bracelet',
    name: 'Gold Bangle Bracelet',
    price: '$2,900',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCir7nVMOqyEZEWns1yjVJl-E85_ve4aC9RxlqJIVWQdXcJblVW2mzSV5GjvTX4bGgq9_TzJCh8oxKBbMZFvySBcQ_ucxZabtdy4lp56yb5D4FOVni_MJ95U7dvORRmQgUCaeB6qYruLmzetcv385cwORASVI_fBpJeudsbNEjerFfdbaPFgMMGYrs0LTkCHlFiNmQQ5_0O56HRM84vICK4bzWipyaP0AbrSwBBezyLQ2p86ua9F3z3qPOpbv4sIrSligXpXxaZXjI',
    metalType: '24K Gold',
    description: 'A luxurious gold bangle bracelet crafted from pure 24K Gold.',
  },
  {
    id: 'aquamarine-drop-earrings',
    name: 'Aquamarine Drop Earrings',
    price: '$1,850',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQCTKGwiPkVZyJdCLOLIjsR4MsB9JMmitF1k9Tej0fyBY4s5glS-8Yl3Y0o3tGsALOWzJETEL56QQIv2Z7qxHPp-uBgz2ND5womm2WrEw6K9u_AyZUauDgeaqsoiy6LTjYNamEQGbrvOmmCHw4JeMmruPl4Zd_tCFuqgFS1dGoglYw3XQRUdLVaj6JEoMx6wLYnSYxZuvlQz6W5F0YtuMxlAtU1zT9HSq5p36xd2FfjWtcor51DjPglSiCN4k1jk0Bihsm-IF66ls',
    metalType: 'Sterling Silver',
    description: 'Elegant aquamarine drop earrings featuring Brazilian Aquamarine set in Sterling Silver.',
  },
  {
    id: 'rose-gold-locket',
    name: 'Rose Gold Locket',
    price: '$2,100',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDy3WLCBNd7s0RsWw1yJUVk5uFwOp5kyZGaoRz2-A0NFQ7PPOB7mWfDHyxtt69pYxP4b2_QjgLxv7exYetC0T2ebQ7rtbOSU7wSRkL2IU1nWiPAfR9-UH54WmrRxc_dTSIgGF1cFlgnVU9hFBCBGa7BccWxk_VBVbh3aRjfcMkfqHjRAmJU86mnVOhUohIKWj-R-VzmCgezaRgLPhumkCBmvzb06den74eYkFXB5j1Yw73FcFYpr1tGp38RYOL6g-29Np4gPDDv5lg',
    metalType: '18K Rose Gold',
    description: 'A vintage-style rose gold locket crafted in 18K Rose Gold.',
  },
  {
    id: 'pearl-strand-necklace',
    name: 'Pearl Strand Necklace',
    price: '$5,500',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDG8RojCp0gxWfT8UqCp4XtemofoTxcju4p1LX1Bpd6HXRZyUGARyZIJTfd65cIaS2MmVQ7ltr7-l5dyiEsy5CcAdUE8_ysOwxjSOfHZBU01YjNAKFAN-7gu1xBMWB7R3-KOm1b_Sdnq2_EC9i8_NY1VHIGz8qsYc6f4kx-B2L6AbKD6IJGai1CoOvxhQ3TZA-LVkRXFZNMzSU1giOBzwBGn-lO_pVuSvI7fQ5qy32SraiL8tHIRQljEV-ynvO5DdvYucyWPPh4Geo',
    description: 'A classic pearl strand necklace featuring lustrous Akoya Pearls.',
  },
  {
    id: 'opal-cocktail-ring',
    name: 'Opal Cocktail Ring',
    price: '$3,750',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBh_LeWaxYfgzFPAQ99D0mHIp1aDJblyFBjjqx-yIcjUZ4pejptAe3A6glljWAnyQ-3NRRTrP4us6-PlYuXQWB2e-gHCPsNHi4CT-AbEc4C-csLhH0bRxlGP3Hupmy6AOb2VzEb-zVSp-_PnQnFycWiLo1BSRIyJnzt3sOXyVC5-KuNj9wgW6Gqg4-GfBNRJTlR9P5DolTElhLqXN4XF4twY4tuh3JugoRoht2jq3ieoet3A3FWIp8cwu9I_2JDfs2lS23bSawJbI0',
    metalType: '14K Gold',
    description: 'An iridescent opal cocktail ring featuring Australian Opal set in 14K Gold.',
  },
  {
    id: 'lumina-solitaire-ring',
    name: 'The Lumina Solitaire Ring',
    price: '$4,500',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_dtm_Za4TY5S3pXs_L_4lJW4Wm7jM9YklvL91IM4jVxhvf4dWFJjWlu-KOV-kMOBD7rsRhehcx8e083PxCNL6pei_B3PC-IH6kAIc069zwcbBvBGJiIyEOQak9FJEXcL6JWch78ab2SjJDdRdCeorG--F-Pyj_VAk-dD2bB8k5in5y25ECm3B4JXmIV8Lioncr6ZFh4CRC0ElwJeljpt003nwKhnRketlLBsP3klxXRwPISYubPKK0GCRarkCqx_QBbFlbr62oLk',
    description: 'The Lumina Solitaire Ring features a brilliant diamond set in a platinum band, embodying pure radiance.',
  },
  {
    id: 'eternal-tennis-bracelet',
    name: 'The Eternal Tennis Bracelet',
    price: '$3,200',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiyDTmtFrdxhLXTC0r12wO7uX45j4_vUvnDPGwf7w9AFIZuolj9TsXtA3g9A8fWGIz2f_niNzUFEqL_qkyVRvYAtsoUT_hbaiivDLVbJrc7VWfWpNCqhwRluUvTssqfT-SoDCIswtaAiUjOEufFR8X8KDJrqIurwxV8jIOlBIE-cA7ttt07v75Dg2BR2prbAXL8Gnl2n3yQjm5Yeg7Eb72zNWzrzl0fPrfqzy9LOxp3dagSXpVJDxILTvr0gVcwfC-56B8SzK1FOY',
    description: 'The Eternal Tennis Bracelet features a continuous line of sparkling diamonds, perfect for any occasion.',
  },
  {
    id: 'celestial-sapphire-earrings',
    name: 'Celestial Sapphire Earrings',
    price: '$5,800',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDSMYRMRKD5joJXwNZy1sokajyF-_qL7t9aI--BAqXD7-4r5ssuqbuFadUn-Ipe-YSoMdfjEgRcOFL2-Lzw2peiT63Obt2VPj19xYdC0QA9OkY1SmLV-j9mLv14FaY1_Ni7b85Qpkh8fG8yPCNDZbExC5dzLQ7D6VvQP52kwIbPT5qXjYUsSRYjMXo5H5FZJuYv8LLKwgl5J2V1-tBTIbaNu35Gt2I1pAwgjaRtY7mj8mZ2hnTqkjrIJlpS4jWadz_ibI9sctDEeM',
    description: 'Celestial Sapphire Earrings featuring deep blue sapphires surrounded by a halo of small diamonds.',
  },
  {
    id: 'aquamarine-halo-bracelet',
    name: 'Aquamarine Halo Bracelet',
    price: '$1,950.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiLFSaB4CSvaSM-OfUzEjvojSY5iregytSUxKHNaCvzjSoy7pNtBFoGLwiw-JZolNF6lYu-DOEpM3V4uT_FyX9X-OW21Ji4g_c-E94KbJFuEEQQm8NRD7MICZZt3VXMjlIDetrWXZpSCwRG0qSB8WoMv68q9E3NlQCZxMKnM0Pt4MYvhnhF1lMfJ9vkoQdTKCJmn18itWgCGApzWTlQLyBY4k22Z_i-bX_l-R3j-F_53aX7w9bN_q8XqZ-bWv-4d',
    metalType: 'Sterling Silver',
    description: 'A delicate aquamarine halo bracelet set in sterling silver.',
  },
  {
    id: 'ruby-solitaire-pendant',
    name: 'Ruby Solitaire Pendant',
    price: '$2,100.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRKWkl1nuRn6LZAHwGQ46tsz_syydQYFsq3tIUYvlZLrYZfd9Z5ZepQI1WSW0qN0PIsxZp5ViSmSHkID6h7iDhPwIX4Pv8WXgOojFqVJTiUsghgYQLF_SoU7vZ2hUZKmHe0aFHkYt7Eo5K7AKM4PmoqetVrq-Sj6ZkLIGx9mI7YtRqSWSeXwQIaHVqlVJ5H9mdNWe7DLmpTVcfkYYNvd5POz5Ao45-1SmKhyiBVGSjt8KhbALV-ergl-bu9juS5ijRkkt0DQzQUDA',
    metalType: '18k Yellow Gold',
    description: 'A radiant ruby solitaire pendant featuring a stunning ruby set in 18k Yellow Gold.',
  },
  {
    id: 'elysian-diamond-ring',
    name: 'Elysian Diamond Ring',
    price: '$2,450.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8Bt49f0brzM3KZzRQhxd6cvMBRtZ05VDZtinE0z2o5lHSXwHM5krYKM6iWhyy_n1tPj6ZwdHWk70-65XHjZyGYyr1N3XAdF6Tl5nvGshVQ0yu45csAIHAZIYlQZEwiO_SGsXJxx-chjF3hSsS8pncUMRg1aus9kT0aZcKYVtkUi1HeQeVLnwZgB4JkrZd6Xvytlw-QZsmCbLu49wobCniMDZ8K1xIMz89qp3SSo-okjIpxLl0j7ih02H3b8Vgkqj-Pe22nVFA3cM',
    metalType: '18K Gold',
    description: 'Elysian Diamond Ring featuring a 0.5ct Diamond set in 18K Gold.',
  },
  {
    id: 'azure-sapphire-necklace',
    name: 'Azure Sapphire Necklace',
    price: '$1,800.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuRypXccJ7HYBlCiR6Pp5oghqQDIv-m42aN44F5OhtcdMwMo5mKcxHlt9u7MrLEa7Hh5ejjCyvIQhtiSEXsMJWd7dzkQUB2mecg6TIQmT75A5geKjwCisrJB9vdYv89-2_ak4yaQXZm-Q4A8BAWjBHOBkaEs7i8tfZQS9QHdVeywpPDdbwTcZj2tBcqhOztGsMKm9S3ebZ2y9AAw1UaifwONCHji7fEJ0weagevOTO0Ttx8Ujmzh9HR0FtdLX4F-T6EQKHy7Gejeg',
    metalType: '14K White Gold',
    description: 'Azure Sapphire Necklace crafted in 14K White Gold with a stunning Sapphire.',
  }
];
