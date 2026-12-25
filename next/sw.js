// Apologion's service worker: what lets the game open and play with no connection.
// This file is not bundled. `npm run build` copies it to dist/sw.js with the line below rewritten
// to list the files of that build (see vite.config.ts and src/pwa/build.ts).
//
// What it does:
// - On install it keeps this build's page, code, styles, lettering and pictures ("core"), one
//   at a time and behind whatever the page itself is asking for, so that keeping the game for
//   later does not slow down playing it now.
// - The largest pictures (the area maps) are kept when first asked for, and the rest of them are
//   fetched quietly, one at a time, once the page says it has settled ("later").
// - The page itself: asked of the server every time, so a new build is seen at once and a host's
//   own caching cannot hold it back; the kept page when there is no network, or none within a
//   few seconds.
// - Every other kept file: the kept copy first. Their names change when their contents do.
// - A request for part of a kept file (how a browser asks for music) is answered with that part
//   of the kept copy, so the music plays with no connection too. Until the file is kept, the
//   network answers the part as it was asked, and nothing is kept of it.
// - Requests to any other origin (the game server) are never touched and never kept.
// - A new build installs beside the old one. It takes over as soon as a page that is running
//   that build says so (src/pwa/register.ts), which is the first visit after it is put up, or
//   else once every page of the old build is closed; then the old build's files are deleted.
//   A page is never answered from two builds at once.
// It works wherever the game is put: every address is worked out from where this file is served,
// so the root of a site and a folder of one (a GitHub Pages project) are the same to it.
const BUILD = {"version":"8f5f363e8bb4","named":"assets/","core":["assets/advanced-CjuLdyLW.webp","assets/ant-BCZLNYVk.webp","assets/ant-CIb4H5Ht.webp","assets/area-arena-8j6xt99e.webp","assets/area-marketStreet-CAtcSJrc.webp","assets/area-oldTrees-NePmXnz-.webp","assets/area-teachingPorch-CesBt8XB.webp","assets/area-trailhead-OXE05v_h.webp","assets/area-villageGate-Cuq_yBWt.webp","assets/area-villageRoad-nnNgDqhu.webp","assets/armor-bearers-shield-CvIa5QMj.webp","assets/babbleStack-C_uYuHz1.webp","assets/bag-fleece-5ZmjQnVz.webp","assets/bag-fleece-BWtDlM_z.webp","assets/balm-of-gilead-BAV5tPa7.webp","assets/band-braided-BEaPcgTG.webp","assets/band-braided-DS_mf-Kw.webp","assets/band-leather-C-AemTJR.webp","assets/band-leather-GXEDedp9.webp","assets/band-linen-DkgtovBs.webp","assets/band-linen-DoHVe2Np.webp","assets/band-runner-C-oYO_h0.webp","assets/band-runner-zj_b5bXh.webp","assets/band-ten-coins-Cs7_3PUi.webp","assets/band-ten-coins-ufVAISB8.webp","assets/bar-BzXaispG.webp","assets/barley-loaf-cNyIQA3S.webp","assets/basket-BNnbYXAH.webp","assets/basket-gatherer-BdHobsio.webp","assets/basket-gatherer-DR8O2NaC.webp","assets/beads-blue-ChYKlw27.webp","assets/beads-blue-D05xeibf.webp","assets/beam-BLFpA-lF.webp","assets/bear-BoUQZjgs.webp","assets/bear-CqptCoXg.webp","assets/beginner-B0TKP0n2.webp","assets/bell-collar-BstS1Xjy.webp","assets/belt-builder-Bp_IcVWM.webp","assets/belt-builder-zqP59p2C.webp","assets/berean-scroll-WqIuM8dt.webp","assets/best-of-the-land-packs-UVLdAJIH.webp","assets/birds-DcgjuGFb.webp","assets/bow-blue-CZvGlRrD.webp","assets/bow-blue-D7yp_wDM.webp","assets/bow-linen-BmaAxNJ7.webp","assets/bow-linen-WPlfnuMI.webp","assets/bow-scarlet-BsKcFUKW.webp","assets/bow-scarlet-C7ZG_FfV.webp","assets/boy-0-arms-BLcYJKxG.webp","assets/boy-0-bag-DZLif7iF.webp","assets/boy-0-D57oA7fB.webp","assets/boy-0-down-_gIaXvur.webp","assets/boy-0-down-arms-DfFjDQOx.webp","assets/boy-0-down-bag-DzGxT1In.webp","assets/boy-0-down-BYTQwF8u.webp","assets/boy-0-down-hair-DJ6P0YUs.webp","assets/boy-0-down-sash-DWxY_tEU.webp","assets/boy-0-hair-BnTuKUbq.webp","assets/boy-0-sash-_Pg2i6uH.webp","assets/boy-0-side-arms-9ss2Aq7U.webp","assets/boy-0-side-bag-DwDaEle9.webp","assets/boy-0-side-BD2BpsW-.webp","assets/boy-0-side-D4VzTn1U.webp","assets/boy-0-side-hair-SwrE3xt-.webp","assets/boy-0-side-sash-COtgns2l.webp","assets/boy-0-up-arms-CM7pbeK9.webp","assets/boy-0-up-bag-BWoIqsEL.webp","assets/boy-0-up-CSmyoQg5.webp","assets/boy-0-up-DSCIuIua.webp","assets/boy-0-up-hair-BVja7ZRY.webp","assets/boy-0-up-sash-xYBNfq6T.webp","assets/boy-0-uw2fpKj8.webp","assets/boy-1-arms-C6e9cqRz.webp","assets/boy-1-bag-14E-Goqa.webp","assets/boy-1-BT1lFdaa.webp","assets/boy-1-C04ORAi3.webp","assets/boy-1-down-arms-BzWQKmN4.webp","assets/boy-1-down-bag-ByNTFh8W.webp","assets/boy-1-down-BXYQfj9p.webp","assets/boy-1-down-hair-DM3RfbzU.webp","assets/boy-1-down-S5oqNKKc.webp","assets/boy-1-down-sash-BOSZrPHW.webp","assets/boy-1-hair-DJhqgFM0.webp","assets/boy-1-sash-EIk-z1ZQ.webp","assets/boy-1-side-arms-BgnPlJPX.webp","assets/boy-1-side-bag-CmmF1dYm.webp","assets/boy-1-side-C6-vCz_j.webp","assets/boy-1-side-hair-CycM8Vow.webp","assets/boy-1-side-sash-B5ljp_Fb.webp","assets/boy-1-side-Uyj3oMtk.webp","assets/boy-1-up-arms-BBwBEHJt.webp","assets/boy-1-up-bag-CyPkrqcW.webp","assets/boy-1-up-BdNqCKIx.webp","assets/boy-1-up-Bm14I6i0.webp","assets/boy-1-up-hair-Cn6Al8PO.webp","assets/boy-1-up-sash-D7HCIO4Y.webp","assets/boy-2-arms-BP73bT3H.webp","assets/boy-2-B8V1B8h0.webp","assets/boy-2-bag-BS-1Flsp.webp","assets/boy-2-DLvRxbSL.webp","assets/boy-2-down-arms-BBSIw7Y0.webp","assets/boy-2-down-bag-C5gOsFSI.webp","assets/boy-2-down-BJyi4ijL.webp","assets/boy-2-down-hair-BCBrh1S4.webp","assets/boy-2-down-sash-CVKTS3gd.webp","assets/boy-2-down-x31WeSK1.webp","assets/boy-2-hair-CFgw-5tk.webp","assets/boy-2-sash-Dee9sYze.webp","assets/boy-2-side-arms-DmMne0uP.webp","assets/boy-2-side-bag-D_BtvqQP.webp","assets/boy-2-side-D5-VRdGU.webp","assets/boy-2-side-DCzDPC7P.webp","assets/boy-2-side-hair-BDvMh2nA.webp","assets/boy-2-side-sash-BALe7V0H.webp","assets/boy-2-up--vTY3Ks2.webp","assets/boy-2-up-arms-EesdQdjY.webp","assets/boy-2-up-bag-hBbT4H3u.webp","assets/boy-2-up-Bc-UcR0N.webp","assets/boy-2-up-hair-CQKQ2zui.webp","assets/boy-2-up-sash-go-zga2f.webp","assets/boy-3-arms-Bh34Z7i6.webp","assets/boy-3-bag-BoenTNYi.webp","assets/boy-3-ClO513Jj.webp","assets/boy-3-DICfkMul.webp","assets/boy-3-down-arms-ztj0Tkxc.webp","assets/boy-3-down-B8xNfycO.webp","assets/boy-3-down-bag-CqkZ07oD.webp","assets/boy-3-down-hair-DWncifNz.webp","assets/boy-3-down-sash-B20A112d.webp","assets/boy-3-down-u9zPHxkM.webp","assets/boy-3-hair-CbOnrcq1.webp","assets/boy-3-sash-CV-FBBN6.webp","assets/boy-3-side-arms-D_5ZOFTe.webp","assets/boy-3-side-bag-B9pBpkUh.webp","assets/boy-3-side-CG0JA51k.webp","assets/boy-3-side-hair-Bd6ttvbo.webp","assets/boy-3-side-qKEvh2u7.webp","assets/boy-3-side-sash-BJEwejA4.webp","assets/boy-3-up-arms--sDGPVRg.webp","assets/boy-3-up-bag-BO-ogfNv.webp","assets/boy-3-up-DrBU9yB4.webp","assets/boy-3-up-DXmRnyGZ.webp","assets/boy-3-up-hair-D4by6OhN.webp","assets/boy-3-up-sash-BoxxnTHJ.webp","assets/boy-4-arms-B_-IDqK6.webp","assets/boy-4-bag-DYPncFEG.webp","assets/boy-4-BeTZEWwN.webp","assets/boy-4-DmycWUKp.webp","assets/boy-4-down-arms-CnoD08su.webp","assets/boy-4-down-bag-CfoWdDHT.webp","assets/boy-4-down-D3v4qRzt.webp","assets/boy-4-down-hair-C4xutT9k.webp","assets/boy-4-down-KyVMiypH.webp","assets/boy-4-down-sash-9N1zqzic.webp","assets/boy-4-hair-BS5Nqj2l.webp","assets/boy-4-sash-B14ZSN0w.webp","assets/boy-4-side-arms-Dyvjit1z.webp","assets/boy-4-side-bag-zGFFxegd.webp","assets/boy-4-side-BpIDZhi0.webp","assets/boy-4-side-CFJPKgdQ.webp","assets/boy-4-side-hair-umOhqFTI.webp","assets/boy-4-side-sash-V9205EA7.webp","assets/boy-4-up-arms-N4J5qqDj.webp","assets/boy-4-up-bag-BHo5ONVR.webp","assets/boy-4-up-DZDrovQN.webp","assets/boy-4-up-hair-QqOMzsIK.webp","assets/boy-4-up-sash-OnrkJJjy.webp","assets/boy-4-up-wSiUP9rr.webp","assets/brace-leather-Coipl-Yp.webp","assets/brace-leather-DipaekIV.webp","assets/bread-DSJYtFoK.webp","assets/brick-lion-DsTdK-o7.webp","assets/brick-palm-CnVYKPgh.webp","assets/brick-sun-DW6DemsM.webp","assets/brick-wave-DMCqixO9.webp","assets/bridge-opens-BTueaxyN.webp","assets/bronze-helmet-CWS24AVK.webp","assets/bronze-helmet-DsQYT9wE.webp","assets/builders-shield-DrxX6Ua0.webp","assets/builders-sword-CrEKA1PB.webp","assets/camel-DMBGREjH.webp","assets/camel-DYtfv_RX.webp","assets/camel-hair-coat-WRCser6y.webp","assets/cap-felt-CP7xeYEl.webp","assets/cap-felt-CZ24tDvA.webp","assets/cap-wool-DzfBaPYl.webp","assets/cap-wool-HWhhv7DJ.webp","assets/captains-helmet-B4awk0fk.webp","assets/captains-helmet-BSCUTnaF.webp","assets/cart-BDk0ybSx.webp","assets/cart-gone-RB7y3ZcR.webp","assets/cart-over-Ct5Wb9JQ.webp","assets/cart-over-etVgqLS2.webp","assets/cart-over-mask-DFydC9uF.webp","assets/cart-up-DsI5DreX.webp","assets/caught-BznRHbMj.webp","assets/cedar-DNlTJepP.webp","assets/child-1JHpHhWJ.webp","assets/cinzel-latin-ext-wght-normal-CG36JvV6.woff2","assets/cinzel-latin-wght-normal-DMUuCU8H.woff2","assets/citadel-crown-BXrkeJha.webp","assets/citadel-crown-DzQZLsqZ.webp","assets/cloak-captain-Dn2nuHBW.webp","assets/cloak-captain-HZygeD4j.webp","assets/cloak-herdsman-BnPnO_tO.webp","assets/cloak-herdsman-CFqfsDy9.webp","assets/cloak-traveler-BQzEOzpb.webp","assets/cloak-traveler-C4jWKUTR.webp","assets/cloak-watch-C3OBBPNm.webp","assets/cloak-watch-CETjMp2c.webp","assets/coat-of-mail-CPV_RbEY.webp","assets/coat-of-many-colors-DsbcBKw-.webp","assets/collar-beaded-BpeKOUEO.webp","assets/collar-beaded-DQQwmkIb.webp","assets/cord-net-BwJfZKFO.webp","assets/cord-net-L8KtBN1q.webp","assets/cord-seal-CpyZ8WsH.webp","assets/cord-seal-Df4vzKS8.webp","assets/cord-wood-BW3vzCqQ.webp","assets/cord-wood-CqgLuLxD.webp","assets/cords-of-kindness-DNdHOOpQ.webp","assets/couriers-sandals-CGTW3nVd.webp","assets/crookedMirror-cuOY_pY4.webp","assets/crown-barley-Cimb5oX4.webp","assets/crown-barley-CXgpImzV.webp","assets/day-of-rest-blanket-Db2K67f2.webp","assets/day-watch-helmet-BZAUJVC8.webp","assets/day-watch-helmet-hqP0Udy_.webp","assets/deer-CCDz-SjO.webp","assets/deer-DmRmAAGO.webp","assets/denarii-DuWMIZRk.webp","assets/dist-CxbayDaX.js","assets/donkey-BO6nc9EF.webp","assets/donkey-CdCA0ii-.webp","assets/door-8tSHXTbE.webp","assets/doorkeeper-BARoOMOj.webp","assets/dove-DnPWxzt9.webp","assets/dove-LY29njPv.webp","assets/dyer-F_xvWhOC.webp","assets/eagle-BXYDjppG.webp","assets/eagle-DLSmnPaA.webp","assets/echoJar-Bg1uwv9y.webp","assets/elderBrother-sxZAqu1g.webp","assets/falcon-D4DXs6Fg.webp","assets/falcon-DR9w2ksJ.webp","assets/far-light-C0_roCuV.webp","assets/feed-bag-CEvbjr69.webp","assets/festal-headdress-BHCjEqVi.webp","assets/festal-headdress-D6XwPbef.webp","assets/fig-cake-mqt2zvUd.webp","assets/fine-leather-sandals-CND6ajjj.webp","assets/fine-linen-garment-CFDjQ2S3.webp","assets/fishermans-coat-B_Zf4Foh.webp","assets/flower-anemone-B96xt7pT.webp","assets/flower-anemone-Dw7yWYXJ.webp","assets/fogWisp-DD9Xlvnt.webp","assets/found-sheep-collar-BYFTNYbT.webp","assets/fox-yXJrS1kp.webp","assets/fox-ZYZtAZGl.webp","assets/friends-robe-BzI1HdwD.webp","assets/gadite-harness-Co5qGh5v.webp","assets/garland-Dl0zBDXW.webp","assets/garland-DnzDHWlv.webp","assets/garland-of-grace-CaMv5Wgd.webp","assets/garland-of-grace-Dfekmu1x.webp","assets/gate-Cc5nn_ex.webp","assets/gazelle-06MaTOJu.webp","assets/gazelle-Dwp3qFRP.webp","assets/gazelle-sandals-CzMX_Tjy.webp","assets/girdle-beaded-BGzzhcmP.webp","assets/girdle-beaded-CH9522iD.webp","assets/girdle-of-strength-2agcVfO2.webp","assets/girl-0-arms-C0T2UU2I.webp","assets/girl-0-bag-CU4hyXh3.webp","assets/girl-0-BvS4tifO.webp","assets/girl-0-Cqx7jp4Z.webp","assets/girl-0-down-arms-drAG2Fuy.webp","assets/girl-0-down-bag-D4TzWWSs.webp","assets/girl-0-down-CLBlWrRw.webp","assets/girl-0-down-D7dVHQ9V.webp","assets/girl-0-down-hair-BrenFQ-G.webp","assets/girl-0-down-sash-Dje17Ksj.webp","assets/girl-0-hair-Cd8XSOvx.webp","assets/girl-0-sash-C_mjNcYE.webp","assets/girl-0-side-arms-CfspA1Ei.webp","assets/girl-0-side-bag-DMxeYgwk.webp","assets/girl-0-side-CgKCc3go.webp","assets/girl-0-side-Cq3flxBN.webp","assets/girl-0-side-hair-CC2-iE50.webp","assets/girl-0-side-sash-CRT35ezu.webp","assets/girl-0-up-arms-CWYybv0I.webp","assets/girl-0-up-bag-MqM0HpCj.webp","assets/girl-0-up-DHTfYjaU.webp","assets/girl-0-up-hair-DwgNEkTa.webp","assets/girl-0-up-sash-DvnHGm20.webp","assets/girl-0-up-xpqmsue4.webp","assets/girl-1-arms-DR7ncjg_.webp","assets/girl-1-bag-CEDfalR6.webp","assets/girl-1-BLR4SHvw.webp","assets/girl-1-D8Nj6q0H.webp","assets/girl-1-down-arms-BVAOAWm6.webp","assets/girl-1-down-bag-CV-6C0HN.webp","assets/girl-1-down-BndNCfTb.webp","assets/girl-1-down-BX7Anzoo.webp","assets/girl-1-down-hair-W52czIZr.webp","assets/girl-1-down-sash-fYVwYmZ7.webp","assets/girl-1-hair-B3Bfye3P.webp","assets/girl-1-sash-DBvdKHP4.webp","assets/girl-1-side-1comY8tR.webp","assets/girl-1-side-arms-Cf7V98_e.webp","assets/girl-1-side-bag-VOwUa_nP.webp","assets/girl-1-side-CmVKOsP3.webp","assets/girl-1-side-hair-HHpmj7jW.webp","assets/girl-1-side-sash-DZypseAg.webp","assets/girl-1-up-arms-CHkFw_Rz.webp","assets/girl-1-up-bag-CF3X5duC.webp","assets/girl-1-up-CkCgxn5i.webp","assets/girl-1-up-DiBveqlr.webp","assets/girl-1-up-hair-dGv7i28k.webp","assets/girl-1-up-sash-ngPhtrG3.webp","assets/girl-2-arms-bTScO0i3.webp","assets/girl-2-bag-B2dSQMnq.webp","assets/girl-2-DdOl-vvg.webp","assets/girl-2-down-arms-CEBHtUBc.webp","assets/girl-2-down-B0MzQnyZ.webp","assets/girl-2-down-bag-B17TXmjN.webp","assets/girl-2-down-CX-wL1UN.webp","assets/girl-2-down-hair-C5hvCf_e.webp","assets/girl-2-down-sash-CW71NAs5.webp","assets/girl-2-hair-Cntse9Um.webp","assets/girl-2-sash-hn2Wa07y.webp","assets/girl-2-side-arms-C1agXxFB.webp","assets/girl-2-side-bag-B4X-GBXv.webp","assets/girl-2-side-Cnh6-ngp.webp","assets/girl-2-side-hair-BzmyVpHp.webp","assets/girl-2-side-itxWD5R_.webp","assets/girl-2-side-sash-C_a72jy8.webp","assets/girl-2-up-arms-Cr87Ax5V.webp","assets/girl-2-up-bag-ncAUp2ED.webp","assets/girl-2-up-CJLkYvPS.webp","assets/girl-2-up-DPI9w4Jw.webp","assets/girl-2-up-hair-Be3rjSJh.webp","assets/girl-2-up-sash-BPd3qHQT.webp","assets/girl-2-xizbvrQg.webp","assets/girl-3-arms-BeyE5shs.webp","assets/girl-3-bag-BRpoi_Uf.webp","assets/girl-3-CS3GOIjP.webp","assets/girl-3-down-arms-DKBNeSOv.webp","assets/girl-3-down-bag-B1oPHWNh.webp","assets/girl-3-down-CCIOW9Ty.webp","assets/girl-3-down-Cg7eLoGt.webp","assets/girl-3-down-hair-CK2VJ9i2.webp","assets/girl-3-down-sash-jOoTs-XN.webp","assets/girl-3-hair-Dd2hnG-x.webp","assets/girl-3-sash-VDTAbiwF.webp","assets/girl-3-side-arms-yy1Dt4e8.webp","assets/girl-3-side-bag-BIcOvPcT.webp","assets/girl-3-side-BqSOTMVL.webp","assets/girl-3-side-h9xEDet0.webp","assets/girl-3-side-hair-Bd2LVJvE.webp","assets/girl-3-side-sash-DnPgfgn8.webp","assets/girl-3-up-arms-BCUWKrdb.webp","assets/girl-3-up-bag-C2GM4FRm.webp","assets/girl-3-up-BdhusGMG.webp","assets/girl-3-up-CTYtJq9X.webp","assets/girl-3-up-hair-DP9fSruy.webp","assets/girl-3-up-sash-hWFzJ4tv.webp","assets/girl-3-WcOhXmNw.webp","assets/girl-4-arms-B49YEKf0.webp","assets/girl-4-bag-BXc67N54.webp","assets/girl-4-BGTakj2p.webp","assets/girl-4-CadTc1d3.webp","assets/girl-4-down-arms-xwHKFVKP.webp","assets/girl-4-down-bag-n99n1DUa.webp","assets/girl-4-down-CP4IETgC.webp","assets/girl-4-down-DLZ31WPH.webp","assets/girl-4-down-hair-BosBKnkk.webp","assets/girl-4-down-sash-Dap9Arws.webp","assets/girl-4-hair-Di6UJ9SZ.webp","assets/girl-4-sash-CVgZG4T0.webp","assets/girl-4-side-arms-D2qFupkG.webp","assets/girl-4-side-bag-H7Alui_E.webp","assets/girl-4-side-C7NHI5sd.webp","assets/girl-4-side-DPRJgjgc.webp","assets/girl-4-side-hair-Cs0XkZJN.webp","assets/girl-4-side-sash-CmhNVDLw.webp","assets/girl-4-up-_GufFfOO.webp","assets/girl-4-up-arms-CsRn6JeF.webp","assets/girl-4-up-bag-r97blEAs.webp","assets/girl-4-up-Bl5_DNd8.webp","assets/girl-4-up-hair-DwyTNaTv.webp","assets/girl-4-up-sash-DYDMRBWn.webp","assets/gleaners-cloth-BlHIgRpA.webp","assets/gleaners-cloth-DuEputRe.webp","assets/goat-0dSPaaUb.webp","assets/goat-DhBLH8qg.webp","assets/goat-hBykiFPw.webp","assets/good-news-sandals-onF-cj6m.webp","assets/grain-JQxpPawx.webp","assets/guards-bronze-shield-BCC-Avon.webp","assets/hammered-gold-shield-BaGbir6O.webp","assets/hand-cakiqpdF.webp","assets/harp-C0XZo2MG.webp","assets/hat-straw-BR20IS-a.webp","assets/hat-straw-RJzw7HJx.webp","assets/haze-comes-DkCfwSr6.webp","assets/head-cloth-CpoPufNU.webp","assets/head-cloth-CUVTCEod.webp","assets/herald-BVFdfmt6.webp","assets/hill-sandals-DYSv3jgX.webp","assets/hill-town-BphqIz3o.webp","assets/hill-town-lamp-CySz2tR7.webp","assets/home-made-robe-Dy_cw7OK.webp","assets/homecoming-sandals-QKHew2iX.webp","assets/honeycomb-CFnjvnxE.webp","assets/hunters-bow-v1hyZlfU.webp","assets/index-D3ODdYDW.js","assets/index-k0OiebU4.css","assets/intermediate-BpO8fMFp.webp","assets/jars-DR-WsDIW.webp","assets/keeper-D-1R8Fka.webp","assets/kerchief-rose-BavW3gO7.webp","assets/kerchief-rose-WGzQLUbY.webp","assets/kings-army-shield-Cl-XPH4L.webp","assets/knot-CfGznH9I.webp","assets/lamb-DHppy56E.webp","assets/lamb-qZISJOUt.webp","assets/lamp-BLUorbr_.webp","assets/lamp-Cvng-cAa.webp","assets/lamp-given-dSOg9WZU.webp","assets/lamp-oil-BOYUzPmS.webp","assets/lamp-stone-MXvEF5iU.webp","assets/lampkeepers-staff-BVoZsmAF.webp","assets/lamppost-BpOA4L3U.webp","assets/lamps-lit-C1kV9Sqw.webp","assets/lampstand-CG4Wyhwv.webp","assets/leather-belt-CsPbdObz.webp","assets/left-handers-sling-DwDuiWXg.webp","assets/leopard-Bc6uv_jj.webp","assets/leopard-e5ezRafh.webp","assets/lionCub-CCFQEHSR.webp","assets/lionCub-zhhhEJDE.webp","assets/long-hide-shield-DjAGgaX0.webp","assets/long-march-horn-CNgMhghP.webp","assets/long-night-belt-CA_WrgAp.webp","assets/loopRope-CifoJGW2.webp","assets/lost-in-the-haze-xCUd1SF6.webp","assets/mantle-blue-CqwFZiJQ.webp","assets/mantle-blue-DgeeZykL.webp","assets/mantle-festival-CsOzXZ9G.webp","assets/mantle-festival-DlZQrF7N.webp","assets/marker-Czto2WHz.webp","assets/marshal-C2PUfE0_.webp","assets/maskMoth-BO2MIQCq.webp","assets/mason-CnP2H1sK.webp","assets/mat-aZXs4Vwq.webp","assets/mat-rolled-Cp01YWyK.webp","assets/mat-rolled-r6SVTczJ.webp","assets/merchants-sash-CsMxaHnr.webp","assets/mosaic-scattered-CHlZw-Nf.webp","assets/mosaic-whole-B-IPsH3J.webp","assets/mother-DcWQveOu.webp","assets/mountains-DK8ezTqR.webp","assets/neck-cloth-C4oFFiGe.webp","assets/neck-cloth-CKOVTLZP.webp","assets/night-room-DIEjysQ3.webp","assets/night-watch-torch-CyB5ebO7.webp","assets/oiled-shield-BnkaF3r8.webp","assets/oldMan-CHpWxDOB.webp","assets/olive-grove-C4tu1vWG.webp","assets/olive-leaf-collar-CPXXMiDQ.webp","assets/owl-CJYFQFOo.webp","assets/owl-CSh9Z8fV.webp","assets/ox-goad-Cniyq8CH.webp","assets/ox-sBMtG_bM.webp","assets/ox-sFn1130w.webp","assets/pack-Do8G68Jt.webp","assets/pan-rePrOpdO.webp","assets/panel-BQ_GHoyi.webp","assets/parchments-sKCUYF-U.webp","assets/peddler-BQVhd1tU.webp","assets/pigeon-DKN6jQeV.webp","assets/pilgrims-sandals-_ZTIQu9E.webp","assets/pocket-belt-CGt3rC4B.webp","assets/porch-empty-C6p8mp4O.webp","assets/porch-lit-mFJ4El4Z.webp","assets/practice-D-JeHAUu.webp","assets/provisioner-DRxNNWmj.webp","assets/pruning-hook-MenWeW1x.webp","assets/purple-mantle-5FWvd8iS.webp","assets/quail-B44W4YA9.webp","assets/quail-BMai13L8.webp","assets/quarrymans-hammer-BtQh--jg.webp","assets/raisin-cluster-DSVIKd0F.webp","assets/raven-B5KZlN1e.webp","assets/raven-DoBSGgn9.webp","assets/red-shield-BbJSnQTw.webp","assets/riding-saddlecloth-DDAzguWs.webp","assets/river-BVhnx74w.webp","assets/road-ahead-BdLM1oIq.webp","assets/road-sandals-ZeSKhoDF.webp","assets/roasted-grain-BLZ9CamG.webp","assets/robe-and-staff-CqEmDuqP.webp","assets/rock-CDmj-91v.webp","assets/rockBadger-9AqnP5ei.webp","assets/rockBadger-BmwZ_0gQ.webp","assets/rod-and-staff-B4spFVnN.webp","assets/rod-and-staff-DPdLUX0x.webp","assets/room-flame-DcKn4HXz.webp","assets/room-gate-CWLYEuNT.webp","assets/room-lift-CqMUGuT3.webp","assets/room-light-DRkWca55.webp","assets/room-open-Fi_8bNJQ.webp","assets/room-scales-C-k7gsSG.webp","assets/room-signs-Drb-GLJI.webp","assets/room-stair-C9bHCEUM.webp","assets/room-story-mCEb3MRT.webp","assets/rumorWhirl-Bm7ktmeU.webp","assets/runners-girdle-dyo7XNMs.webp","assets/runners-wreath-ChkFJhEI.webp","assets/runners-wreath-DyiaIN3W.webp","assets/sack-CdkMTTTa.webp","assets/saddle-blanket-BxIXWq55.webp","assets/sash-purple-1jkWoQj2.webp","assets/sash-rose-Cuf0lQOj.webp","assets/sash-rose-DEuprIPB.webp","assets/sash-saffron-DbF3sJlp.webp","assets/sash-scarlet-CRFHqKwY.webp","assets/scarf-checked-bqCSepw4.webp","assets/scarf-checked-cD8KIYT7.webp","assets/scarf-saffron-BQ1JU2w_.webp","assets/scarf-saffron-DP3R781H.webp","assets/scarlet-cord-DUSwj7Mq.webp","assets/scarlet-winter-cloak-Ci9jV4l7.webp","assets/scholar-DF06bfqh.webp","assets/scribe-B3__nkRX.webp","assets/scribes-scroll-BrClKxWd.webp","assets/scribes-scroll-BuPkcPxE.webp","assets/sealed-BWEzKB1z.webp","assets/shadeLantern-DExNDP_J.webp","assets/shawl-purple-Bl6vmSDY.webp","assets/shawl-purple-DO87wDlU.webp","assets/shawl-rose-CYUBBPAB.webp","assets/shawl-rose-DNRPid-5.webp","assets/sheepskin-coat-nmM8pWrx.webp","assets/shepherds-harp-C5EPjSWM.webp","assets/shepherds-sling-BfSyK-JQ.webp","assets/shepherds-sling-CXkasVDO.webp","assets/smooth-stones-D67r7Ktj.webp","assets/sowers-seed-bag-BRiViy1K.webp","assets/sparrow-CG_RSwG_.webp","assets/sparrow-DjZ34yhX.webp","assets/stableKeeper-DBuAhMWY.webp","assets/starter-DxYfe9G3.webp","assets/stone-2a-CDBbq2ZP.webp","assets/stone-2b-DFu7rMS0.webp","assets/stone-3a-B2d0JkL8.webp","assets/stone-3b-Bm_kqCAH.webp","assets/stone-4a-qjaTQeTu.webp","assets/stone-4b-JPI0hC9o.webp","assets/stone-5a-BVr-CDB5.webp","assets/stone-5b-mKftE20Q.webp","assets/storehouse-robe-bnfF2wFl.webp","assets/stork-DRy2hvQf.webp","assets/stork-x_zOTL-r.webp","assets/straw-and-feed-CTTFNu2t.webp","assets/strawling-a2fr3wst.webp","assets/sturdy-sandals-GObvwEjA.webp","assets/swallow-DaGlbvH_.webp","assets/swallow-DRGI7_Ta.webp","assets/tassels-of-remembrance-CF2JvTWz.webp","assets/tekoa-mantle-DuBiYa4q.webp","assets/tentmaker-C6XhgU1Y.webp","assets/tentmakers-belt-COVMrTJD.webp","assets/the-bowl-QW3L9A3k.webp","assets/the-supper-Br3ls6Og.webp","assets/theme-CF-a_cbC.css","assets/theme-DptefoZD.js","assets/thornBramble-DPCDFYjD.webp","assets/threefold-cord-BlhBkwyJ.webp","assets/torch-and-jar-ehoNEZae.webp","assets/torn-net-belt-BqLHroHL.webp","assets/Tower-CIbaljN7.css","assets/Tower-DFW-bjIA.js","assets/tower-shield-LLbeeHyT.webp","assets/travelers-cloak-DGNNJoC5.webp","assets/travelers-pack-DwCpOooO.webp","assets/traveller-BrHcIITU.webp","assets/tread-D9HxdV4V.webp","assets/treasury-booth-bixh2uQV.webp","assets/tribesmans-shield-DWymuW5S.webp","assets/turban-BKqY-260.webp","assets/turban-CUeeEAWG.webp","assets/twistedScroll-Jme0KP-f.webp","assets/two-edged-sword-DBcrHGYM.webp","assets/two-on-the-bridge-Bky2rbz-.webp","assets/veil-white-3Z21xLrx.webp","assets/veil-white-c7tq5E02.webp","assets/vollkorn-cyrillic-ext-wght-normal-DfHzbh16.woff2","assets/vollkorn-cyrillic-wght-normal-CrlE_Luh.woff2","assets/vollkorn-greek-wght-normal-DdgGz9RZ.woff2","assets/vollkorn-latin-ext-wght-normal-Bl43Bk3j.woff2","assets/vollkorn-latin-wght-normal-D3zi8uFD.woff2","assets/vollkorn-vietnamese-wght-normal-BsUhgPLT.woff2","assets/wall-BBuIzcpb.webp","assets/wall-DQTciZCP.webp","assets/wall-gap-BLKIiDeF.webp","assets/warhorse-BLb3jqxd.webp","assets/warhorse-vRcMoqd4.webp","assets/watchmans-spear-B4HBSPsT.webp","assets/watchmans-spear-CTqg3aM3.webp","assets/watchmans-trumpet-Dh1Z28gN.webp","assets/water-skin-BOhX1lSc.webp","assets/watering-jars-CeM3UpW9.webp","assets/widow-TdH_VIK5.webp","assets/windVane-6Q6xDfpt.webp","assets/winnowing-fork-DaTsqaFI.webp","assets/wool-DglLsWzc.webp","assets/world-map-CdJxu1XW.webp","assets/wound-turban-D08pVF5v.webp","assets/wound-turban-oAXnPiMc.webp","assets/wreath-almond-BuB5M6LS.webp","assets/wreath-almond-C0bdFBMs.webp","assets/wreath-meadow-CnpF2TjV.webp","assets/wreath-meadow-PUdAbBN7.webp","assets/wreath-olive-D40UjApr.webp","assets/wreath-olive-DAuhp4FS.webp","assets/wreath-vine-BW3jka_U.webp","assets/wreath-vine-rkb5N3AE.webp","assets/youngerBrother-y2hM-4ED.webp","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","manifest.webmanifest"],"later":["assets/arena-ST1buH5p.webp","assets/battle-C8ryWfed.mp3","assets/clearing-CbvWnQPy.webp","assets/games-CFWKTJFQ.mp3","assets/marketStreet-tGy0_N4U.webp","assets/oldTrees-RS1vW8ak.webp","assets/porch-D24qhOP3.mp3","assets/readingRoom-2wa4QfDR.webp","assets/road-CsgRaSnX.mp3","assets/scrolls-CPHdENoo.mp3","assets/scrollsGallery-C7VFW3Ec.webp","assets/scrollsHall-BFLEs7CZ.webp","assets/shinar-CDQUTVr9.webp","assets/square-CdDpxT7A.mp3","assets/square-COCEi13d.webp","assets/stadium-DdZDvRhi.webp","assets/street-D18UEbn8.mp3","assets/teachingPorch-Bqu9nqSn.webp","assets/tower-DiY9Mkbr.mp3","assets/trailhead-DVxp8Ldb.webp","assets/villageGate-DwdZlam7.webp","assets/villageRoad-CdqQ-q5C.webp"]};

const scope = self.registration.scope; // where the game lives, ending in "/"
const at = (path) => new URL(path, scope).href;
const PAGE = at("./");
const MINE = `apologion ${new URL(scope).pathname} `; // two copies of the game on one origin keep apart
const CORE = `${MINE}core ${BUILD.version}`;
const LATER = `${MINE}pictures`; // kept from build to build: a map that has not changed is not fetched again
const core = new Set(BUILD.core.map(at));
const later = new Set(BUILD.later.map(at));
const SLOW = 4000; // how long the page waits for the network before the kept copy is shown

// A response that can be kept and handed out again.
const whole = (response) => response.ok && response.status === 200;
async function plain(response) {
  // a page that arrived by a redirect cannot be handed to a navigation as it is
  if (!response.redirected) return response;
  return new Response(await response.blob(), { status: response.status, statusText: response.statusText, headers: response.headers });
}

async function keepCore() {
  const cache = await caches.open(CORE);
  const fresh = async (url, how) => {
    const response = await fetch(new Request(url, { cache: how, priority: "low" }));
    if (!whole(response)) throw new Error(`${url} answered ${response.status}`);
    await cache.put(url, await plain(response));
  };
  const keep = async (path) => {
    const url = at(path);
    const named = path.startsWith(BUILD.named); // the name holds a hash of the contents
    const had = named ? await caches.match(url) : undefined; // the last build may already hold this very file
    if (had) return cache.put(url, had);
    return fresh(url, named ? "default" : "no-cache");
  };
  await fresh(PAGE, "no-cache");
  for (const path of BUILD.core) await keep(path); // one that cannot be had, and the build is not whole: the browser tries again another time
}

async function clearOld() {
  for (const name of await caches.keys()) {
    if (name.startsWith(`${MINE}core `) && name !== CORE) await caches.delete(name);
  }
  const pictures = await caches.open(LATER);
  for (const request of await pictures.keys()) {
    if (!later.has(request.url)) await pictures.delete(request);
  }
}

// The page: the network first, the kept copy when the network fails or is too slow.
// "no-cache" has the browser ask the server whether its own copy of the page is still the
// newest (a short question, usually answered "yes"), so a new build shows on the very next visit.
async function page(request) {
  const kept = await caches.match(PAGE, { cacheName: CORE });
  if (!kept) return fetch(request);
  let timer;
  const slow = new Promise((resolve) => { timer = setTimeout(() => resolve(kept), SLOW); });
  const live = fetch(new Request(request.url, { cache: "no-cache" })).then((response) => (response.ok ? plain(response) : kept), () => kept);
  const answer = await Promise.race([live, slow]);
  clearTimeout(timer);
  return answer;
}

// A kept file: the kept copy first; otherwise the network, and keep what comes back.
async function file(event, name, url) {
  const cache = await caches.open(name);
  const kept = await cache.match(url);
  if (kept) return kept;
  const response = await fetch(event.request);
  if (whole(response) && response.type === "basic") event.waitUntil(cache.put(url, response.clone()).catch(() => {}));
  return response;
}

// Part of a kept file, as the "range" of the request asks: "bytes=0-", "bytes=100-199", "bytes=-500".
// Music is asked for this way. A range that cannot be read gets the whole file, which is allowed.
async function part(request, name, url) {
  const cache = await caches.open(name);
  const kept = await cache.match(url);
  if (!kept) return fetch(request); // not kept yet: the network answers the part itself
  const asked = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get("range") ?? "").trim());
  if (!asked || (asked[1] === "" && asked[2] === "")) return kept;
  const all = await kept.blob();
  const size = all.size;
  const start = asked[1] === "" ? Math.max(0, size - Number(asked[2])) : Number(asked[1]);
  const end = asked[1] === "" || asked[2] === "" ? size - 1 : Math.min(Number(asked[2]), size - 1);
  if (start >= size || start > end) return new Response(null, { status: 416, statusText: "Range Not Satisfiable", headers: { "Content-Range": `bytes */${size}` } });
  const type = kept.headers.get("Content-Type") ?? all.type;
  const headers = { "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" };
  if (type) headers["Content-Type"] = type;
  return new Response(all.slice(start, end + 1, type), { status: 206, statusText: "Partial Content", headers });
}

// The rest of the large pictures, one at a time, the ones the page has already shown first.
async function fill(first) {
  const cache = await caches.open(LATER);
  const seen = new Set(Array.isArray(first) ? first.filter((url) => typeof url === "string") : []);
  const order = [...later].sort((a, b) => Number(seen.has(b)) - Number(seen.has(a)));
  for (const url of order) {
    if (await cache.match(url)) continue;
    try {
      const response = await fetch(new Request(url, { priority: "low" }));
      if (whole(response)) await cache.put(url, response);
    } catch {
      return; // no network just now: the next visit carries on
    }
  }
}

self.addEventListener("install", (event) => event.waitUntil(keepCore()));
self.addEventListener("activate", (event) => event.waitUntil(clearOld().then(() => self.clients.claim())));
// Whether every one of a page's own files (its code and styles) is a file of this build.
const mine = (files) => Array.isArray(files) && files.length > 0 && files.every((url) => typeof url === "string" && core.has(url.split(/[?#]/)[0]));
self.addEventListener("message", (event) => {
  const said = event.data;
  if (!said) return;
  if (said.type === "fill") event.waitUntil(fill(said.first));
  // A page asks this build to stop waiting and take over, and says which files it is running.
  // Only if they are this build's: then nothing the open page still needs is deleted under it.
  if (said.type === "takeOver" && mine(said.code)) event.waitUntil(self.skipWaiting());
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // another origin: not ours to answer or to keep
  const plainUrl = url.origin + url.pathname;
  if (request.headers.has("range")) {
    if (core.has(plainUrl)) event.respondWith(part(request, CORE, plainUrl));
    else if (later.has(plainUrl)) event.respondWith(part(request, LATER, plainUrl));
    return;
  }
  if (request.mode === "navigate") {
    if (plainUrl === PAGE || plainUrl === at("index.html")) event.respondWith(page(request));
    return;
  }
  if (core.has(plainUrl)) event.respondWith(file(event, CORE, plainUrl));
  else if (later.has(plainUrl)) event.respondWith(file(event, LATER, plainUrl));
});
