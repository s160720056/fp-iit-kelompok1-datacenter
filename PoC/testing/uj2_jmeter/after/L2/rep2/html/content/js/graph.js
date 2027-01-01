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
        data: {"result": {"minY": 70.0, "minX": 0.0, "maxY": 23961.0, "series": [{"data": [[0.0, 70.0], [0.1, 82.0], [0.2, 93.0], [0.3, 98.0], [0.4, 101.0], [0.5, 110.0], [0.6, 115.0], [0.7, 123.0], [0.8, 127.0], [0.9, 137.0], [1.0, 142.0], [1.1, 147.0], [1.2, 156.0], [1.3, 180.0], [1.4, 180.0], [1.5, 184.0], [1.6, 201.0], [1.7, 206.0], [1.8, 207.0], [1.9, 209.0], [2.0, 213.0], [2.1, 216.0], [2.2, 217.0], [2.3, 218.0], [2.4, 222.0], [2.5, 228.0], [2.6, 230.0], [2.7, 231.0], [2.8, 235.0], [2.9, 237.0], [3.0, 239.0], [3.1, 243.0], [3.2, 254.0], [3.3, 257.0], [3.4, 259.0], [3.5, 265.0], [3.6, 271.0], [3.7, 278.0], [3.8, 286.0], [3.9, 288.0], [4.0, 300.0], [4.1, 306.0], [4.2, 306.0], [4.3, 308.0], [4.4, 309.0], [4.5, 314.0], [4.6, 315.0], [4.7, 318.0], [4.8, 321.0], [4.9, 323.0], [5.0, 327.0], [5.1, 328.0], [5.2, 335.0], [5.3, 336.0], [5.4, 338.0], [5.5, 340.0], [5.6, 346.0], [5.7, 348.0], [5.8, 353.0], [5.9, 356.0], [6.0, 362.0], [6.1, 364.0], [6.2, 364.0], [6.3, 374.0], [6.4, 381.0], [6.5, 384.0], [6.6, 387.0], [6.7, 394.0], [6.8, 396.0], [6.9, 402.0], [7.0, 407.0], [7.1, 411.0], [7.2, 417.0], [7.3, 424.0], [7.4, 427.0], [7.5, 430.0], [7.6, 433.0], [7.7, 434.0], [7.8, 443.0], [7.9, 446.0], [8.0, 448.0], [8.1, 455.0], [8.2, 457.0], [8.3, 460.0], [8.4, 468.0], [8.5, 475.0], [8.6, 480.0], [8.7, 484.0], [8.8, 505.0], [8.9, 509.0], [9.0, 513.0], [9.1, 515.0], [9.2, 530.0], [9.3, 538.0], [9.4, 550.0], [9.5, 555.0], [9.6, 558.0], [9.7, 561.0], [9.8, 568.0], [9.9, 574.0], [10.0, 577.0], [10.1, 581.0], [10.2, 592.0], [10.3, 594.0], [10.4, 601.0], [10.5, 616.0], [10.6, 622.0], [10.7, 624.0], [10.8, 632.0], [10.9, 635.0], [11.0, 639.0], [11.1, 641.0], [11.2, 646.0], [11.3, 655.0], [11.4, 659.0], [11.5, 664.0], [11.6, 665.0], [11.7, 668.0], [11.8, 673.0], [11.9, 678.0], [12.0, 680.0], [12.1, 692.0], [12.2, 700.0], [12.3, 702.0], [12.4, 712.0], [12.5, 714.0], [12.6, 716.0], [12.7, 718.0], [12.8, 726.0], [12.9, 732.0], [13.0, 735.0], [13.1, 736.0], [13.2, 738.0], [13.3, 740.0], [13.4, 742.0], [13.5, 745.0], [13.6, 746.0], [13.7, 749.0], [13.8, 750.0], [13.9, 755.0], [14.0, 766.0], [14.1, 771.0], [14.2, 772.0], [14.3, 773.0], [14.4, 778.0], [14.5, 781.0], [14.6, 787.0], [14.7, 790.0], [14.8, 794.0], [14.9, 795.0], [15.0, 801.0], [15.1, 806.0], [15.2, 807.0], [15.3, 809.0], [15.4, 818.0], [15.5, 820.0], [15.6, 831.0], [15.7, 838.0], [15.8, 844.0], [15.9, 846.0], [16.0, 849.0], [16.1, 852.0], [16.2, 855.0], [16.3, 860.0], [16.4, 868.0], [16.5, 880.0], [16.6, 886.0], [16.7, 888.0], [16.8, 891.0], [16.9, 900.0], [17.0, 910.0], [17.1, 913.0], [17.2, 925.0], [17.3, 932.0], [17.4, 941.0], [17.5, 953.0], [17.6, 953.0], [17.7, 958.0], [17.8, 962.0], [17.9, 964.0], [18.0, 967.0], [18.1, 972.0], [18.2, 974.0], [18.3, 982.0], [18.4, 991.0], [18.5, 1004.0], [18.6, 1010.0], [18.7, 1013.0], [18.8, 1019.0], [18.9, 1022.0], [19.0, 1025.0], [19.1, 1028.0], [19.2, 1029.0], [19.3, 1030.0], [19.4, 1031.0], [19.5, 1033.0], [19.6, 1034.0], [19.7, 1038.0], [19.8, 1044.0], [19.9, 1049.0], [20.0, 1056.0], [20.1, 1060.0], [20.2, 1061.0], [20.3, 1065.0], [20.4, 1069.0], [20.5, 1072.0], [20.6, 1076.0], [20.7, 1080.0], [20.8, 1082.0], [20.9, 1083.0], [21.0, 1084.0], [21.1, 1085.0], [21.2, 1087.0], [21.3, 1089.0], [21.4, 1092.0], [21.5, 1095.0], [21.6, 1097.0], [21.7, 1100.0], [21.8, 1102.0], [21.9, 1104.0], [22.0, 1106.0], [22.1, 1108.0], [22.2, 1110.0], [22.3, 1112.0], [22.4, 1116.0], [22.5, 1119.0], [22.6, 1126.0], [22.7, 1129.0], [22.8, 1134.0], [22.9, 1135.0], [23.0, 1136.0], [23.1, 1139.0], [23.2, 1143.0], [23.3, 1144.0], [23.4, 1151.0], [23.5, 1152.0], [23.6, 1156.0], [23.7, 1158.0], [23.8, 1161.0], [23.9, 1163.0], [24.0, 1164.0], [24.1, 1168.0], [24.2, 1174.0], [24.3, 1177.0], [24.4, 1181.0], [24.5, 1186.0], [24.6, 1186.0], [24.7, 1192.0], [24.8, 1195.0], [24.9, 1197.0], [25.0, 1200.0], [25.1, 1201.0], [25.2, 1203.0], [25.3, 1204.0], [25.4, 1206.0], [25.5, 1209.0], [25.6, 1211.0], [25.7, 1214.0], [25.8, 1215.0], [25.9, 1216.0], [26.0, 1217.0], [26.1, 1220.0], [26.2, 1226.0], [26.3, 1233.0], [26.4, 1235.0], [26.5, 1237.0], [26.6, 1239.0], [26.7, 1240.0], [26.8, 1242.0], [26.9, 1246.0], [27.0, 1250.0], [27.1, 1251.0], [27.2, 1254.0], [27.3, 1258.0], [27.4, 1260.0], [27.5, 1261.0], [27.6, 1261.0], [27.7, 1264.0], [27.8, 1268.0], [27.9, 1270.0], [28.0, 1271.0], [28.1, 1272.0], [28.2, 1273.0], [28.3, 1277.0], [28.4, 1277.0], [28.5, 1278.0], [28.6, 1282.0], [28.7, 1283.0], [28.8, 1284.0], [28.9, 1284.0], [29.0, 1286.0], [29.1, 1289.0], [29.2, 1289.0], [29.3, 1294.0], [29.4, 1296.0], [29.5, 1299.0], [29.6, 1300.0], [29.7, 1302.0], [29.8, 1303.0], [29.9, 1305.0], [30.0, 1305.0], [30.1, 1309.0], [30.2, 1311.0], [30.3, 1315.0], [30.4, 1316.0], [30.5, 1319.0], [30.6, 1324.0], [30.7, 1325.0], [30.8, 1330.0], [30.9, 1332.0], [31.0, 1335.0], [31.1, 1337.0], [31.2, 1339.0], [31.3, 1340.0], [31.4, 1341.0], [31.5, 1344.0], [31.6, 1348.0], [31.7, 1348.0], [31.8, 1350.0], [31.9, 1352.0], [32.0, 1352.0], [32.1, 1353.0], [32.2, 1355.0], [32.3, 1355.0], [32.4, 1359.0], [32.5, 1366.0], [32.6, 1366.0], [32.7, 1372.0], [32.8, 1372.0], [32.9, 1375.0], [33.0, 1379.0], [33.1, 1381.0], [33.2, 1383.0], [33.3, 1384.0], [33.4, 1386.0], [33.5, 1386.0], [33.6, 1389.0], [33.7, 1391.0], [33.8, 1392.0], [33.9, 1396.0], [34.0, 1396.0], [34.1, 1398.0], [34.2, 1399.0], [34.3, 1405.0], [34.4, 1405.0], [34.5, 1408.0], [34.6, 1413.0], [34.7, 1414.0], [34.8, 1415.0], [34.9, 1418.0], [35.0, 1420.0], [35.1, 1422.0], [35.2, 1423.0], [35.3, 1426.0], [35.4, 1426.0], [35.5, 1428.0], [35.6, 1429.0], [35.7, 1430.0], [35.8, 1432.0], [35.9, 1435.0], [36.0, 1437.0], [36.1, 1437.0], [36.2, 1439.0], [36.3, 1440.0], [36.4, 1440.0], [36.5, 1441.0], [36.6, 1444.0], [36.7, 1448.0], [36.8, 1450.0], [36.9, 1452.0], [37.0, 1453.0], [37.1, 1455.0], [37.2, 1459.0], [37.3, 1462.0], [37.4, 1468.0], [37.5, 1471.0], [37.6, 1473.0], [37.7, 1474.0], [37.8, 1475.0], [37.9, 1480.0], [38.0, 1481.0], [38.1, 1483.0], [38.2, 1483.0], [38.3, 1484.0], [38.4, 1484.0], [38.5, 1487.0], [38.6, 1488.0], [38.7, 1489.0], [38.8, 1490.0], [38.9, 1499.0], [39.0, 1504.0], [39.1, 1508.0], [39.2, 1510.0], [39.3, 1512.0], [39.4, 1512.0], [39.5, 1516.0], [39.6, 1521.0], [39.7, 1527.0], [39.8, 1532.0], [39.9, 1534.0], [40.0, 1536.0], [40.1, 1539.0], [40.2, 1539.0], [40.3, 1543.0], [40.4, 1548.0], [40.5, 1552.0], [40.6, 1552.0], [40.7, 1553.0], [40.8, 1556.0], [40.9, 1556.0], [41.0, 1557.0], [41.1, 1565.0], [41.2, 1568.0], [41.3, 1570.0], [41.4, 1572.0], [41.5, 1573.0], [41.6, 1575.0], [41.7, 1576.0], [41.8, 1580.0], [41.9, 1583.0], [42.0, 1585.0], [42.1, 1588.0], [42.2, 1592.0], [42.3, 1595.0], [42.4, 1597.0], [42.5, 1599.0], [42.6, 1599.0], [42.7, 1600.0], [42.8, 1600.0], [42.9, 1603.0], [43.0, 1605.0], [43.1, 1608.0], [43.2, 1610.0], [43.3, 1611.0], [43.4, 1612.0], [43.5, 1613.0], [43.6, 1616.0], [43.7, 1618.0], [43.8, 1620.0], [43.9, 1621.0], [44.0, 1622.0], [44.1, 1630.0], [44.2, 1634.0], [44.3, 1636.0], [44.4, 1642.0], [44.5, 1643.0], [44.6, 1645.0], [44.7, 1652.0], [44.8, 1656.0], [44.9, 1660.0], [45.0, 1664.0], [45.1, 1665.0], [45.2, 1668.0], [45.3, 1668.0], [45.4, 1669.0], [45.5, 1671.0], [45.6, 1674.0], [45.7, 1675.0], [45.8, 1678.0], [45.9, 1679.0], [46.0, 1679.0], [46.1, 1683.0], [46.2, 1692.0], [46.3, 1692.0], [46.4, 1697.0], [46.5, 1699.0], [46.6, 1701.0], [46.7, 1702.0], [46.8, 1702.0], [46.9, 1703.0], [47.0, 1703.0], [47.1, 1706.0], [47.2, 1707.0], [47.3, 1709.0], [47.4, 1715.0], [47.5, 1717.0], [47.6, 1719.0], [47.7, 1719.0], [47.8, 1724.0], [47.9, 1726.0], [48.0, 1729.0], [48.1, 1732.0], [48.2, 1735.0], [48.3, 1737.0], [48.4, 1740.0], [48.5, 1742.0], [48.6, 1749.0], [48.7, 1749.0], [48.8, 1755.0], [48.9, 1757.0], [49.0, 1760.0], [49.1, 1763.0], [49.2, 1766.0], [49.3, 1774.0], [49.4, 1778.0], [49.5, 1782.0], [49.6, 1786.0], [49.7, 1786.0], [49.8, 1790.0], [49.9, 1796.0], [50.0, 1800.0], [50.1, 1801.0], [50.2, 1804.0], [50.3, 1805.0], [50.4, 1808.0], [50.5, 1810.0], [50.6, 1816.0], [50.7, 1819.0], [50.8, 1820.0], [50.9, 1822.0], [51.0, 1823.0], [51.1, 1830.0], [51.2, 1832.0], [51.3, 1833.0], [51.4, 1839.0], [51.5, 1841.0], [51.6, 1843.0], [51.7, 1844.0], [51.8, 1846.0], [51.9, 1857.0], [52.0, 1861.0], [52.1, 1865.0], [52.2, 1866.0], [52.3, 1870.0], [52.4, 1877.0], [52.5, 1880.0], [52.6, 1882.0], [52.7, 1886.0], [52.8, 1888.0], [52.9, 1892.0], [53.0, 1892.0], [53.1, 1904.0], [53.2, 1907.0], [53.3, 1911.0], [53.4, 1924.0], [53.5, 1925.0], [53.6, 1925.0], [53.7, 1930.0], [53.8, 1933.0], [53.9, 1938.0], [54.0, 1947.0], [54.1, 1951.0], [54.2, 1954.0], [54.3, 1961.0], [54.4, 1967.0], [54.5, 1969.0], [54.6, 1981.0], [54.7, 1985.0], [54.8, 1991.0], [54.9, 1995.0], [55.0, 2000.0], [55.1, 2010.0], [55.2, 2016.0], [55.3, 2020.0], [55.4, 2025.0], [55.5, 2030.0], [55.6, 2033.0], [55.7, 2041.0], [55.8, 2048.0], [55.9, 2052.0], [56.0, 2053.0], [56.1, 2060.0], [56.2, 2063.0], [56.3, 2065.0], [56.4, 2072.0], [56.5, 2074.0], [56.6, 2079.0], [56.7, 2080.0], [56.8, 2083.0], [56.9, 2085.0], [57.0, 2092.0], [57.1, 2098.0], [57.2, 2109.0], [57.3, 2116.0], [57.4, 2118.0], [57.5, 2119.0], [57.6, 2120.0], [57.7, 2123.0], [57.8, 2130.0], [57.9, 2134.0], [58.0, 2136.0], [58.1, 2141.0], [58.2, 2146.0], [58.3, 2148.0], [58.4, 2152.0], [58.5, 2157.0], [58.6, 2159.0], [58.7, 2162.0], [58.8, 2169.0], [58.9, 2175.0], [59.0, 2181.0], [59.1, 2186.0], [59.2, 2197.0], [59.3, 2202.0], [59.4, 2203.0], [59.5, 2205.0], [59.6, 2216.0], [59.7, 2219.0], [59.8, 2223.0], [59.9, 2225.0], [60.0, 2229.0], [60.1, 2232.0], [60.2, 2233.0], [60.3, 2234.0], [60.4, 2242.0], [60.5, 2253.0], [60.6, 2255.0], [60.7, 2259.0], [60.8, 2270.0], [60.9, 2274.0], [61.0, 2280.0], [61.1, 2282.0], [61.2, 2291.0], [61.3, 2295.0], [61.4, 2296.0], [61.5, 2298.0], [61.6, 2311.0], [61.7, 2312.0], [61.8, 2314.0], [61.9, 2318.0], [62.0, 2322.0], [62.1, 2328.0], [62.2, 2332.0], [62.3, 2333.0], [62.4, 2340.0], [62.5, 2344.0], [62.6, 2346.0], [62.7, 2352.0], [62.8, 2363.0], [62.9, 2366.0], [63.0, 2370.0], [63.1, 2375.0], [63.2, 2384.0], [63.3, 2399.0], [63.4, 2406.0], [63.5, 2416.0], [63.6, 2419.0], [63.7, 2426.0], [63.8, 2429.0], [63.9, 2436.0], [64.0, 2441.0], [64.1, 2448.0], [64.2, 2454.0], [64.3, 2458.0], [64.4, 2464.0], [64.5, 2472.0], [64.6, 2482.0], [64.7, 2486.0], [64.8, 2492.0], [64.9, 2496.0], [65.0, 2504.0], [65.1, 2515.0], [65.2, 2518.0], [65.3, 2522.0], [65.4, 2526.0], [65.5, 2529.0], [65.6, 2530.0], [65.7, 2533.0], [65.8, 2535.0], [65.9, 2538.0], [66.0, 2543.0], [66.1, 2546.0], [66.2, 2554.0], [66.3, 2556.0], [66.4, 2561.0], [66.5, 2563.0], [66.6, 2567.0], [66.7, 2568.0], [66.8, 2570.0], [66.9, 2575.0], [67.0, 2587.0], [67.1, 2588.0], [67.2, 2591.0], [67.3, 2594.0], [67.4, 2594.0], [67.5, 2599.0], [67.6, 2601.0], [67.7, 2610.0], [67.8, 2613.0], [67.9, 2617.0], [68.0, 2626.0], [68.1, 2627.0], [68.2, 2633.0], [68.3, 2637.0], [68.4, 2649.0], [68.5, 2655.0], [68.6, 2657.0], [68.7, 2662.0], [68.8, 2666.0], [68.9, 2667.0], [69.0, 2676.0], [69.1, 2680.0], [69.2, 2694.0], [69.3, 2702.0], [69.4, 2709.0], [69.5, 2717.0], [69.6, 2723.0], [69.7, 2732.0], [69.8, 2743.0], [69.9, 2752.0], [70.0, 2760.0], [70.1, 2767.0], [70.2, 2772.0], [70.3, 2778.0], [70.4, 2790.0], [70.5, 2794.0], [70.6, 2796.0], [70.7, 2805.0], [70.8, 2829.0], [70.9, 2840.0], [71.0, 2851.0], [71.1, 2854.0], [71.2, 2861.0], [71.3, 2863.0], [71.4, 2875.0], [71.5, 2878.0], [71.6, 2894.0], [71.7, 2909.0], [71.8, 2914.0], [71.9, 2916.0], [72.0, 2919.0], [72.1, 2925.0], [72.2, 2931.0], [72.3, 2938.0], [72.4, 2941.0], [72.5, 2949.0], [72.6, 2956.0], [72.7, 2968.0], [72.8, 2978.0], [72.9, 2987.0], [73.0, 2995.0], [73.1, 3002.0], [73.2, 3008.0], [73.3, 3012.0], [73.4, 3022.0], [73.5, 3027.0], [73.6, 3028.0], [73.7, 3039.0], [73.8, 3050.0], [73.9, 3060.0], [74.0, 3062.0], [74.1, 3064.0], [74.2, 3068.0], [74.3, 3089.0], [74.4, 3105.0], [74.5, 3115.0], [74.6, 3125.0], [74.7, 3135.0], [74.8, 3155.0], [74.9, 3161.0], [75.0, 3166.0], [75.1, 3173.0], [75.2, 3184.0], [75.3, 3191.0], [75.4, 3202.0], [75.5, 3218.0], [75.6, 3241.0], [75.7, 3250.0], [75.8, 3259.0], [75.9, 3268.0], [76.0, 3294.0], [76.1, 3303.0], [76.2, 3306.0], [76.3, 3307.0], [76.4, 3309.0], [76.5, 3317.0], [76.6, 3321.0], [76.7, 3330.0], [76.8, 3336.0], [76.9, 3346.0], [77.0, 3355.0], [77.1, 3361.0], [77.2, 3366.0], [77.3, 3376.0], [77.4, 3392.0], [77.5, 3399.0], [77.6, 3417.0], [77.7, 3447.0], [77.8, 3459.0], [77.9, 3472.0], [78.0, 3488.0], [78.1, 3496.0], [78.2, 3509.0], [78.3, 3537.0], [78.4, 3547.0], [78.5, 3551.0], [78.6, 3557.0], [78.7, 3565.0], [78.8, 3575.0], [78.9, 3582.0], [79.0, 3586.0], [79.1, 3594.0], [79.2, 3597.0], [79.3, 3599.0], [79.4, 3617.0], [79.5, 3620.0], [79.6, 3628.0], [79.7, 3637.0], [79.8, 3638.0], [79.9, 3642.0], [80.0, 3651.0], [80.1, 3656.0], [80.2, 3670.0], [80.3, 3675.0], [80.4, 3685.0], [80.5, 3717.0], [80.6, 3737.0], [80.7, 3746.0], [80.8, 3752.0], [80.9, 3763.0], [81.0, 3773.0], [81.1, 3782.0], [81.2, 3789.0], [81.3, 3841.0], [81.4, 3864.0], [81.5, 3871.0], [81.6, 3922.0], [81.7, 3957.0], [81.8, 3960.0], [81.9, 3976.0], [82.0, 3997.0], [82.1, 4011.0], [82.2, 4042.0], [82.3, 4053.0], [82.4, 4056.0], [82.5, 4070.0], [82.6, 4080.0], [82.7, 4088.0], [82.8, 4138.0], [82.9, 4157.0], [83.0, 4175.0], [83.1, 4227.0], [83.2, 4248.0], [83.3, 4258.0], [83.4, 4262.0], [83.5, 4269.0], [83.6, 4296.0], [83.7, 4322.0], [83.8, 4370.0], [83.9, 4402.0], [84.0, 4415.0], [84.1, 4440.0], [84.2, 4456.0], [84.3, 4461.0], [84.4, 4472.0], [84.5, 4498.0], [84.6, 4514.0], [84.7, 4537.0], [84.8, 4556.0], [84.9, 4563.0], [85.0, 4581.0], [85.1, 4588.0], [85.2, 4603.0], [85.3, 4613.0], [85.4, 4638.0], [85.5, 4647.0], [85.6, 4659.0], [85.7, 4669.0], [85.8, 4716.0], [85.9, 4725.0], [86.0, 4742.0], [86.1, 4753.0], [86.2, 4782.0], [86.3, 4794.0], [86.4, 4809.0], [86.5, 4826.0], [86.6, 4840.0], [86.7, 4860.0], [86.8, 4868.0], [86.9, 4875.0], [87.0, 4900.0], [87.1, 4924.0], [87.2, 4954.0], [87.3, 4963.0], [87.4, 4981.0], [87.5, 4992.0], [87.6, 5008.0], [87.7, 5010.0], [87.8, 5017.0], [87.9, 5021.0], [88.0, 5024.0], [88.1, 5036.0], [88.2, 5041.0], [88.3, 5045.0], [88.4, 5083.0], [88.5, 5094.0], [88.6, 5103.0], [88.7, 5130.0], [88.8, 5152.0], [88.9, 5167.0], [89.0, 5196.0], [89.1, 5205.0], [89.2, 5214.0], [89.3, 5231.0], [89.4, 5255.0], [89.5, 5290.0], [89.6, 5306.0], [89.7, 5328.0], [89.8, 5341.0], [89.9, 5362.0], [90.0, 5401.0], [90.1, 5411.0], [90.2, 5439.0], [90.3, 5448.0], [90.4, 5474.0], [90.5, 5490.0], [90.6, 5501.0], [90.7, 5538.0], [90.8, 5564.0], [90.9, 5583.0], [91.0, 5616.0], [91.1, 5645.0], [91.2, 5659.0], [91.3, 5706.0], [91.4, 5756.0], [91.5, 5769.0], [91.6, 5774.0], [91.7, 5811.0], [91.8, 5835.0], [91.9, 5894.0], [92.0, 5903.0], [92.1, 5961.0], [92.2, 5988.0], [92.3, 6071.0], [92.4, 6126.0], [92.5, 6164.0], [92.6, 6191.0], [92.7, 6206.0], [92.8, 6245.0], [92.9, 6256.0], [93.0, 6264.0], [93.1, 6281.0], [93.2, 6341.0], [93.3, 6414.0], [93.4, 6447.0], [93.5, 6503.0], [93.6, 6515.0], [93.7, 6539.0], [93.8, 6552.0], [93.9, 6612.0], [94.0, 6701.0], [94.1, 6765.0], [94.2, 6802.0], [94.3, 6861.0], [94.4, 6915.0], [94.5, 7024.0], [94.6, 7115.0], [94.7, 7141.0], [94.8, 7183.0], [94.9, 7254.0], [95.0, 7317.0], [95.1, 7368.0], [95.2, 7393.0], [95.3, 7480.0], [95.4, 7536.0], [95.5, 7563.0], [95.6, 7645.0], [95.7, 7696.0], [95.8, 7776.0], [95.9, 7809.0], [96.0, 7863.0], [96.1, 7866.0], [96.2, 7885.0], [96.3, 8116.0], [96.4, 8203.0], [96.5, 8236.0], [96.6, 8328.0], [96.7, 8368.0], [96.8, 8437.0], [96.9, 8656.0], [97.0, 8731.0], [97.1, 8873.0], [97.2, 9131.0], [97.3, 9413.0], [97.4, 9552.0], [97.5, 9559.0], [97.6, 9644.0], [97.7, 9688.0], [97.8, 9737.0], [97.9, 9762.0], [98.0, 9835.0], [98.1, 9861.0], [98.2, 9909.0], [98.3, 9911.0], [98.4, 9917.0], [98.5, 10047.0], [98.6, 10115.0], [98.7, 10330.0], [98.8, 10418.0], [98.9, 10661.0], [99.0, 10723.0], [99.1, 11035.0], [99.2, 11226.0], [99.3, 11270.0], [99.4, 11770.0], [99.5, 12399.0], [99.6, 12719.0], [99.7, 13486.0], [99.8, 13859.0], [99.9, 14461.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 97.0, "series": [{"data": [[0.0, 8.0], [100.0, 24.0], [200.0, 50.0], [300.0, 60.0], [400.0, 39.0], [500.0, 33.0], [600.0, 37.0], [700.0, 58.0], [800.0, 39.0], [900.0, 33.0], [1000.0, 67.0], [1100.0, 68.0], [1200.0, 95.0], [1300.0, 96.0], [1400.0, 97.0], [1500.0, 76.0], [1600.0, 81.0], [1700.0, 71.0], [1800.0, 63.0], [1900.0, 40.0], [2000.0, 46.0], [2100.0, 42.0], [2200.0, 48.0], [2300.0, 37.0], [2400.0, 34.0], [2500.0, 52.0], [2600.0, 37.0], [2700.0, 27.0], [2800.0, 21.0], [2900.0, 30.0], [3000.0, 27.0], [3100.0, 21.0], [3300.0, 31.0], [3200.0, 13.0], [3400.0, 12.0], [3500.0, 25.0], [3600.0, 23.0], [3700.0, 16.0], [3800.0, 6.0], [3900.0, 11.0], [4000.0, 14.0], [4300.0, 4.0], [4100.0, 6.0], [4200.0, 14.0], [4500.0, 14.0], [4400.0, 13.0], [4600.0, 11.0], [4700.0, 13.0], [4800.0, 13.0], [5000.0, 22.0], [4900.0, 11.0], [5100.0, 10.0], [5300.0, 9.0], [5200.0, 10.0], [5400.0, 12.0], [5500.0, 9.0], [5600.0, 6.0], [5800.0, 6.0], [5700.0, 8.0], [6000.0, 3.0], [5900.0, 5.0], [6100.0, 7.0], [6200.0, 9.0], [6300.0, 3.0], [6400.0, 4.0], [6500.0, 9.0], [6600.0, 2.0], [6800.0, 4.0], [6700.0, 4.0], [6900.0, 1.0], [7100.0, 5.0], [7000.0, 3.0], [7300.0, 5.0], [7200.0, 3.0], [7400.0, 3.0], [7500.0, 4.0], [7600.0, 4.0], [7800.0, 7.0], [7700.0, 3.0], [8100.0, 3.0], [8200.0, 4.0], [8300.0, 4.0], [8600.0, 3.0], [8700.0, 2.0], [8400.0, 1.0], [8800.0, 3.0], [9100.0, 1.0], [9700.0, 5.0], [9600.0, 4.0], [9300.0, 1.0], [9500.0, 4.0], [9400.0, 1.0], [10000.0, 1.0], [9800.0, 3.0], [9900.0, 8.0], [10100.0, 2.0], [10200.0, 1.0], [10600.0, 1.0], [10300.0, 2.0], [10700.0, 2.0], [10400.0, 2.0], [11000.0, 1.0], [11200.0, 3.0], [10800.0, 1.0], [11100.0, 1.0], [11300.0, 1.0], [11700.0, 1.0], [12100.0, 1.0], [12700.0, 1.0], [12500.0, 1.0], [12300.0, 1.0], [13100.0, 1.0], [13400.0, 1.0], [13500.0, 1.0], [13800.0, 1.0], [14200.0, 1.0], [14800.0, 1.0], [14400.0, 1.0], [23900.0, 1.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 23900.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 8.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 1253.0, "series": [{"data": [[0.0, 181.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 623.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 1253.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 8.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 49.62874251497007, "minX": 1.79838252E12, "maxY": 60.0, "series": [{"data": [[1.79838258E12, 60.0], [1.79838252E12, 57.16916916916919], [1.79838264E12, 49.62874251497007]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838264E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 98.0, "minX": 4.0, "maxY": 5164.5, "series": [{"data": [[4.0, 3855.5], [5.0, 2601.0], [6.0, 1623.0], [7.0, 922.0], [8.0, 2440.5], [10.0, 296.2], [11.0, 103.5], [12.0, 2138.6], [13.0, 687.2], [14.0, 1412.5], [15.0, 867.0], [16.0, 489.00000000000006], [17.0, 98.0], [18.0, 155.0], [19.0, 1629.0], [20.0, 223.33333333333334], [21.0, 138.5], [24.0, 2818.2], [25.0, 2916.0], [26.0, 2801.0], [27.0, 2918.0], [28.0, 2257.5], [29.0, 2694.0], [31.0, 2724.5], [33.0, 2656.0], [32.0, 2680.0], [35.0, 2637.0], [34.0, 2695.0], [39.0, 2587.0], [38.0, 2533.0], [40.0, 3086.25], [41.0, 2546.0], [42.0, 2557.0], [44.0, 3583.6666666666665], [45.0, 5000.428571428572], [46.0, 5164.5], [47.0, 2577.0], [48.0, 2528.0], [50.0, 4682.833333333334], [51.0, 2312.0], [52.0, 3645.714285714286], [53.0, 2695.285714285714], [54.0, 4619.714285714285], [55.0, 2836.5555555555557], [56.0, 1383.7647058823527], [57.0, 1048.2727272727273], [58.0, 1084.0714285714287], [59.0, 365.9], [60.0, 2597.9004841312544]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[57.79176755447938, 2554.510411622277]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 60.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 372.96666666666664, "minX": 1.79838252E12, "maxY": 457914.1, "series": [{"data": [[1.79838258E12, 409537.23333333334], [1.79838252E12, 457914.1], [1.79838264E12, 76618.93333333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79838258E12, 1992.1333333333334], [1.79838252E12, 2228.866666666667], [1.79838264E12, 372.96666666666664]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838264E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 1878.7847847847843, "minX": 1.79838252E12, "maxY": 3389.3036707452743, "series": [{"data": [[1.79838258E12, 3389.3036707452743], [1.79838252E12, 1878.7847847847843], [1.79838264E12, 2102.8383233532936]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838264E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 1676.9029029029027, "minX": 1.79838252E12, "maxY": 2920.5194660734155, "series": [{"data": [[1.79838258E12, 2920.5194660734155], [1.79838252E12, 1676.9029029029027], [1.79838264E12, 1898.5389221556895]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838264E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 32.580838323353284, "minX": 1.79838252E12, "maxY": 242.88876529477173, "series": [{"data": [[1.79838258E12, 242.88876529477173], [1.79838252E12, 95.14614614614614], [1.79838264E12, 32.580838323353284]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838264E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 70.0, "minX": 1.79838252E12, "maxY": 14820.0, "series": [{"data": [[1.79838258E12, 14820.0], [1.79838252E12, 10661.0], [1.79838264E12, 10206.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79838258E12, 75.0], [1.79838252E12, 70.0], [1.79838264E12, 1029.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79838258E12, 7441.300000000003], [1.79838252E12, 3976.8], [1.79838264E12, 2916.4]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79838258E12, 12410.829999999989], [1.79838252E12, 6594.519999999995], [1.79838264E12, 7891.279999999977]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79838258E12, 2312.0], [1.79838252E12, 1384.0], [1.79838264E12, 1751.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79838258E12, 9582.799999999994], [1.79838252E12, 5022.199999999999], [1.79838264E12, 4547.2]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838264E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 239.0, "minX": 1.0, "maxY": 13859.0, "series": [{"data": [[32.0, 742.0], [33.0, 1568.0], [2.0, 4327.0], [36.0, 1274.0], [41.0, 897.0], [40.0, 1068.5], [45.0, 1290.0], [47.0, 239.0], [3.0, 6281.0], [49.0, 484.0], [59.0, 364.0], [4.0, 5867.5], [5.0, 2781.5], [6.0, 3420.5], [7.0, 3010.0], [8.0, 4911.0], [9.0, 2185.5], [10.0, 4047.5], [11.0, 1700.0], [12.0, 1014.5], [13.0, 2156.5], [14.0, 2421.0], [15.0, 1651.0], [1.0, 3356.5], [16.0, 1868.0], [17.0, 3376.0], [18.0, 2484.0], [19.0, 1583.5], [20.0, 1538.5], [21.0, 3298.5], [22.0, 2210.5], [23.0, 2562.0], [24.0, 1802.5], [25.0, 2699.5], [26.0, 1814.0], [27.0, 1576.0], [28.0, 1741.0], [29.0, 2119.0], [30.0, 1097.0], [31.0, 860.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[32.0, 5010.0], [19.0, 5008.5], [24.0, 5007.0], [27.0, 13859.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 59.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 0.0, "minX": 1.0, "maxY": 6256.0, "series": [{"data": [[32.0, 732.0], [33.0, 1538.0], [2.0, 3654.0], [36.0, 1244.0], [41.0, 896.0], [40.0, 1057.5], [45.0, 1118.0], [47.0, 236.0], [3.0, 6256.0], [49.0, 460.0], [59.0, 360.0], [4.0, 4929.0], [5.0, 2629.0], [6.0, 2904.0], [7.0, 2970.0], [8.0, 4857.0], [9.0, 2150.5], [10.0, 3294.5], [11.0, 1619.0], [12.0, 939.5], [13.0, 2102.0], [14.0, 2247.5], [15.0, 1606.0], [1.0, 1852.0], [16.0, 1859.5], [17.0, 2793.0], [18.0, 1941.5], [19.0, 1492.5], [20.0, 1449.0], [21.0, 2166.0], [22.0, 2101.0], [23.0, 2494.0], [24.0, 1730.5], [25.0, 2551.0], [26.0, 1711.0], [27.0, 1536.0], [28.0, 1740.5], [29.0, 2073.0], [30.0, 1081.5], [31.0, 836.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[32.0, 0.0], [19.0, 0.0], [24.0, 0.0], [27.0, 1608.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 59.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 2.1666666666666665, "minX": 1.79838252E12, "maxY": 17.483333333333334, "series": [{"data": [[1.79838258E12, 14.766666666666667], [1.79838252E12, 17.483333333333334], [1.79838264E12, 2.1666666666666665]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838264E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.79838252E12, "maxY": 16.633333333333333, "series": [{"data": [[1.79838258E12, 14.866666666666667], [1.79838252E12, 16.633333333333333], [1.79838264E12, 2.783333333333333]], "isOverall": false, "label": "200", "isController": false}, {"data": [[1.79838258E12, 0.05]], "isOverall": false, "label": "Non HTTP response code: java.net.SocketTimeoutException", "isController": false}, {"data": [[1.79838258E12, 0.06666666666666667], [1.79838252E12, 0.016666666666666666]], "isOverall": false, "label": "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838264E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.79838252E12, "maxY": 16.633333333333333, "series": [{"data": [[1.79838258E12, 14.866666666666667], [1.79838252E12, 16.633333333333333], [1.79838264E12, 2.783333333333333]], "isOverall": false, "label": "GET Login Page-success", "isController": false}, {"data": [[1.79838258E12, 0.11666666666666667], [1.79838252E12, 0.016666666666666666]], "isOverall": false, "label": "GET Login Page-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838264E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.79838252E12, "maxY": 16.633333333333333, "series": [{"data": [[1.79838258E12, 14.866666666666667], [1.79838252E12, 16.633333333333333], [1.79838264E12, 2.783333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.79838258E12, 0.11666666666666667], [1.79838252E12, 0.016666666666666666]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838264E12, "title": "Total Transactions Per Second"}},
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

