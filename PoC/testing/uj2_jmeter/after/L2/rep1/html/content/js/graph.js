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
        data: {"result": {"minY": 38.0, "minX": 0.0, "maxY": 27350.0, "series": [{"data": [[0.0, 38.0], [0.1, 41.0], [0.2, 48.0], [0.3, 50.0], [0.4, 53.0], [0.5, 53.0], [0.6, 55.0], [0.7, 55.0], [0.8, 56.0], [0.9, 56.0], [1.0, 59.0], [1.1, 63.0], [1.2, 64.0], [1.3, 64.0], [1.4, 67.0], [1.5, 68.0], [1.6, 68.0], [1.7, 69.0], [1.8, 71.0], [1.9, 71.0], [2.0, 71.0], [2.1, 72.0], [2.2, 72.0], [2.3, 75.0], [2.4, 77.0], [2.5, 79.0], [2.6, 79.0], [2.7, 81.0], [2.8, 81.0], [2.9, 82.0], [3.0, 82.0], [3.1, 83.0], [3.2, 84.0], [3.3, 85.0], [3.4, 86.0], [3.5, 88.0], [3.6, 90.0], [3.7, 90.0], [3.8, 91.0], [3.9, 93.0], [4.0, 94.0], [4.1, 95.0], [4.2, 96.0], [4.3, 98.0], [4.4, 100.0], [4.5, 100.0], [4.6, 101.0], [4.7, 101.0], [4.8, 105.0], [4.9, 106.0], [5.0, 109.0], [5.1, 110.0], [5.2, 110.0], [5.3, 111.0], [5.4, 113.0], [5.5, 114.0], [5.6, 116.0], [5.7, 116.0], [5.8, 116.0], [5.9, 116.0], [6.0, 118.0], [6.1, 119.0], [6.2, 122.0], [6.3, 124.0], [6.4, 124.0], [6.5, 124.0], [6.6, 125.0], [6.7, 125.0], [6.8, 126.0], [6.9, 127.0], [7.0, 128.0], [7.1, 130.0], [7.2, 131.0], [7.3, 132.0], [7.4, 133.0], [7.5, 134.0], [7.6, 135.0], [7.7, 135.0], [7.8, 136.0], [7.9, 137.0], [8.0, 138.0], [8.1, 139.0], [8.2, 140.0], [8.3, 141.0], [8.4, 141.0], [8.5, 142.0], [8.6, 143.0], [8.7, 144.0], [8.8, 145.0], [8.9, 145.0], [9.0, 146.0], [9.1, 147.0], [9.2, 149.0], [9.3, 149.0], [9.4, 150.0], [9.5, 151.0], [9.6, 152.0], [9.7, 152.0], [9.8, 154.0], [9.9, 154.0], [10.0, 154.0], [10.1, 155.0], [10.2, 157.0], [10.3, 157.0], [10.4, 159.0], [10.5, 159.0], [10.6, 160.0], [10.7, 161.0], [10.8, 161.0], [10.9, 161.0], [11.0, 162.0], [11.1, 164.0], [11.2, 164.0], [11.3, 165.0], [11.4, 167.0], [11.5, 168.0], [11.6, 168.0], [11.7, 169.0], [11.8, 170.0], [11.9, 171.0], [12.0, 172.0], [12.1, 174.0], [12.2, 174.0], [12.3, 175.0], [12.4, 175.0], [12.5, 176.0], [12.6, 178.0], [12.7, 178.0], [12.8, 178.0], [12.9, 179.0], [13.0, 179.0], [13.1, 181.0], [13.2, 183.0], [13.3, 184.0], [13.4, 185.0], [13.5, 185.0], [13.6, 186.0], [13.7, 187.0], [13.8, 187.0], [13.9, 189.0], [14.0, 190.0], [14.1, 191.0], [14.2, 191.0], [14.3, 192.0], [14.4, 193.0], [14.5, 193.0], [14.6, 194.0], [14.7, 196.0], [14.8, 197.0], [14.9, 198.0], [15.0, 199.0], [15.1, 200.0], [15.2, 200.0], [15.3, 200.0], [15.4, 200.0], [15.5, 203.0], [15.6, 205.0], [15.7, 206.0], [15.8, 206.0], [15.9, 207.0], [16.0, 207.0], [16.1, 207.0], [16.2, 209.0], [16.3, 209.0], [16.4, 210.0], [16.5, 211.0], [16.6, 212.0], [16.7, 212.0], [16.8, 213.0], [16.9, 217.0], [17.0, 219.0], [17.1, 219.0], [17.2, 221.0], [17.3, 221.0], [17.4, 222.0], [17.5, 222.0], [17.6, 226.0], [17.7, 227.0], [17.8, 228.0], [17.9, 229.0], [18.0, 230.0], [18.1, 230.0], [18.2, 231.0], [18.3, 233.0], [18.4, 233.0], [18.5, 234.0], [18.6, 234.0], [18.7, 237.0], [18.8, 238.0], [18.9, 239.0], [19.0, 240.0], [19.1, 242.0], [19.2, 244.0], [19.3, 244.0], [19.4, 245.0], [19.5, 245.0], [19.6, 247.0], [19.7, 247.0], [19.8, 247.0], [19.9, 249.0], [20.0, 252.0], [20.1, 254.0], [20.2, 255.0], [20.3, 255.0], [20.4, 256.0], [20.5, 257.0], [20.6, 260.0], [20.7, 260.0], [20.8, 261.0], [20.9, 263.0], [21.0, 269.0], [21.1, 272.0], [21.2, 272.0], [21.3, 272.0], [21.4, 274.0], [21.5, 276.0], [21.6, 277.0], [21.7, 279.0], [21.8, 279.0], [21.9, 281.0], [22.0, 283.0], [22.1, 284.0], [22.2, 284.0], [22.3, 285.0], [22.4, 287.0], [22.5, 287.0], [22.6, 288.0], [22.7, 290.0], [22.8, 291.0], [22.9, 292.0], [23.0, 293.0], [23.1, 295.0], [23.2, 297.0], [23.3, 297.0], [23.4, 299.0], [23.5, 301.0], [23.6, 302.0], [23.7, 305.0], [23.8, 307.0], [23.9, 307.0], [24.0, 308.0], [24.1, 309.0], [24.2, 311.0], [24.3, 312.0], [24.4, 312.0], [24.5, 315.0], [24.6, 317.0], [24.7, 317.0], [24.8, 318.0], [24.9, 321.0], [25.0, 322.0], [25.1, 324.0], [25.2, 326.0], [25.3, 327.0], [25.4, 328.0], [25.5, 329.0], [25.6, 331.0], [25.7, 331.0], [25.8, 333.0], [25.9, 334.0], [26.0, 335.0], [26.1, 338.0], [26.2, 338.0], [26.3, 338.0], [26.4, 341.0], [26.5, 341.0], [26.6, 349.0], [26.7, 354.0], [26.8, 355.0], [26.9, 356.0], [27.0, 356.0], [27.1, 358.0], [27.2, 359.0], [27.3, 359.0], [27.4, 359.0], [27.5, 360.0], [27.6, 363.0], [27.7, 364.0], [27.8, 370.0], [27.9, 371.0], [28.0, 375.0], [28.1, 376.0], [28.2, 376.0], [28.3, 377.0], [28.4, 382.0], [28.5, 384.0], [28.6, 386.0], [28.7, 388.0], [28.8, 389.0], [28.9, 390.0], [29.0, 394.0], [29.1, 395.0], [29.2, 396.0], [29.3, 398.0], [29.4, 399.0], [29.5, 400.0], [29.6, 402.0], [29.7, 404.0], [29.8, 405.0], [29.9, 407.0], [30.0, 412.0], [30.1, 415.0], [30.2, 416.0], [30.3, 417.0], [30.4, 418.0], [30.5, 419.0], [30.6, 421.0], [30.7, 422.0], [30.8, 423.0], [30.9, 426.0], [31.0, 432.0], [31.1, 432.0], [31.2, 436.0], [31.3, 437.0], [31.4, 439.0], [31.5, 440.0], [31.6, 441.0], [31.7, 447.0], [31.8, 449.0], [31.9, 452.0], [32.0, 454.0], [32.1, 455.0], [32.2, 462.0], [32.3, 470.0], [32.4, 475.0], [32.5, 480.0], [32.6, 485.0], [32.7, 486.0], [32.8, 489.0], [32.9, 490.0], [33.0, 494.0], [33.1, 498.0], [33.2, 508.0], [33.3, 510.0], [33.4, 515.0], [33.5, 518.0], [33.6, 519.0], [33.7, 521.0], [33.8, 531.0], [33.9, 533.0], [34.0, 533.0], [34.1, 542.0], [34.2, 544.0], [34.3, 550.0], [34.4, 553.0], [34.5, 555.0], [34.6, 558.0], [34.7, 562.0], [34.8, 569.0], [34.9, 578.0], [35.0, 580.0], [35.1, 583.0], [35.2, 584.0], [35.3, 588.0], [35.4, 589.0], [35.5, 595.0], [35.6, 606.0], [35.7, 610.0], [35.8, 612.0], [35.9, 612.0], [36.0, 615.0], [36.1, 617.0], [36.2, 620.0], [36.3, 621.0], [36.4, 628.0], [36.5, 631.0], [36.6, 632.0], [36.7, 636.0], [36.8, 641.0], [36.9, 645.0], [37.0, 654.0], [37.1, 663.0], [37.2, 663.0], [37.3, 664.0], [37.4, 669.0], [37.5, 673.0], [37.6, 675.0], [37.7, 680.0], [37.8, 681.0], [37.9, 681.0], [38.0, 694.0], [38.1, 695.0], [38.2, 698.0], [38.3, 701.0], [38.4, 702.0], [38.5, 703.0], [38.6, 706.0], [38.7, 707.0], [38.8, 712.0], [38.9, 716.0], [39.0, 716.0], [39.1, 720.0], [39.2, 722.0], [39.3, 725.0], [39.4, 728.0], [39.5, 731.0], [39.6, 733.0], [39.7, 736.0], [39.8, 737.0], [39.9, 743.0], [40.0, 744.0], [40.1, 750.0], [40.2, 755.0], [40.3, 755.0], [40.4, 756.0], [40.5, 757.0], [40.6, 768.0], [40.7, 770.0], [40.8, 771.0], [40.9, 779.0], [41.0, 782.0], [41.1, 785.0], [41.2, 787.0], [41.3, 790.0], [41.4, 791.0], [41.5, 796.0], [41.6, 800.0], [41.7, 800.0], [41.8, 803.0], [41.9, 803.0], [42.0, 806.0], [42.1, 812.0], [42.2, 816.0], [42.3, 822.0], [42.4, 825.0], [42.5, 828.0], [42.6, 830.0], [42.7, 832.0], [42.8, 836.0], [42.9, 839.0], [43.0, 840.0], [43.1, 843.0], [43.2, 846.0], [43.3, 848.0], [43.4, 853.0], [43.5, 854.0], [43.6, 855.0], [43.7, 858.0], [43.8, 859.0], [43.9, 864.0], [44.0, 866.0], [44.1, 867.0], [44.2, 870.0], [44.3, 871.0], [44.4, 873.0], [44.5, 874.0], [44.6, 875.0], [44.7, 882.0], [44.8, 883.0], [44.9, 888.0], [45.0, 888.0], [45.1, 892.0], [45.2, 892.0], [45.3, 897.0], [45.4, 899.0], [45.5, 901.0], [45.6, 901.0], [45.7, 902.0], [45.8, 903.0], [45.9, 906.0], [46.0, 908.0], [46.1, 912.0], [46.2, 912.0], [46.3, 913.0], [46.4, 915.0], [46.5, 915.0], [46.6, 919.0], [46.7, 922.0], [46.8, 923.0], [46.9, 925.0], [47.0, 927.0], [47.1, 929.0], [47.2, 931.0], [47.3, 932.0], [47.4, 933.0], [47.5, 935.0], [47.6, 937.0], [47.7, 939.0], [47.8, 941.0], [47.9, 943.0], [48.0, 945.0], [48.1, 945.0], [48.2, 948.0], [48.3, 950.0], [48.4, 952.0], [48.5, 954.0], [48.6, 954.0], [48.7, 956.0], [48.8, 958.0], [48.9, 961.0], [49.0, 962.0], [49.1, 962.0], [49.2, 964.0], [49.3, 965.0], [49.4, 967.0], [49.5, 969.0], [49.6, 970.0], [49.7, 971.0], [49.8, 972.0], [49.9, 974.0], [50.0, 976.0], [50.1, 978.0], [50.2, 981.0], [50.3, 986.0], [50.4, 987.0], [50.5, 987.0], [50.6, 988.0], [50.7, 989.0], [50.8, 992.0], [50.9, 994.0], [51.0, 998.0], [51.1, 999.0], [51.2, 1004.0], [51.3, 1005.0], [51.4, 1008.0], [51.5, 1010.0], [51.6, 1010.0], [51.7, 1014.0], [51.8, 1015.0], [51.9, 1021.0], [52.0, 1023.0], [52.1, 1026.0], [52.2, 1031.0], [52.3, 1037.0], [52.4, 1040.0], [52.5, 1045.0], [52.6, 1051.0], [52.7, 1054.0], [52.8, 1057.0], [52.9, 1059.0], [53.0, 1062.0], [53.1, 1063.0], [53.2, 1065.0], [53.3, 1067.0], [53.4, 1072.0], [53.5, 1074.0], [53.6, 1075.0], [53.7, 1077.0], [53.8, 1081.0], [53.9, 1082.0], [54.0, 1086.0], [54.1, 1087.0], [54.2, 1093.0], [54.3, 1095.0], [54.4, 1098.0], [54.5, 1098.0], [54.6, 1102.0], [54.7, 1107.0], [54.8, 1109.0], [54.9, 1112.0], [55.0, 1114.0], [55.1, 1116.0], [55.2, 1120.0], [55.3, 1120.0], [55.4, 1121.0], [55.5, 1124.0], [55.6, 1126.0], [55.7, 1128.0], [55.8, 1131.0], [55.9, 1133.0], [56.0, 1142.0], [56.1, 1151.0], [56.2, 1153.0], [56.3, 1154.0], [56.4, 1156.0], [56.5, 1156.0], [56.6, 1158.0], [56.7, 1161.0], [56.8, 1161.0], [56.9, 1163.0], [57.0, 1163.0], [57.1, 1166.0], [57.2, 1169.0], [57.3, 1172.0], [57.4, 1175.0], [57.5, 1180.0], [57.6, 1189.0], [57.7, 1189.0], [57.8, 1192.0], [57.9, 1194.0], [58.0, 1203.0], [58.1, 1206.0], [58.2, 1212.0], [58.3, 1214.0], [58.4, 1216.0], [58.5, 1222.0], [58.6, 1224.0], [58.7, 1232.0], [58.8, 1234.0], [58.9, 1244.0], [59.0, 1252.0], [59.1, 1253.0], [59.2, 1264.0], [59.3, 1266.0], [59.4, 1275.0], [59.5, 1279.0], [59.6, 1283.0], [59.7, 1298.0], [59.8, 1299.0], [59.9, 1303.0], [60.0, 1307.0], [60.1, 1309.0], [60.2, 1312.0], [60.3, 1314.0], [60.4, 1320.0], [60.5, 1323.0], [60.6, 1341.0], [60.7, 1351.0], [60.8, 1359.0], [60.9, 1363.0], [61.0, 1375.0], [61.1, 1377.0], [61.2, 1388.0], [61.3, 1388.0], [61.4, 1401.0], [61.5, 1406.0], [61.6, 1408.0], [61.7, 1418.0], [61.8, 1425.0], [61.9, 1426.0], [62.0, 1432.0], [62.1, 1433.0], [62.2, 1438.0], [62.3, 1440.0], [62.4, 1445.0], [62.5, 1452.0], [62.6, 1456.0], [62.7, 1463.0], [62.8, 1466.0], [62.9, 1466.0], [63.0, 1477.0], [63.1, 1482.0], [63.2, 1485.0], [63.3, 1500.0], [63.4, 1506.0], [63.5, 1510.0], [63.6, 1530.0], [63.7, 1538.0], [63.8, 1546.0], [63.9, 1555.0], [64.0, 1571.0], [64.1, 1582.0], [64.2, 1589.0], [64.3, 1594.0], [64.4, 1618.0], [64.5, 1633.0], [64.6, 1642.0], [64.7, 1645.0], [64.8, 1648.0], [64.9, 1660.0], [65.0, 1662.0], [65.1, 1671.0], [65.2, 1682.0], [65.3, 1686.0], [65.4, 1691.0], [65.5, 1697.0], [65.6, 1706.0], [65.7, 1710.0], [65.8, 1722.0], [65.9, 1731.0], [66.0, 1739.0], [66.1, 1745.0], [66.2, 1751.0], [66.3, 1757.0], [66.4, 1780.0], [66.5, 1787.0], [66.6, 1799.0], [66.7, 1800.0], [66.8, 1810.0], [66.9, 1817.0], [67.0, 1840.0], [67.1, 1855.0], [67.2, 1859.0], [67.3, 1880.0], [67.4, 1894.0], [67.5, 1921.0], [67.6, 1933.0], [67.7, 1942.0], [67.8, 1960.0], [67.9, 1963.0], [68.0, 1982.0], [68.1, 1993.0], [68.2, 2005.0], [68.3, 2010.0], [68.4, 2020.0], [68.5, 2023.0], [68.6, 2024.0], [68.7, 2026.0], [68.8, 2046.0], [68.9, 2053.0], [69.0, 2067.0], [69.1, 2075.0], [69.2, 2083.0], [69.3, 2085.0], [69.4, 2100.0], [69.5, 2105.0], [69.6, 2113.0], [69.7, 2123.0], [69.8, 2130.0], [69.9, 2132.0], [70.0, 2146.0], [70.1, 2165.0], [70.2, 2176.0], [70.3, 2181.0], [70.4, 2199.0], [70.5, 2235.0], [70.6, 2237.0], [70.7, 2246.0], [70.8, 2261.0], [70.9, 2291.0], [71.0, 2303.0], [71.1, 2306.0], [71.2, 2306.0], [71.3, 2308.0], [71.4, 2312.0], [71.5, 2318.0], [71.6, 2319.0], [71.7, 2320.0], [71.8, 2324.0], [71.9, 2330.0], [72.0, 2332.0], [72.1, 2355.0], [72.2, 2363.0], [72.3, 2371.0], [72.4, 2372.0], [72.5, 2376.0], [72.6, 2382.0], [72.7, 2401.0], [72.8, 2416.0], [72.9, 2454.0], [73.0, 2492.0], [73.1, 2492.0], [73.2, 2521.0], [73.3, 2557.0], [73.4, 2580.0], [73.5, 2619.0], [73.6, 2645.0], [73.7, 2652.0], [73.8, 2660.0], [73.9, 2669.0], [74.0, 2689.0], [74.1, 2699.0], [74.2, 2762.0], [74.3, 2861.0], [74.4, 2873.0], [74.5, 2929.0], [74.6, 2952.0], [74.7, 3016.0], [74.8, 3050.0], [74.9, 3098.0], [75.0, 3103.0], [75.1, 3130.0], [75.2, 3159.0], [75.3, 3181.0], [75.4, 3195.0], [75.5, 3226.0], [75.6, 3246.0], [75.7, 3253.0], [75.8, 3272.0], [75.9, 3288.0], [76.0, 3355.0], [76.1, 3373.0], [76.2, 3463.0], [76.3, 3489.0], [76.4, 3558.0], [76.5, 3659.0], [76.6, 3694.0], [76.7, 3700.0], [76.8, 3744.0], [76.9, 3758.0], [77.0, 3796.0], [77.1, 3850.0], [77.2, 3877.0], [77.3, 3974.0], [77.4, 3996.0], [77.5, 4054.0], [77.6, 4076.0], [77.7, 4112.0], [77.8, 4138.0], [77.9, 4155.0], [78.0, 4181.0], [78.1, 4236.0], [78.2, 4258.0], [78.3, 4259.0], [78.4, 4285.0], [78.5, 4295.0], [78.6, 4332.0], [78.7, 4432.0], [78.8, 4438.0], [78.9, 4474.0], [79.0, 4492.0], [79.1, 4513.0], [79.2, 4522.0], [79.3, 4607.0], [79.4, 4722.0], [79.5, 4732.0], [79.6, 4773.0], [79.7, 4789.0], [79.8, 4875.0], [79.9, 4899.0], [80.0, 5002.0], [80.1, 5003.0], [80.2, 5003.0], [80.3, 5003.0], [80.4, 5003.0], [80.5, 5003.0], [80.6, 5003.0], [80.7, 5003.0], [80.8, 5004.0], [80.9, 5004.0], [81.0, 5004.0], [81.1, 5004.0], [81.2, 5004.0], [81.3, 5004.0], [81.4, 5004.0], [81.5, 5004.0], [81.6, 5004.0], [81.7, 5004.0], [81.8, 5004.0], [81.9, 5004.0], [82.0, 5004.0], [82.1, 5004.0], [82.2, 5004.0], [82.3, 5004.0], [82.4, 5005.0], [82.5, 5005.0], [82.6, 5005.0], [82.7, 5005.0], [82.8, 5005.0], [82.9, 5005.0], [83.0, 5005.0], [83.1, 5005.0], [83.2, 5005.0], [83.3, 5005.0], [83.4, 5005.0], [83.5, 5005.0], [83.6, 5005.0], [83.7, 5005.0], [83.8, 5005.0], [83.9, 5006.0], [84.0, 5006.0], [84.1, 5006.0], [84.2, 5006.0], [84.3, 5006.0], [84.4, 5006.0], [84.5, 5006.0], [84.6, 5006.0], [84.7, 5006.0], [84.8, 5006.0], [84.9, 5006.0], [85.0, 5007.0], [85.1, 5007.0], [85.2, 5007.0], [85.3, 5007.0], [85.4, 5007.0], [85.5, 5007.0], [85.6, 5008.0], [85.7, 5008.0], [85.8, 5008.0], [85.9, 5009.0], [86.0, 5009.0], [86.1, 5009.0], [86.2, 5011.0], [86.3, 5014.0], [86.4, 5035.0], [86.5, 5073.0], [86.6, 5085.0], [86.7, 5171.0], [86.8, 5271.0], [86.9, 5305.0], [87.0, 5403.0], [87.1, 5649.0], [87.2, 5672.0], [87.3, 5733.0], [87.4, 5812.0], [87.5, 5837.0], [87.6, 5884.0], [87.7, 5966.0], [87.8, 6059.0], [87.9, 6088.0], [88.0, 6153.0], [88.1, 6215.0], [88.2, 6314.0], [88.3, 6332.0], [88.4, 6347.0], [88.5, 6350.0], [88.6, 6381.0], [88.7, 6440.0], [88.8, 6489.0], [88.9, 6563.0], [89.0, 6587.0], [89.1, 6636.0], [89.2, 6648.0], [89.3, 6682.0], [89.4, 6700.0], [89.5, 6773.0], [89.6, 6827.0], [89.7, 6883.0], [89.8, 6897.0], [89.9, 7041.0], [90.0, 7047.0], [90.1, 7916.0], [90.2, 7965.0], [90.3, 8043.0], [90.4, 8052.0], [90.5, 8162.0], [90.6, 8171.0], [90.7, 8237.0], [90.8, 8244.0], [90.9, 8454.0], [91.0, 8662.0], [91.1, 8695.0], [91.2, 8866.0], [91.3, 9069.0], [91.4, 9768.0], [91.5, 10017.0], [91.6, 10080.0], [91.7, 10080.0], [91.8, 10362.0], [91.9, 10416.0], [92.0, 10559.0], [92.1, 10827.0], [92.2, 11169.0], [92.3, 11263.0], [92.4, 11307.0], [92.5, 11634.0], [92.6, 12747.0], [92.7, 12971.0], [92.8, 13065.0], [92.9, 13098.0], [93.0, 13229.0], [93.1, 13243.0], [93.2, 13289.0], [93.3, 13333.0], [93.4, 13366.0], [93.5, 13586.0], [93.6, 13636.0], [93.7, 13792.0], [93.8, 14069.0], [93.9, 14434.0], [94.0, 14619.0], [94.1, 15001.0], [94.2, 15150.0], [94.3, 15166.0], [94.4, 15357.0], [94.5, 15566.0], [94.6, 15692.0], [94.7, 15993.0], [94.8, 16168.0], [94.9, 16203.0], [95.0, 16399.0], [95.1, 18799.0], [95.2, 19310.0], [95.3, 19520.0], [95.4, 19759.0], [95.5, 19920.0], [95.6, 19948.0], [95.7, 20003.0], [95.8, 20003.0], [95.9, 20003.0], [96.0, 20003.0], [96.1, 20004.0], [96.2, 20004.0], [96.3, 20004.0], [96.4, 20004.0], [96.5, 20004.0], [96.6, 20004.0], [96.7, 20004.0], [96.8, 20004.0], [96.9, 20004.0], [97.0, 20004.0], [97.1, 20005.0], [97.2, 20005.0], [97.3, 20005.0], [97.4, 20005.0], [97.5, 20005.0], [97.6, 20005.0], [97.7, 20005.0], [97.8, 20005.0], [97.9, 20005.0], [98.0, 20005.0], [98.1, 20005.0], [98.2, 20006.0], [98.3, 20006.0], [98.4, 20006.0], [98.5, 20006.0], [98.6, 20006.0], [98.7, 20006.0], [98.8, 20006.0], [98.9, 20007.0], [99.0, 20007.0], [99.1, 20008.0], [99.2, 20015.0], [99.3, 20020.0], [99.4, 20673.0], [99.5, 21977.0], [99.6, 22221.0], [99.7, 24288.0], [99.8, 24616.0], [99.9, 27036.0], [100.0, 27350.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 196.0, "series": [{"data": [[0.0, 81.0], [100.0, 196.0], [200.0, 155.0], [300.0, 111.0], [400.0, 68.0], [500.0, 44.0], [600.0, 51.0], [700.0, 61.0], [800.0, 71.0], [900.0, 105.0], [1000.0, 62.0], [1100.0, 63.0], [1200.0, 35.0], [1300.0, 29.0], [1400.0, 35.0], [1500.0, 20.0], [1600.0, 21.0], [1700.0, 21.0], [1800.0, 14.0], [1900.0, 14.0], [2000.0, 22.0], [2100.0, 20.0], [2300.0, 31.0], [2200.0, 10.0], [2400.0, 9.0], [2500.0, 6.0], [2600.0, 12.0], [2700.0, 3.0], [2800.0, 2.0], [2900.0, 4.0], [3000.0, 6.0], [3100.0, 9.0], [3300.0, 4.0], [3200.0, 10.0], [3400.0, 2.0], [3500.0, 2.0], [3700.0, 6.0], [3600.0, 5.0], [3800.0, 4.0], [3900.0, 4.0], [4000.0, 4.0], [4300.0, 3.0], [4200.0, 9.0], [4100.0, 7.0], [4400.0, 6.0], [4500.0, 4.0], [4600.0, 3.0], [4700.0, 6.0], [4800.0, 4.0], [5100.0, 3.0], [5000.0, 122.0], [4900.0, 1.0], [5300.0, 2.0], [5200.0, 2.0], [5400.0, 2.0], [5600.0, 3.0], [5700.0, 2.0], [5800.0, 5.0], [6100.0, 2.0], [5900.0, 2.0], [6000.0, 3.0], [6200.0, 3.0], [6300.0, 8.0], [6600.0, 6.0], [6400.0, 5.0], [6500.0, 3.0], [6800.0, 4.0], [6700.0, 4.0], [6900.0, 1.0], [7000.0, 3.0], [7800.0, 1.0], [7900.0, 4.0], [8000.0, 2.0], [8100.0, 4.0], [8600.0, 3.0], [8200.0, 4.0], [8400.0, 1.0], [8300.0, 1.0], [8800.0, 2.0], [9000.0, 3.0], [9700.0, 1.0], [10000.0, 4.0], [10100.0, 1.0], [9900.0, 1.0], [10300.0, 2.0], [10600.0, 1.0], [10500.0, 1.0], [10400.0, 2.0], [11000.0, 1.0], [11200.0, 2.0], [11100.0, 1.0], [10800.0, 1.0], [11600.0, 2.0], [11300.0, 1.0], [11500.0, 1.0], [12700.0, 1.0], [13000.0, 4.0], [13300.0, 4.0], [13200.0, 5.0], [12900.0, 2.0], [13400.0, 1.0], [13500.0, 1.0], [13600.0, 1.0], [13700.0, 2.0], [14000.0, 2.0], [14400.0, 3.0], [14600.0, 1.0], [14700.0, 1.0], [15100.0, 2.0], [15300.0, 3.0], [15000.0, 2.0], [15500.0, 1.0], [15600.0, 2.0], [15800.0, 1.0], [16200.0, 2.0], [15900.0, 1.0], [16300.0, 1.0], [16100.0, 2.0], [18000.0, 1.0], [18700.0, 1.0], [19100.0, 1.0], [19300.0, 2.0], [19900.0, 2.0], [20000.0, 69.0], [19700.0, 1.0], [19800.0, 1.0], [19500.0, 1.0], [19600.0, 1.0], [20600.0, 1.0], [21100.0, 1.0], [21900.0, 1.0], [22000.0, 1.0], [22200.0, 1.0], [22500.0, 1.0], [24200.0, 1.0], [24500.0, 1.0], [24600.0, 1.0], [26500.0, 1.0], [27000.0, 1.0], [27300.0, 1.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 27300.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 243.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 611.0, "series": [{"data": [[0.0, 611.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 557.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 433.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 243.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 21.968253968253975, "minX": 1.7983821E12, "maxY": 57.78571428571427, "series": [{"data": [[1.7983821E12, 21.968253968253975], [1.79838222E12, 57.78571428571427], [1.79838216E12, 56.47608695652175]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838222E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 108.33333333333333, "minX": 1.0, "maxY": 5009.0, "series": [{"data": [[2.0, 5006.0], [3.0, 5006.0], [4.0, 5004.0], [5.0, 1461.5], [6.0, 5005.0], [7.0, 2588.0], [8.0, 1796.6666666666667], [9.0, 1822.0], [10.0, 1770.6666666666667], [11.0, 1092.2], [12.0, 2622.0], [13.0, 213.25], [14.0, 2087.6], [15.0, 966.8333333333333], [16.0, 5004.0], [17.0, 798.7777777777778], [18.0, 898.3333333333333], [19.0, 108.33333333333333], [20.0, 1341.125], [21.0, 1798.3333333333333], [22.0, 555.5], [23.0, 893.8333333333333], [24.0, 892.8333333333333], [25.0, 5004.0], [26.0, 460.75], [27.0, 804.0000000000001], [28.0, 935.3333333333333], [29.0, 922.6666666666667], [30.0, 1004.1666666666666], [31.0, 472.42105263157896], [32.0, 903.9999999999999], [33.0, 918.8333333333334], [34.0, 645.4], [35.0, 518.7142857142857], [36.0, 569.6363636363636], [37.0, 804.9999999999999], [38.0, 1248.8], [39.0, 668.5], [40.0, 223.57894736842104], [41.0, 3364.0], [42.0, 621.7272727272727], [43.0, 782.1111111111111], [44.0, 585.0588235294117], [45.0, 1145.3333333333333], [46.0, 1045.0], [47.0, 685.3076923076924], [48.0, 1194.0], [49.0, 1787.5], [51.0, 5006.0], [50.0, 5009.0], [53.0, 2031.4285714285713], [52.0, 5005.0], [54.0, 2469.75], [55.0, 2298.5], [56.0, 1699.6875000000002], [57.0, 1104.5333333333333], [58.0, 878.2857142857143], [59.0, 518.2142857142858], [60.0, 3514.2923076923057], [1.0, 5007.0]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[54.68492407809108, 2964.7890455531374]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 60.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 281.4, "minX": 1.7983821E12, "maxY": 394448.7, "series": [{"data": [[1.7983821E12, 57805.76666666667], [1.79838222E12, 293956.01666666666], [1.79838216E12, 394448.7]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7983821E12, 281.4], [1.79838222E12, 1391.3666666666666], [1.79838216E12, 1902.8]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838222E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 161.95238095238085, "minX": 1.7983821E12, "maxY": 3411.67919799499, "series": [{"data": [[1.7983821E12, 161.95238095238085], [1.79838222E12, 3411.67919799499], [1.79838216E12, 2961.0271739130426]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838222E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 152.26984126984132, "minX": 1.7983821E12, "maxY": 1579.3347826086963, "series": [{"data": [[1.7983821E12, 152.26984126984132], [1.79838222E12, 1054.278195488722], [1.79838216E12, 1579.3347826086963]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838222E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 21.54761904761905, "minX": 1.7983821E12, "maxY": 721.2832080200502, "series": [{"data": [[1.7983821E12, 21.54761904761905], [1.79838222E12, 721.2832080200502], [1.79838216E12, 182.436956521739]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838222E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 38.0, "minX": 1.7983821E12, "maxY": 16203.0, "series": [{"data": [[1.7983821E12, 462.0], [1.79838222E12, 8171.0], [1.79838216E12, 16203.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7983821E12, 41.0], [1.79838222E12, 263.0], [1.79838216E12, 38.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7983821E12, 274.09999999999997], [1.79838222E12, 2584.8], [1.79838216E12, 5878.900000000001]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7983821E12, 453.9000000000001], [1.79838222E12, 6653.439999999999], [1.79838216E12, 13348.51]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7983821E12, 147.0], [1.79838222E12, 1042.0], [1.79838216E12, 551.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.7983821E12, 333.0999999999999], [1.79838222E12, 4599.399999999995], [1.79838216E12, 8658.099999999999]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838222E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 139.0, "minX": 1.0, "maxY": 20012.0, "series": [{"data": [[33.0, 1185.0], [2.0, 3935.0], [35.0, 3275.0], [34.0, 1201.5], [36.0, 969.0], [37.0, 899.0], [39.0, 316.0], [41.0, 209.0], [40.0, 764.5], [3.0, 6464.5], [48.0, 831.0], [52.0, 401.0], [63.0, 241.0], [62.0, 145.0], [4.0, 198.0], [67.0, 217.5], [5.0, 3788.5], [6.0, 1780.0], [7.0, 2051.0], [8.0, 940.5], [9.0, 1739.5], [10.0, 6624.0], [12.0, 2071.0], [13.0, 3098.0], [14.0, 168.0], [15.0, 2867.0], [16.0, 139.0], [1.0, 8237.0], [17.0, 1161.0], [18.0, 929.0], [19.0, 800.0], [20.0, 1381.5], [21.0, 2602.0], [22.0, 593.0], [23.0, 1128.0], [24.0, 491.5], [26.0, 396.5], [28.0, 1483.0], [29.0, 1023.0], [30.0, 2313.0], [31.0, 153.5]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[2.0, 6617.5], [8.0, 20005.0], [35.0, 20004.0], [9.0, 20012.0], [10.0, 5006.0], [3.0, 5006.5], [13.0, 5006.0], [14.0, 14376.5], [16.0, 7513.0], [17.0, 20005.0], [19.0, 15497.0], [5.0, 19353.0], [22.0, 15681.5], [23.0, 20005.0], [6.0, 5007.0], [25.0, 5005.0], [29.0, 5004.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 67.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 0.0, "minX": 1.0, "maxY": 8067.0, "series": [{"data": [[33.0, 1166.0], [2.0, 3763.5], [35.0, 3182.0], [34.0, 1140.0], [36.0, 954.0], [37.0, 872.0], [39.0, 300.0], [41.0, 204.0], [40.0, 637.5], [3.0, 4764.0], [48.0, 800.5], [52.0, 391.5], [63.0, 233.0], [62.0, 139.5], [4.0, 193.0], [67.0, 210.0], [5.0, 3149.0], [6.0, 1774.0], [7.0, 1933.0], [8.0, 826.5], [9.0, 1714.0], [10.0, 6377.5], [12.0, 2055.0], [13.0, 3095.0], [14.0, 163.5], [15.0, 2350.0], [16.0, 131.0], [1.0, 8067.0], [17.0, 1123.0], [18.0, 892.0], [19.0, 779.5], [20.0, 1227.5], [21.0, 2547.5], [22.0, 544.0], [23.0, 1078.0], [24.0, 490.0], [26.0, 364.5], [28.0, 1462.0], [29.0, 987.0], [30.0, 2090.5], [31.0, 140.5]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[2.0, 0.0], [8.0, 0.0], [35.0, 0.0], [9.0, 0.0], [10.0, 0.0], [3.0, 0.0], [13.0, 0.0], [14.0, 0.0], [16.0, 0.0], [17.0, 0.0], [19.0, 0.0], [5.0, 0.0], [22.0, 0.0], [23.0, 0.0], [6.0, 0.0], [25.0, 0.0], [29.0, 0.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 67.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 2.1, "minX": 1.7983821E12, "maxY": 16.033333333333335, "series": [{"data": [[1.7983821E12, 2.1], [1.79838222E12, 12.6], [1.79838216E12, 16.033333333333335]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838222E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.06666666666666667, "minX": 1.7983821E12, "maxY": 14.2, "series": [{"data": [[1.7983821E12, 2.1], [1.79838222E12, 10.383333333333333], [1.79838216E12, 14.2]], "isOverall": false, "label": "200", "isController": false}, {"data": [[1.79838222E12, 1.0], [1.79838216E12, 1.0666666666666667]], "isOverall": false, "label": "Non HTTP response code: java.net.SocketTimeoutException", "isController": false}, {"data": [[1.79838222E12, 1.9166666666666667], [1.79838216E12, 0.06666666666666667]], "isOverall": false, "label": "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838222E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 1.1333333333333333, "minX": 1.7983821E12, "maxY": 14.2, "series": [{"data": [[1.7983821E12, 2.1], [1.79838222E12, 10.383333333333333], [1.79838216E12, 14.2]], "isOverall": false, "label": "GET Login Page-success", "isController": false}, {"data": [[1.79838222E12, 2.9166666666666665], [1.79838216E12, 1.1333333333333333]], "isOverall": false, "label": "GET Login Page-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838222E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 1.1333333333333333, "minX": 1.7983821E12, "maxY": 14.2, "series": [{"data": [[1.7983821E12, 2.1], [1.79838222E12, 10.383333333333333], [1.79838216E12, 14.2]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.79838222E12, 2.9166666666666665], [1.79838216E12, 1.1333333333333333]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838222E12, "title": "Total Transactions Per Second"}},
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

