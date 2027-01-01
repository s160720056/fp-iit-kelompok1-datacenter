/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 52.0, "minX": 0.0, "maxY": 30340.0, "series": [{"data": [[0.0, 52.0], [0.1, 60.0], [0.2, 61.0], [0.3, 62.0], [0.4, 70.0], [0.5, 85.0], [0.6, 85.0], [0.7, 85.0], [0.8, 87.0], [0.9, 108.0], [1.0, 109.0], [1.1, 116.0], [1.2, 119.0], [1.3, 125.0], [1.4, 127.0], [1.5, 127.0], [1.6, 129.0], [1.7, 132.0], [1.8, 140.0], [1.9, 141.0], [2.0, 142.0], [2.1, 145.0], [2.2, 145.0], [2.3, 149.0], [2.4, 153.0], [2.5, 153.0], [2.6, 153.0], [2.7, 160.0], [2.8, 161.0], [2.9, 163.0], [3.0, 166.0], [3.1, 173.0], [3.2, 176.0], [3.3, 177.0], [3.4, 177.0], [3.5, 177.0], [3.6, 179.0], [3.7, 179.0], [3.8, 183.0], [3.9, 184.0], [4.0, 185.0], [4.1, 186.0], [4.2, 186.0], [4.3, 186.0], [4.4, 188.0], [4.5, 188.0], [4.6, 189.0], [4.7, 190.0], [4.8, 193.0], [4.9, 193.0], [5.0, 195.0], [5.1, 196.0], [5.2, 203.0], [5.3, 204.0], [5.4, 206.0], [5.5, 207.0], [5.6, 209.0], [5.7, 211.0], [5.8, 211.0], [5.9, 212.0], [6.0, 215.0], [6.1, 215.0], [6.2, 216.0], [6.3, 217.0], [6.4, 218.0], [6.5, 219.0], [6.6, 219.0], [6.7, 221.0], [6.8, 221.0], [6.9, 223.0], [7.0, 224.0], [7.1, 227.0], [7.2, 228.0], [7.3, 230.0], [7.4, 230.0], [7.5, 230.0], [7.6, 231.0], [7.7, 231.0], [7.8, 231.0], [7.9, 232.0], [8.0, 233.0], [8.1, 233.0], [8.2, 235.0], [8.3, 235.0], [8.4, 235.0], [8.5, 236.0], [8.6, 237.0], [8.7, 238.0], [8.8, 240.0], [8.9, 241.0], [9.0, 241.0], [9.1, 241.0], [9.2, 244.0], [9.3, 245.0], [9.4, 245.0], [9.5, 246.0], [9.6, 246.0], [9.7, 248.0], [9.8, 248.0], [9.9, 249.0], [10.0, 250.0], [10.1, 251.0], [10.2, 252.0], [10.3, 252.0], [10.4, 252.0], [10.5, 253.0], [10.6, 254.0], [10.7, 255.0], [10.8, 256.0], [10.9, 257.0], [11.0, 257.0], [11.1, 258.0], [11.2, 259.0], [11.3, 259.0], [11.4, 259.0], [11.5, 260.0], [11.6, 261.0], [11.7, 263.0], [11.8, 265.0], [11.9, 266.0], [12.0, 267.0], [12.1, 267.0], [12.2, 268.0], [12.3, 269.0], [12.4, 270.0], [12.5, 270.0], [12.6, 270.0], [12.7, 270.0], [12.8, 272.0], [12.9, 273.0], [13.0, 273.0], [13.1, 273.0], [13.2, 274.0], [13.3, 276.0], [13.4, 278.0], [13.5, 278.0], [13.6, 279.0], [13.7, 279.0], [13.8, 281.0], [13.9, 283.0], [14.0, 284.0], [14.1, 286.0], [14.2, 287.0], [14.3, 289.0], [14.4, 289.0], [14.5, 290.0], [14.6, 290.0], [14.7, 291.0], [14.8, 292.0], [14.9, 292.0], [15.0, 293.0], [15.1, 294.0], [15.2, 294.0], [15.3, 297.0], [15.4, 297.0], [15.5, 298.0], [15.6, 300.0], [15.7, 301.0], [15.8, 301.0], [15.9, 303.0], [16.0, 303.0], [16.1, 303.0], [16.2, 304.0], [16.3, 304.0], [16.4, 304.0], [16.5, 306.0], [16.6, 307.0], [16.7, 307.0], [16.8, 308.0], [16.9, 308.0], [17.0, 308.0], [17.1, 308.0], [17.2, 309.0], [17.3, 310.0], [17.4, 311.0], [17.5, 313.0], [17.6, 314.0], [17.7, 314.0], [17.8, 314.0], [17.9, 315.0], [18.0, 315.0], [18.1, 316.0], [18.2, 317.0], [18.3, 317.0], [18.4, 318.0], [18.5, 319.0], [18.6, 319.0], [18.7, 319.0], [18.8, 319.0], [18.9, 322.0], [19.0, 322.0], [19.1, 323.0], [19.2, 323.0], [19.3, 325.0], [19.4, 325.0], [19.5, 325.0], [19.6, 325.0], [19.7, 326.0], [19.8, 326.0], [19.9, 327.0], [20.0, 328.0], [20.1, 330.0], [20.2, 332.0], [20.3, 332.0], [20.4, 332.0], [20.5, 334.0], [20.6, 335.0], [20.7, 336.0], [20.8, 337.0], [20.9, 337.0], [21.0, 337.0], [21.1, 339.0], [21.2, 339.0], [21.3, 340.0], [21.4, 340.0], [21.5, 343.0], [21.6, 343.0], [21.7, 346.0], [21.8, 347.0], [21.9, 347.0], [22.0, 349.0], [22.1, 349.0], [22.2, 349.0], [22.3, 350.0], [22.4, 351.0], [22.5, 351.0], [22.6, 351.0], [22.7, 351.0], [22.8, 352.0], [22.9, 353.0], [23.0, 354.0], [23.1, 355.0], [23.2, 356.0], [23.3, 357.0], [23.4, 357.0], [23.5, 357.0], [23.6, 358.0], [23.7, 358.0], [23.8, 359.0], [23.9, 359.0], [24.0, 360.0], [24.1, 360.0], [24.2, 360.0], [24.3, 360.0], [24.4, 361.0], [24.5, 362.0], [24.6, 363.0], [24.7, 364.0], [24.8, 365.0], [24.9, 368.0], [25.0, 369.0], [25.1, 372.0], [25.2, 376.0], [25.3, 377.0], [25.4, 378.0], [25.5, 378.0], [25.6, 379.0], [25.7, 379.0], [25.8, 380.0], [25.9, 381.0], [26.0, 381.0], [26.1, 381.0], [26.2, 382.0], [26.3, 382.0], [26.4, 386.0], [26.5, 386.0], [26.6, 386.0], [26.7, 387.0], [26.8, 387.0], [26.9, 388.0], [27.0, 389.0], [27.1, 389.0], [27.2, 390.0], [27.3, 391.0], [27.4, 391.0], [27.5, 392.0], [27.6, 392.0], [27.7, 393.0], [27.8, 393.0], [27.9, 395.0], [28.0, 395.0], [28.1, 399.0], [28.2, 399.0], [28.3, 400.0], [28.4, 402.0], [28.5, 402.0], [28.6, 403.0], [28.7, 404.0], [28.8, 405.0], [28.9, 406.0], [29.0, 407.0], [29.1, 407.0], [29.2, 409.0], [29.3, 410.0], [29.4, 410.0], [29.5, 410.0], [29.6, 413.0], [29.7, 413.0], [29.8, 414.0], [29.9, 418.0], [30.0, 419.0], [30.1, 420.0], [30.2, 422.0], [30.3, 423.0], [30.4, 424.0], [30.5, 424.0], [30.6, 426.0], [30.7, 427.0], [30.8, 428.0], [30.9, 429.0], [31.0, 430.0], [31.1, 430.0], [31.2, 431.0], [31.3, 431.0], [31.4, 431.0], [31.5, 433.0], [31.6, 436.0], [31.7, 437.0], [31.8, 437.0], [31.9, 437.0], [32.0, 437.0], [32.1, 438.0], [32.2, 441.0], [32.3, 441.0], [32.4, 441.0], [32.5, 442.0], [32.6, 445.0], [32.7, 446.0], [32.8, 446.0], [32.9, 446.0], [33.0, 450.0], [33.1, 450.0], [33.2, 451.0], [33.3, 452.0], [33.4, 452.0], [33.5, 453.0], [33.6, 454.0], [33.7, 455.0], [33.8, 455.0], [33.9, 456.0], [34.0, 459.0], [34.1, 460.0], [34.2, 461.0], [34.3, 463.0], [34.4, 463.0], [34.5, 466.0], [34.6, 467.0], [34.7, 469.0], [34.8, 469.0], [34.9, 469.0], [35.0, 470.0], [35.1, 471.0], [35.2, 473.0], [35.3, 473.0], [35.4, 475.0], [35.5, 475.0], [35.6, 475.0], [35.7, 475.0], [35.8, 476.0], [35.9, 479.0], [36.0, 480.0], [36.1, 480.0], [36.2, 480.0], [36.3, 480.0], [36.4, 481.0], [36.5, 481.0], [36.6, 481.0], [36.7, 482.0], [36.8, 483.0], [36.9, 487.0], [37.0, 487.0], [37.1, 487.0], [37.2, 487.0], [37.3, 487.0], [37.4, 488.0], [37.5, 488.0], [37.6, 488.0], [37.7, 488.0], [37.8, 489.0], [37.9, 491.0], [38.0, 492.0], [38.1, 493.0], [38.2, 494.0], [38.3, 496.0], [38.4, 496.0], [38.5, 497.0], [38.6, 498.0], [38.7, 499.0], [38.8, 499.0], [38.9, 500.0], [39.0, 500.0], [39.1, 500.0], [39.2, 501.0], [39.3, 502.0], [39.4, 503.0], [39.5, 505.0], [39.6, 505.0], [39.7, 509.0], [39.8, 510.0], [39.9, 511.0], [40.0, 511.0], [40.1, 511.0], [40.2, 512.0], [40.3, 513.0], [40.4, 517.0], [40.5, 517.0], [40.6, 519.0], [40.7, 519.0], [40.8, 520.0], [40.9, 520.0], [41.0, 521.0], [41.1, 522.0], [41.2, 524.0], [41.3, 525.0], [41.4, 526.0], [41.5, 526.0], [41.6, 528.0], [41.7, 529.0], [41.8, 529.0], [41.9, 531.0], [42.0, 531.0], [42.1, 534.0], [42.2, 535.0], [42.3, 536.0], [42.4, 540.0], [42.5, 540.0], [42.6, 541.0], [42.7, 541.0], [42.8, 542.0], [42.9, 542.0], [43.0, 543.0], [43.1, 544.0], [43.2, 545.0], [43.3, 546.0], [43.4, 546.0], [43.5, 548.0], [43.6, 549.0], [43.7, 550.0], [43.8, 553.0], [43.9, 553.0], [44.0, 554.0], [44.1, 558.0], [44.2, 558.0], [44.3, 560.0], [44.4, 562.0], [44.5, 562.0], [44.6, 562.0], [44.7, 563.0], [44.8, 566.0], [44.9, 567.0], [45.0, 567.0], [45.1, 569.0], [45.2, 569.0], [45.3, 569.0], [45.4, 570.0], [45.5, 570.0], [45.6, 576.0], [45.7, 579.0], [45.8, 580.0], [45.9, 582.0], [46.0, 584.0], [46.1, 585.0], [46.2, 587.0], [46.3, 587.0], [46.4, 587.0], [46.5, 588.0], [46.6, 589.0], [46.7, 593.0], [46.8, 596.0], [46.9, 598.0], [47.0, 599.0], [47.1, 600.0], [47.2, 600.0], [47.3, 601.0], [47.4, 602.0], [47.5, 604.0], [47.6, 607.0], [47.7, 607.0], [47.8, 611.0], [47.9, 611.0], [48.0, 612.0], [48.1, 613.0], [48.2, 614.0], [48.3, 615.0], [48.4, 617.0], [48.5, 618.0], [48.6, 619.0], [48.7, 622.0], [48.8, 626.0], [48.9, 627.0], [49.0, 627.0], [49.1, 627.0], [49.2, 628.0], [49.3, 631.0], [49.4, 633.0], [49.5, 634.0], [49.6, 634.0], [49.7, 638.0], [49.8, 640.0], [49.9, 642.0], [50.0, 644.0], [50.1, 647.0], [50.2, 649.0], [50.3, 650.0], [50.4, 650.0], [50.5, 652.0], [50.6, 654.0], [50.7, 655.0], [50.8, 656.0], [50.9, 659.0], [51.0, 659.0], [51.1, 663.0], [51.2, 666.0], [51.3, 669.0], [51.4, 670.0], [51.5, 672.0], [51.6, 674.0], [51.7, 674.0], [51.8, 675.0], [51.9, 675.0], [52.0, 677.0], [52.1, 678.0], [52.2, 679.0], [52.3, 680.0], [52.4, 681.0], [52.5, 684.0], [52.6, 688.0], [52.7, 690.0], [52.8, 690.0], [52.9, 692.0], [53.0, 692.0], [53.1, 692.0], [53.2, 693.0], [53.3, 694.0], [53.4, 694.0], [53.5, 696.0], [53.6, 701.0], [53.7, 702.0], [53.8, 702.0], [53.9, 706.0], [54.0, 707.0], [54.1, 710.0], [54.2, 712.0], [54.3, 713.0], [54.4, 719.0], [54.5, 720.0], [54.6, 721.0], [54.7, 721.0], [54.8, 722.0], [54.9, 724.0], [55.0, 726.0], [55.1, 728.0], [55.2, 729.0], [55.3, 735.0], [55.4, 736.0], [55.5, 738.0], [55.6, 740.0], [55.7, 741.0], [55.8, 747.0], [55.9, 753.0], [56.0, 754.0], [56.1, 757.0], [56.2, 758.0], [56.3, 759.0], [56.4, 759.0], [56.5, 762.0], [56.6, 763.0], [56.7, 764.0], [56.8, 765.0], [56.9, 766.0], [57.0, 770.0], [57.1, 777.0], [57.2, 779.0], [57.3, 779.0], [57.4, 782.0], [57.5, 782.0], [57.6, 786.0], [57.7, 789.0], [57.8, 789.0], [57.9, 790.0], [58.0, 790.0], [58.1, 790.0], [58.2, 790.0], [58.3, 792.0], [58.4, 792.0], [58.5, 793.0], [58.6, 796.0], [58.7, 799.0], [58.8, 807.0], [58.9, 807.0], [59.0, 807.0], [59.1, 810.0], [59.2, 813.0], [59.3, 815.0], [59.4, 815.0], [59.5, 817.0], [59.6, 820.0], [59.7, 821.0], [59.8, 821.0], [59.9, 822.0], [60.0, 822.0], [60.1, 828.0], [60.2, 829.0], [60.3, 831.0], [60.4, 832.0], [60.5, 832.0], [60.6, 835.0], [60.7, 837.0], [60.8, 838.0], [60.9, 838.0], [61.0, 839.0], [61.1, 840.0], [61.2, 844.0], [61.3, 851.0], [61.4, 854.0], [61.5, 857.0], [61.6, 859.0], [61.7, 860.0], [61.8, 861.0], [61.9, 866.0], [62.0, 866.0], [62.1, 873.0], [62.2, 874.0], [62.3, 883.0], [62.4, 884.0], [62.5, 885.0], [62.6, 887.0], [62.7, 889.0], [62.8, 889.0], [62.9, 892.0], [63.0, 892.0], [63.1, 894.0], [63.2, 898.0], [63.3, 900.0], [63.4, 907.0], [63.5, 908.0], [63.6, 909.0], [63.7, 910.0], [63.8, 911.0], [63.9, 922.0], [64.0, 928.0], [64.1, 930.0], [64.2, 933.0], [64.3, 939.0], [64.4, 941.0], [64.5, 945.0], [64.6, 947.0], [64.7, 950.0], [64.8, 950.0], [64.9, 956.0], [65.0, 962.0], [65.1, 963.0], [65.2, 966.0], [65.3, 966.0], [65.4, 967.0], [65.5, 968.0], [65.6, 969.0], [65.7, 974.0], [65.8, 987.0], [65.9, 989.0], [66.0, 995.0], [66.1, 1003.0], [66.2, 1009.0], [66.3, 1019.0], [66.4, 1023.0], [66.5, 1023.0], [66.6, 1024.0], [66.7, 1029.0], [66.8, 1034.0], [66.9, 1038.0], [67.0, 1053.0], [67.1, 1055.0], [67.2, 1056.0], [67.3, 1058.0], [67.4, 1060.0], [67.5, 1071.0], [67.6, 1071.0], [67.7, 1078.0], [67.8, 1083.0], [67.9, 1087.0], [68.0, 1089.0], [68.1, 1094.0], [68.2, 1096.0], [68.3, 1117.0], [68.4, 1119.0], [68.5, 1125.0], [68.6, 1140.0], [68.7, 1145.0], [68.8, 1154.0], [68.9, 1156.0], [69.0, 1165.0], [69.1, 1171.0], [69.2, 1176.0], [69.3, 1182.0], [69.4, 1189.0], [69.5, 1193.0], [69.6, 1194.0], [69.7, 1194.0], [69.8, 1199.0], [69.9, 1200.0], [70.0, 1208.0], [70.1, 1223.0], [70.2, 1234.0], [70.3, 1239.0], [70.4, 1272.0], [70.5, 1275.0], [70.6, 1281.0], [70.7, 1283.0], [70.8, 1284.0], [70.9, 1292.0], [71.0, 1294.0], [71.1, 1300.0], [71.2, 1311.0], [71.3, 1316.0], [71.4, 1319.0], [71.5, 1331.0], [71.6, 1332.0], [71.7, 1341.0], [71.8, 1354.0], [71.9, 1366.0], [72.0, 1374.0], [72.1, 1379.0], [72.2, 1385.0], [72.3, 1396.0], [72.4, 1398.0], [72.5, 1407.0], [72.6, 1412.0], [72.7, 1413.0], [72.8, 1424.0], [72.9, 1437.0], [73.0, 1445.0], [73.1, 1449.0], [73.2, 1457.0], [73.3, 1458.0], [73.4, 1478.0], [73.5, 1478.0], [73.6, 1497.0], [73.7, 1507.0], [73.8, 1513.0], [73.9, 1514.0], [74.0, 1515.0], [74.1, 1519.0], [74.2, 1567.0], [74.3, 1583.0], [74.4, 1589.0], [74.5, 1600.0], [74.6, 1619.0], [74.7, 1624.0], [74.8, 1626.0], [74.9, 1639.0], [75.0, 1647.0], [75.1, 1651.0], [75.2, 1651.0], [75.3, 1659.0], [75.4, 1677.0], [75.5, 1680.0], [75.6, 1683.0], [75.7, 1688.0], [75.8, 1707.0], [75.9, 1726.0], [76.0, 1744.0], [76.1, 1746.0], [76.2, 1751.0], [76.3, 1799.0], [76.4, 1810.0], [76.5, 1817.0], [76.6, 1820.0], [76.7, 1825.0], [76.8, 1830.0], [76.9, 1835.0], [77.0, 1835.0], [77.1, 1840.0], [77.2, 1863.0], [77.3, 1867.0], [77.4, 1868.0], [77.5, 1882.0], [77.6, 1894.0], [77.7, 1894.0], [77.8, 1902.0], [77.9, 1968.0], [78.0, 1973.0], [78.1, 1984.0], [78.2, 1998.0], [78.3, 1998.0], [78.4, 2022.0], [78.5, 2022.0], [78.6, 2031.0], [78.7, 2083.0], [78.8, 2093.0], [78.9, 2097.0], [79.0, 2126.0], [79.1, 2127.0], [79.2, 2159.0], [79.3, 2191.0], [79.4, 2211.0], [79.5, 2220.0], [79.6, 2225.0], [79.7, 2242.0], [79.8, 2266.0], [79.9, 2326.0], [80.0, 2418.0], [80.1, 2422.0], [80.2, 2428.0], [80.3, 2446.0], [80.4, 2475.0], [80.5, 2509.0], [80.6, 2589.0], [80.7, 2591.0], [80.8, 2807.0], [80.9, 2831.0], [81.0, 2868.0], [81.1, 2985.0], [81.2, 3004.0], [81.3, 3017.0], [81.4, 3115.0], [81.5, 3181.0], [81.6, 3368.0], [81.7, 3403.0], [81.8, 3488.0], [81.9, 3702.0], [82.0, 3930.0], [82.1, 3943.0], [82.2, 3978.0], [82.3, 3993.0], [82.4, 4089.0], [82.5, 4169.0], [82.6, 4218.0], [82.7, 4247.0], [82.8, 4255.0], [82.9, 4306.0], [83.0, 4326.0], [83.1, 4350.0], [83.2, 4371.0], [83.3, 4421.0], [83.4, 4543.0], [83.5, 4670.0], [83.6, 4860.0], [83.7, 4891.0], [83.8, 4970.0], [83.9, 4977.0], [84.0, 5003.0], [84.1, 5003.0], [84.2, 5003.0], [84.3, 5004.0], [84.4, 5004.0], [84.5, 5005.0], [84.6, 5005.0], [84.7, 5005.0], [84.8, 5005.0], [84.9, 5005.0], [85.0, 5005.0], [85.1, 5006.0], [85.2, 5006.0], [85.3, 5006.0], [85.4, 5006.0], [85.5, 5007.0], [85.6, 5007.0], [85.7, 5007.0], [85.8, 5007.0], [85.9, 5008.0], [86.0, 5009.0], [86.1, 5010.0], [86.2, 5014.0], [86.3, 5014.0], [86.4, 5052.0], [86.5, 5213.0], [86.6, 5215.0], [86.7, 5287.0], [86.8, 5319.0], [86.9, 5453.0], [87.0, 5478.0], [87.1, 5490.0], [87.2, 5509.0], [87.3, 5532.0], [87.4, 5534.0], [87.5, 5552.0], [87.6, 5575.0], [87.7, 5590.0], [87.8, 5627.0], [87.9, 5773.0], [88.0, 5791.0], [88.1, 5794.0], [88.2, 5798.0], [88.3, 5809.0], [88.4, 5864.0], [88.5, 5876.0], [88.6, 5958.0], [88.7, 5960.0], [88.8, 6037.0], [88.9, 6050.0], [89.0, 6099.0], [89.1, 6116.0], [89.2, 6211.0], [89.3, 6356.0], [89.4, 6375.0], [89.5, 6392.0], [89.6, 6402.0], [89.7, 6437.0], [89.8, 6475.0], [89.9, 6633.0], [90.0, 6698.0], [90.1, 6835.0], [90.2, 6854.0], [90.3, 6885.0], [90.4, 7269.0], [90.5, 7435.0], [90.6, 7623.0], [90.7, 8171.0], [90.8, 8327.0], [90.9, 8357.0], [91.0, 8522.0], [91.1, 8912.0], [91.2, 9163.0], [91.3, 9167.0], [91.4, 9216.0], [91.5, 9237.0], [91.6, 9244.0], [91.7, 9260.0], [91.8, 9282.0], [91.9, 9310.0], [92.0, 9387.0], [92.1, 9440.0], [92.2, 9479.0], [92.3, 9519.0], [92.4, 9520.0], [92.5, 9569.0], [92.6, 9581.0], [92.7, 9603.0], [92.8, 9749.0], [92.9, 9997.0], [93.0, 10147.0], [93.1, 10214.0], [93.2, 10241.0], [93.3, 10247.0], [93.4, 10277.0], [93.5, 10282.0], [93.6, 10311.0], [93.7, 10322.0], [93.8, 10382.0], [93.9, 10504.0], [94.0, 10621.0], [94.1, 10681.0], [94.2, 10768.0], [94.3, 10897.0], [94.4, 11026.0], [94.5, 11176.0], [94.6, 11302.0], [94.7, 11410.0], [94.8, 12155.0], [94.9, 12170.0], [95.0, 12574.0], [95.1, 12905.0], [95.2, 13239.0], [95.3, 13245.0], [95.4, 13593.0], [95.5, 13647.0], [95.6, 13745.0], [95.7, 13755.0], [95.8, 14354.0], [95.9, 14532.0], [96.0, 14682.0], [96.1, 14882.0], [96.2, 14901.0], [96.3, 15083.0], [96.4, 15100.0], [96.5, 15258.0], [96.6, 15606.0], [96.7, 16123.0], [96.8, 16206.0], [96.9, 16498.0], [97.0, 17019.0], [97.1, 17406.0], [97.2, 17557.0], [97.3, 17743.0], [97.4, 18658.0], [97.5, 18902.0], [97.6, 19166.0], [97.7, 19188.0], [97.8, 19226.0], [97.9, 19353.0], [98.0, 19459.0], [98.1, 19865.0], [98.2, 20003.0], [98.3, 20005.0], [98.4, 20005.0], [98.5, 20007.0], [98.6, 20729.0], [98.7, 20802.0], [98.8, 21039.0], [98.9, 21915.0], [99.0, 22071.0], [99.1, 22209.0], [99.2, 22669.0], [99.3, 22818.0], [99.4, 22919.0], [99.5, 23881.0], [99.6, 25701.0], [99.7, 26250.0], [99.8, 26722.0], [99.9, 28242.0], [100.0, 30340.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 142.0, "series": [{"data": [[0.0, 9.0], [100.0, 48.0], [200.0, 116.0], [300.0, 142.0], [400.0, 118.0], [500.0, 91.0], [600.0, 73.0], [700.0, 57.0], [800.0, 51.0], [900.0, 31.0], [1000.0, 24.0], [1100.0, 18.0], [1200.0, 14.0], [1300.0, 15.0], [1400.0, 14.0], [1500.0, 8.0], [1600.0, 15.0], [1700.0, 6.0], [1800.0, 16.0], [1900.0, 7.0], [2000.0, 6.0], [2100.0, 5.0], [2200.0, 6.0], [2300.0, 1.0], [2400.0, 5.0], [2500.0, 3.0], [2700.0, 1.0], [2800.0, 3.0], [2900.0, 1.0], [3000.0, 2.0], [3100.0, 2.0], [3200.0, 1.0], [3300.0, 1.0], [3400.0, 2.0], [3700.0, 1.0], [3900.0, 4.0], [4000.0, 1.0], [4200.0, 3.0], [4300.0, 4.0], [4100.0, 2.0], [4400.0, 2.0], [4500.0, 1.0], [4600.0, 1.0], [4800.0, 2.0], [5000.0, 28.0], [4900.0, 2.0], [5200.0, 3.0], [5300.0, 2.0], [5500.0, 6.0], [5600.0, 2.0], [5400.0, 3.0], [5800.0, 3.0], [5700.0, 4.0], [6000.0, 3.0], [6100.0, 1.0], [5900.0, 3.0], [6300.0, 4.0], [6200.0, 1.0], [6400.0, 3.0], [6600.0, 2.0], [6800.0, 3.0], [7000.0, 1.0], [7400.0, 1.0], [7200.0, 1.0], [7600.0, 1.0], [8100.0, 1.0], [8300.0, 2.0], [8500.0, 1.0], [9200.0, 5.0], [8900.0, 1.0], [9100.0, 3.0], [9500.0, 4.0], [9700.0, 1.0], [9400.0, 3.0], [9600.0, 1.0], [9300.0, 2.0], [9900.0, 1.0], [10000.0, 1.0], [10200.0, 5.0], [10100.0, 1.0], [10600.0, 2.0], [10300.0, 4.0], [10500.0, 1.0], [10700.0, 1.0], [11100.0, 1.0], [11000.0, 1.0], [10800.0, 1.0], [11300.0, 1.0], [11400.0, 1.0], [11900.0, 1.0], [12100.0, 2.0], [12500.0, 1.0], [13200.0, 2.0], [12900.0, 1.0], [13700.0, 3.0], [13600.0, 1.0], [13500.0, 1.0], [14300.0, 1.0], [14600.0, 1.0], [14800.0, 1.0], [14500.0, 1.0], [14900.0, 1.0], [15200.0, 1.0], [15100.0, 2.0], [15000.0, 1.0], [15600.0, 1.0], [16100.0, 1.0], [16200.0, 1.0], [17400.0, 1.0], [16400.0, 1.0], [17000.0, 1.0], [18400.0, 1.0], [17500.0, 1.0], [17700.0, 1.0], [19100.0, 2.0], [18600.0, 1.0], [18900.0, 1.0], [19400.0, 1.0], [19300.0, 1.0], [19200.0, 1.0], [19800.0, 1.0], [20000.0, 5.0], [20800.0, 1.0], [20700.0, 1.0], [21000.0, 1.0], [21900.0, 1.0], [22000.0, 1.0], [22200.0, 1.0], [22400.0, 1.0], [22600.0, 1.0], [22800.0, 1.0], [22900.0, 1.0], [23800.0, 1.0], [25700.0, 1.0], [26200.0, 1.0], [26700.0, 1.0], [28200.0, 1.0], [30300.0, 1.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 30300.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 93.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 436.0, "series": [{"data": [[0.0, 436.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 385.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 200.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 93.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 15.63333333333333, "minX": 1.79838138E12, "maxY": 30.0, "series": [{"data": [[1.7983815E12, 15.63333333333333], [1.79838144E12, 30.0], [1.79838138E12, 28.7300319488818]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7983815E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 505.83333333333337, "minX": 1.0, "maxY": 28242.0, "series": [{"data": [[2.0, 20007.0], [3.0, 20003.0], [4.0, 22919.0], [5.0, 19226.0], [6.0, 19166.0], [7.0, 5932.6], [8.0, 7027.0], [9.0, 3533.1666666666665], [10.0, 28242.0], [11.0, 19353.0], [12.0, 1817.0], [13.0, 10509.5], [14.0, 5219.857142857143], [15.0, 4619.428571428572], [16.0, 505.83333333333337], [1.0, 22415.0], [17.0, 4249.4], [18.0, 2833.333333333333], [19.0, 16206.0], [21.0, 8058.6], [22.0, 21039.0], [23.0, 18658.0], [24.0, 7456.666666666667], [25.0, 2837.5], [26.0, 10301.25], [27.0, 10463.0], [28.0, 6073.6], [29.0, 23881.0], [30.0, 1980.1218323586754]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[28.89946140035909, 2415.4030520646334]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 30.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 0.0, "minX": 1.79838138E12, "maxY": 283096.13333333336, "series": [{"data": [[1.7983815E12, 1487.8833333333334], [1.79838144E12, 188380.0], [1.79838138E12, 283096.13333333336]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7983815E12, 0.0], [1.79838144E12, 904.5], [1.79838138E12, 1375.7333333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7983815E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 1434.3961661341853, "minX": 1.79838138E12, "maxY": 19718.93333333333, "series": [{"data": [[1.7983815E12, 19718.93333333333], [1.79838144E12, 2622.836244541486], [1.79838138E12, 1434.3961661341853]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7983815E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 1092.2751091703058, "minX": 1.79838138E12, "maxY": 1188.6666666666665, "series": [{"data": [[1.7983815E12, 1188.6666666666665], [1.79838144E12, 1092.2751091703058], [1.79838138E12, 1162.1325878594253]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7983815E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 146.73642172523975, "minX": 1.79838138E12, "maxY": 592.7333333333332, "series": [{"data": [[1.7983815E12, 592.7333333333332], [1.79838144E12, 410.26855895196485], [1.79838138E12, 146.73642172523975]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7983815E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 52.0, "minX": 1.79838138E12, "maxY": 19865.0, "series": [{"data": [[1.79838144E12, 15258.0], [1.79838138E12, 19865.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79838144E12, 116.0], [1.79838138E12, 52.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79838144E12, 4520.600000000009], [1.79838138E12, 2773.4000000000033]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79838144E12, 7244.099999999999], [1.79838138E12, 10670.800000000003]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79838144E12, 740.0], [1.79838138E12, 488.5]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79838144E12, 5805.7], [1.79838138E12, 9219.15]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838144E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 293.0, "minX": 1.0, "maxY": 30340.0, "series": [{"data": [[2.0, 2675.0], [3.0, 2936.0], [4.0, 2246.0], [5.0, 3943.0], [6.0, 730.0], [7.0, 2391.0], [8.0, 1485.0], [9.0, 2083.0], [10.0, 527.0], [11.0, 1007.5], [12.0, 5792.5], [13.0, 500.0], [15.0, 792.5], [1.0, 2014.0], [16.0, 555.5], [17.0, 519.0], [18.0, 515.0], [19.0, 1356.0], [20.0, 564.0], [21.0, 359.5], [22.0, 811.0], [23.0, 346.5], [24.0, 392.0], [25.0, 860.0], [26.0, 605.5], [27.0, 633.0], [28.0, 339.5], [29.0, 640.5], [30.0, 335.5], [31.0, 293.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[2.0, 5949.5], [11.0, 13696.0], [3.0, 16608.5], [12.0, 9433.0], [14.0, 5005.0], [16.0, 5006.5], [1.0, 13239.0], [4.0, 16901.5], [19.0, 10353.0], [5.0, 5014.0], [24.0, 30340.0], [6.0, 16310.5], [7.0, 19615.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 31.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 0.0, "minX": 1.0, "maxY": 4163.0, "series": [{"data": [[2.0, 1376.0], [3.0, 2933.0], [4.0, 2225.5], [5.0, 2823.0], [6.0, 721.5], [7.0, 481.5], [8.0, 1170.5], [9.0, 2083.0], [10.0, 476.5], [11.0, 711.5], [12.0, 4163.0], [13.0, 500.0], [15.0, 655.5], [1.0, 1726.5], [16.0, 530.5], [17.0, 426.0], [18.0, 471.0], [19.0, 1355.5], [20.0, 502.0], [21.0, 322.0], [22.0, 802.5], [23.0, 319.5], [24.0, 357.0], [25.0, 787.0], [26.0, 513.5], [27.0, 519.0], [28.0, 312.5], [29.0, 565.0], [30.0, 281.5], [31.0, 267.5]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[2.0, 0.0], [11.0, 0.0], [3.0, 0.0], [12.0, 0.0], [14.0, 0.0], [16.0, 0.0], [1.0, 0.0], [4.0, 0.0], [19.0, 0.0], [5.0, 0.0], [24.0, 0.0], [6.0, 0.0], [7.0, 0.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 31.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 7.85, "minX": 1.79838138E12, "maxY": 10.716666666666667, "series": [{"data": [[1.79838144E12, 7.85], [1.79838138E12, 10.716666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838144E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.03333333333333333, "minX": 1.79838138E12, "maxY": 10.266666666666667, "series": [{"data": [[1.79838144E12, 6.75], [1.79838138E12, 10.266666666666667]], "isOverall": false, "label": "200", "isController": false}, {"data": [[1.7983815E12, 0.5], [1.79838144E12, 0.5], [1.79838138E12, 0.03333333333333333]], "isOverall": false, "label": "Non HTTP response code: java.net.SocketTimeoutException", "isController": false}, {"data": [[1.79838144E12, 0.38333333333333336], [1.79838138E12, 0.13333333333333333]], "isOverall": false, "label": "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7983815E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.16666666666666666, "minX": 1.79838138E12, "maxY": 10.266666666666667, "series": [{"data": [[1.79838144E12, 6.75], [1.79838138E12, 10.266666666666667]], "isOverall": false, "label": "GET Login Page-success", "isController": false}, {"data": [[1.7983815E12, 0.5], [1.79838144E12, 0.8833333333333333], [1.79838138E12, 0.16666666666666666]], "isOverall": false, "label": "GET Login Page-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7983815E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.16666666666666666, "minX": 1.79838138E12, "maxY": 10.266666666666667, "series": [{"data": [[1.79838144E12, 6.75], [1.79838138E12, 10.266666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.7983815E12, 0.5], [1.79838144E12, 0.8833333333333333], [1.79838138E12, 0.16666666666666666]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7983815E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

