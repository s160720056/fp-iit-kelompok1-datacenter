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
        data: {"result": {"minY": 38.0, "minX": 0.0, "maxY": 25043.0, "series": [{"data": [[0.0, 38.0], [0.1, 46.0], [0.2, 47.0], [0.3, 47.0], [0.4, 49.0], [0.5, 50.0], [0.6, 50.0], [0.7, 50.0], [0.8, 54.0], [0.9, 54.0], [1.0, 55.0], [1.1, 55.0], [1.2, 58.0], [1.3, 60.0], [1.4, 60.0], [1.5, 62.0], [1.6, 62.0], [1.7, 63.0], [1.8, 63.0], [1.9, 64.0], [2.0, 64.0], [2.1, 64.0], [2.2, 65.0], [2.3, 65.0], [2.4, 66.0], [2.5, 66.0], [2.6, 66.0], [2.7, 66.0], [2.8, 67.0], [2.9, 67.0], [3.0, 68.0], [3.1, 69.0], [3.2, 71.0], [3.3, 71.0], [3.4, 72.0], [3.5, 72.0], [3.6, 72.0], [3.7, 73.0], [3.8, 73.0], [3.9, 74.0], [4.0, 76.0], [4.1, 77.0], [4.2, 77.0], [4.3, 77.0], [4.4, 77.0], [4.5, 77.0], [4.6, 77.0], [4.7, 79.0], [4.8, 79.0], [4.9, 79.0], [5.0, 80.0], [5.1, 80.0], [5.2, 81.0], [5.3, 81.0], [5.4, 81.0], [5.5, 81.0], [5.6, 81.0], [5.7, 82.0], [5.8, 82.0], [5.9, 82.0], [6.0, 82.0], [6.1, 83.0], [6.2, 83.0], [6.3, 84.0], [6.4, 84.0], [6.5, 85.0], [6.6, 85.0], [6.7, 85.0], [6.8, 85.0], [6.9, 86.0], [7.0, 86.0], [7.1, 86.0], [7.2, 87.0], [7.3, 87.0], [7.4, 87.0], [7.5, 87.0], [7.6, 87.0], [7.7, 88.0], [7.8, 89.0], [7.9, 90.0], [8.0, 90.0], [8.1, 90.0], [8.2, 91.0], [8.3, 91.0], [8.4, 91.0], [8.5, 92.0], [8.6, 92.0], [8.7, 93.0], [8.8, 93.0], [8.9, 94.0], [9.0, 94.0], [9.1, 94.0], [9.2, 95.0], [9.3, 96.0], [9.4, 97.0], [9.5, 97.0], [9.6, 98.0], [9.7, 98.0], [9.8, 98.0], [9.9, 99.0], [10.0, 99.0], [10.1, 99.0], [10.2, 100.0], [10.3, 100.0], [10.4, 101.0], [10.5, 101.0], [10.6, 102.0], [10.7, 102.0], [10.8, 103.0], [10.9, 103.0], [11.0, 104.0], [11.1, 104.0], [11.2, 104.0], [11.3, 106.0], [11.4, 106.0], [11.5, 106.0], [11.6, 106.0], [11.7, 107.0], [11.8, 107.0], [11.9, 107.0], [12.0, 108.0], [12.1, 108.0], [12.2, 108.0], [12.3, 109.0], [12.4, 109.0], [12.5, 109.0], [12.6, 109.0], [12.7, 109.0], [12.8, 109.0], [12.9, 110.0], [13.0, 110.0], [13.1, 110.0], [13.2, 110.0], [13.3, 110.0], [13.4, 111.0], [13.5, 112.0], [13.6, 112.0], [13.7, 113.0], [13.8, 113.0], [13.9, 114.0], [14.0, 114.0], [14.1, 115.0], [14.2, 115.0], [14.3, 116.0], [14.4, 116.0], [14.5, 117.0], [14.6, 117.0], [14.7, 117.0], [14.8, 117.0], [14.9, 118.0], [15.0, 118.0], [15.1, 118.0], [15.2, 119.0], [15.3, 119.0], [15.4, 120.0], [15.5, 121.0], [15.6, 122.0], [15.7, 122.0], [15.8, 122.0], [15.9, 122.0], [16.0, 122.0], [16.1, 123.0], [16.2, 123.0], [16.3, 124.0], [16.4, 124.0], [16.5, 124.0], [16.6, 125.0], [16.7, 125.0], [16.8, 125.0], [16.9, 126.0], [17.0, 127.0], [17.1, 127.0], [17.2, 128.0], [17.3, 128.0], [17.4, 128.0], [17.5, 129.0], [17.6, 130.0], [17.7, 130.0], [17.8, 130.0], [17.9, 130.0], [18.0, 131.0], [18.1, 131.0], [18.2, 131.0], [18.3, 131.0], [18.4, 131.0], [18.5, 132.0], [18.6, 133.0], [18.7, 134.0], [18.8, 134.0], [18.9, 134.0], [19.0, 135.0], [19.1, 135.0], [19.2, 136.0], [19.3, 137.0], [19.4, 137.0], [19.5, 138.0], [19.6, 138.0], [19.7, 138.0], [19.8, 138.0], [19.9, 139.0], [20.0, 139.0], [20.1, 140.0], [20.2, 140.0], [20.3, 140.0], [20.4, 141.0], [20.5, 141.0], [20.6, 142.0], [20.7, 143.0], [20.8, 144.0], [20.9, 144.0], [21.0, 145.0], [21.1, 146.0], [21.2, 147.0], [21.3, 147.0], [21.4, 148.0], [21.5, 148.0], [21.6, 149.0], [21.7, 149.0], [21.8, 150.0], [21.9, 150.0], [22.0, 150.0], [22.1, 150.0], [22.2, 151.0], [22.3, 151.0], [22.4, 152.0], [22.5, 152.0], [22.6, 152.0], [22.7, 152.0], [22.8, 153.0], [22.9, 153.0], [23.0, 154.0], [23.1, 154.0], [23.2, 154.0], [23.3, 154.0], [23.4, 155.0], [23.5, 156.0], [23.6, 156.0], [23.7, 156.0], [23.8, 156.0], [23.9, 157.0], [24.0, 157.0], [24.1, 157.0], [24.2, 157.0], [24.3, 157.0], [24.4, 157.0], [24.5, 158.0], [24.6, 158.0], [24.7, 159.0], [24.8, 160.0], [24.9, 160.0], [25.0, 161.0], [25.1, 161.0], [25.2, 162.0], [25.3, 162.0], [25.4, 162.0], [25.5, 163.0], [25.6, 163.0], [25.7, 163.0], [25.8, 164.0], [25.9, 164.0], [26.0, 164.0], [26.1, 165.0], [26.2, 166.0], [26.3, 166.0], [26.4, 166.0], [26.5, 167.0], [26.6, 167.0], [26.7, 168.0], [26.8, 168.0], [26.9, 169.0], [27.0, 169.0], [27.1, 169.0], [27.2, 171.0], [27.3, 171.0], [27.4, 172.0], [27.5, 172.0], [27.6, 173.0], [27.7, 173.0], [27.8, 173.0], [27.9, 174.0], [28.0, 174.0], [28.1, 175.0], [28.2, 176.0], [28.3, 176.0], [28.4, 176.0], [28.5, 176.0], [28.6, 177.0], [28.7, 177.0], [28.8, 177.0], [28.9, 177.0], [29.0, 179.0], [29.1, 180.0], [29.2, 180.0], [29.3, 181.0], [29.4, 181.0], [29.5, 182.0], [29.6, 182.0], [29.7, 183.0], [29.8, 183.0], [29.9, 183.0], [30.0, 183.0], [30.1, 184.0], [30.2, 185.0], [30.3, 185.0], [30.4, 186.0], [30.5, 187.0], [30.6, 187.0], [30.7, 188.0], [30.8, 188.0], [30.9, 188.0], [31.0, 188.0], [31.1, 189.0], [31.2, 191.0], [31.3, 191.0], [31.4, 192.0], [31.5, 192.0], [31.6, 192.0], [31.7, 193.0], [31.8, 193.0], [31.9, 195.0], [32.0, 195.0], [32.1, 198.0], [32.2, 198.0], [32.3, 199.0], [32.4, 199.0], [32.5, 201.0], [32.6, 201.0], [32.7, 201.0], [32.8, 202.0], [32.9, 202.0], [33.0, 203.0], [33.1, 203.0], [33.2, 203.0], [33.3, 204.0], [33.4, 204.0], [33.5, 204.0], [33.6, 204.0], [33.7, 205.0], [33.8, 205.0], [33.9, 205.0], [34.0, 206.0], [34.1, 206.0], [34.2, 207.0], [34.3, 207.0], [34.4, 209.0], [34.5, 209.0], [34.6, 209.0], [34.7, 210.0], [34.8, 210.0], [34.9, 210.0], [35.0, 211.0], [35.1, 211.0], [35.2, 212.0], [35.3, 212.0], [35.4, 214.0], [35.5, 214.0], [35.6, 215.0], [35.7, 216.0], [35.8, 216.0], [35.9, 217.0], [36.0, 218.0], [36.1, 218.0], [36.2, 219.0], [36.3, 219.0], [36.4, 219.0], [36.5, 220.0], [36.6, 221.0], [36.7, 221.0], [36.8, 222.0], [36.9, 222.0], [37.0, 224.0], [37.1, 224.0], [37.2, 224.0], [37.3, 226.0], [37.4, 226.0], [37.5, 226.0], [37.6, 226.0], [37.7, 229.0], [37.8, 229.0], [37.9, 229.0], [38.0, 230.0], [38.1, 230.0], [38.2, 231.0], [38.3, 231.0], [38.4, 232.0], [38.5, 232.0], [38.6, 232.0], [38.7, 232.0], [38.8, 233.0], [38.9, 233.0], [39.0, 234.0], [39.1, 235.0], [39.2, 236.0], [39.3, 237.0], [39.4, 237.0], [39.5, 238.0], [39.6, 238.0], [39.7, 238.0], [39.8, 239.0], [39.9, 239.0], [40.0, 240.0], [40.1, 240.0], [40.2, 241.0], [40.3, 242.0], [40.4, 242.0], [40.5, 243.0], [40.6, 244.0], [40.7, 245.0], [40.8, 245.0], [40.9, 245.0], [41.0, 246.0], [41.1, 246.0], [41.2, 247.0], [41.3, 247.0], [41.4, 248.0], [41.5, 249.0], [41.6, 250.0], [41.7, 250.0], [41.8, 250.0], [41.9, 251.0], [42.0, 252.0], [42.1, 252.0], [42.2, 253.0], [42.3, 253.0], [42.4, 253.0], [42.5, 253.0], [42.6, 254.0], [42.7, 254.0], [42.8, 255.0], [42.9, 256.0], [43.0, 257.0], [43.1, 257.0], [43.2, 257.0], [43.3, 259.0], [43.4, 261.0], [43.5, 262.0], [43.6, 263.0], [43.7, 264.0], [43.8, 265.0], [43.9, 265.0], [44.0, 267.0], [44.1, 267.0], [44.2, 269.0], [44.3, 269.0], [44.4, 270.0], [44.5, 270.0], [44.6, 270.0], [44.7, 271.0], [44.8, 272.0], [44.9, 273.0], [45.0, 274.0], [45.1, 275.0], [45.2, 275.0], [45.3, 276.0], [45.4, 277.0], [45.5, 277.0], [45.6, 278.0], [45.7, 279.0], [45.8, 281.0], [45.9, 281.0], [46.0, 282.0], [46.1, 284.0], [46.2, 285.0], [46.3, 286.0], [46.4, 287.0], [46.5, 290.0], [46.6, 291.0], [46.7, 291.0], [46.8, 293.0], [46.9, 293.0], [47.0, 296.0], [47.1, 299.0], [47.2, 300.0], [47.3, 301.0], [47.4, 301.0], [47.5, 301.0], [47.6, 301.0], [47.7, 303.0], [47.8, 305.0], [47.9, 308.0], [48.0, 311.0], [48.1, 312.0], [48.2, 315.0], [48.3, 316.0], [48.4, 318.0], [48.5, 318.0], [48.6, 320.0], [48.7, 321.0], [48.8, 322.0], [48.9, 323.0], [49.0, 325.0], [49.1, 325.0], [49.2, 326.0], [49.3, 327.0], [49.4, 330.0], [49.5, 330.0], [49.6, 332.0], [49.7, 333.0], [49.8, 334.0], [49.9, 334.0], [50.0, 337.0], [50.1, 344.0], [50.2, 344.0], [50.3, 345.0], [50.4, 346.0], [50.5, 347.0], [50.6, 352.0], [50.7, 352.0], [50.8, 353.0], [50.9, 353.0], [51.0, 356.0], [51.1, 358.0], [51.2, 361.0], [51.3, 363.0], [51.4, 363.0], [51.5, 373.0], [51.6, 374.0], [51.7, 375.0], [51.8, 375.0], [51.9, 378.0], [52.0, 378.0], [52.1, 382.0], [52.2, 384.0], [52.3, 384.0], [52.4, 386.0], [52.5, 388.0], [52.6, 389.0], [52.7, 390.0], [52.8, 391.0], [52.9, 391.0], [53.0, 394.0], [53.1, 394.0], [53.2, 396.0], [53.3, 399.0], [53.4, 404.0], [53.5, 404.0], [53.6, 408.0], [53.7, 409.0], [53.8, 411.0], [53.9, 411.0], [54.0, 417.0], [54.1, 421.0], [54.2, 422.0], [54.3, 424.0], [54.4, 429.0], [54.5, 432.0], [54.6, 432.0], [54.7, 434.0], [54.8, 438.0], [54.9, 438.0], [55.0, 447.0], [55.1, 450.0], [55.2, 456.0], [55.3, 457.0], [55.4, 475.0], [55.5, 476.0], [55.6, 478.0], [55.7, 483.0], [55.8, 486.0], [55.9, 492.0], [56.0, 499.0], [56.1, 504.0], [56.2, 509.0], [56.3, 512.0], [56.4, 527.0], [56.5, 529.0], [56.6, 532.0], [56.7, 533.0], [56.8, 544.0], [56.9, 545.0], [57.0, 547.0], [57.1, 557.0], [57.2, 565.0], [57.3, 570.0], [57.4, 575.0], [57.5, 591.0], [57.6, 600.0], [57.7, 600.0], [57.8, 612.0], [57.9, 616.0], [58.0, 620.0], [58.1, 626.0], [58.2, 630.0], [58.3, 630.0], [58.4, 635.0], [58.5, 636.0], [58.6, 643.0], [58.7, 648.0], [58.8, 649.0], [58.9, 651.0], [59.0, 656.0], [59.1, 661.0], [59.2, 662.0], [59.3, 666.0], [59.4, 671.0], [59.5, 672.0], [59.6, 679.0], [59.7, 683.0], [59.8, 684.0], [59.9, 693.0], [60.0, 696.0], [60.1, 699.0], [60.2, 699.0], [60.3, 699.0], [60.4, 703.0], [60.5, 708.0], [60.6, 716.0], [60.7, 718.0], [60.8, 731.0], [60.9, 738.0], [61.0, 755.0], [61.1, 756.0], [61.2, 760.0], [61.3, 798.0], [61.4, 800.0], [61.5, 816.0], [61.6, 825.0], [61.7, 840.0], [61.8, 840.0], [61.9, 841.0], [62.0, 845.0], [62.1, 848.0], [62.2, 863.0], [62.3, 867.0], [62.4, 885.0], [62.5, 890.0], [62.6, 894.0], [62.7, 907.0], [62.8, 909.0], [62.9, 911.0], [63.0, 915.0], [63.1, 925.0], [63.2, 931.0], [63.3, 949.0], [63.4, 951.0], [63.5, 954.0], [63.6, 966.0], [63.7, 973.0], [63.8, 976.0], [63.9, 998.0], [64.0, 1005.0], [64.1, 1022.0], [64.2, 1031.0], [64.3, 1041.0], [64.4, 1042.0], [64.5, 1044.0], [64.6, 1049.0], [64.7, 1061.0], [64.8, 1068.0], [64.9, 1071.0], [65.0, 1085.0], [65.1, 1087.0], [65.2, 1105.0], [65.3, 1106.0], [65.4, 1112.0], [65.5, 1125.0], [65.6, 1130.0], [65.7, 1131.0], [65.8, 1136.0], [65.9, 1144.0], [66.0, 1164.0], [66.1, 1165.0], [66.2, 1169.0], [66.3, 1175.0], [66.4, 1181.0], [66.5, 1181.0], [66.6, 1197.0], [66.7, 1199.0], [66.8, 1215.0], [66.9, 1221.0], [67.0, 1225.0], [67.1, 1232.0], [67.2, 1234.0], [67.3, 1236.0], [67.4, 1242.0], [67.5, 1243.0], [67.6, 1246.0], [67.7, 1247.0], [67.8, 1260.0], [67.9, 1265.0], [68.0, 1290.0], [68.1, 1303.0], [68.2, 1312.0], [68.3, 1324.0], [68.4, 1325.0], [68.5, 1346.0], [68.6, 1358.0], [68.7, 1384.0], [68.8, 1387.0], [68.9, 1405.0], [69.0, 1454.0], [69.1, 1459.0], [69.2, 1466.0], [69.3, 1481.0], [69.4, 1486.0], [69.5, 1487.0], [69.6, 1487.0], [69.7, 1497.0], [69.8, 1497.0], [69.9, 1506.0], [70.0, 1514.0], [70.1, 1528.0], [70.2, 1528.0], [70.3, 1530.0], [70.4, 1551.0], [70.5, 1553.0], [70.6, 1565.0], [70.7, 1569.0], [70.8, 1582.0], [70.9, 1594.0], [71.0, 1606.0], [71.1, 1612.0], [71.2, 1612.0], [71.3, 1620.0], [71.4, 1629.0], [71.5, 1637.0], [71.6, 1637.0], [71.7, 1639.0], [71.8, 1659.0], [71.9, 1661.0], [72.0, 1673.0], [72.1, 1681.0], [72.2, 1689.0], [72.3, 1692.0], [72.4, 1697.0], [72.5, 1703.0], [72.6, 1704.0], [72.7, 1706.0], [72.8, 1710.0], [72.9, 1712.0], [73.0, 1724.0], [73.1, 1725.0], [73.2, 1729.0], [73.3, 1739.0], [73.4, 1758.0], [73.5, 1762.0], [73.6, 1771.0], [73.7, 1773.0], [73.8, 1773.0], [73.9, 1787.0], [74.0, 1792.0], [74.1, 1808.0], [74.2, 1809.0], [74.3, 1836.0], [74.4, 1844.0], [74.5, 1845.0], [74.6, 1848.0], [74.7, 1850.0], [74.8, 1859.0], [74.9, 1873.0], [75.0, 1874.0], [75.1, 1881.0], [75.2, 1889.0], [75.3, 1898.0], [75.4, 1902.0], [75.5, 1915.0], [75.6, 1925.0], [75.7, 1926.0], [75.8, 1939.0], [75.9, 1942.0], [76.0, 1961.0], [76.1, 1966.0], [76.2, 1997.0], [76.3, 2004.0], [76.4, 2015.0], [76.5, 2044.0], [76.6, 2046.0], [76.7, 2072.0], [76.8, 2074.0], [76.9, 2079.0], [77.0, 2095.0], [77.1, 2099.0], [77.2, 2137.0], [77.3, 2146.0], [77.4, 2153.0], [77.5, 2162.0], [77.6, 2192.0], [77.7, 2202.0], [77.8, 2205.0], [77.9, 2215.0], [78.0, 2227.0], [78.1, 2278.0], [78.2, 2286.0], [78.3, 2369.0], [78.4, 2374.0], [78.5, 2420.0], [78.6, 2446.0], [78.7, 2465.0], [78.8, 2540.0], [78.9, 2541.0], [79.0, 2556.0], [79.1, 2557.0], [79.2, 2566.0], [79.3, 2605.0], [79.4, 2608.0], [79.5, 2614.0], [79.6, 2615.0], [79.7, 2647.0], [79.8, 2657.0], [79.9, 2662.0], [80.0, 2706.0], [80.1, 2708.0], [80.2, 2722.0], [80.3, 2731.0], [80.4, 2749.0], [80.5, 2766.0], [80.6, 2774.0], [80.7, 2781.0], [80.8, 2785.0], [80.9, 2788.0], [81.0, 2792.0], [81.1, 2799.0], [81.2, 2817.0], [81.3, 2825.0], [81.4, 2835.0], [81.5, 2848.0], [81.6, 2872.0], [81.7, 2873.0], [81.8, 2949.0], [81.9, 2955.0], [82.0, 2967.0], [82.1, 3046.0], [82.2, 3047.0], [82.3, 3073.0], [82.4, 3076.0], [82.5, 3082.0], [82.6, 3090.0], [82.7, 3099.0], [82.8, 3105.0], [82.9, 3109.0], [83.0, 3122.0], [83.1, 3127.0], [83.2, 3137.0], [83.3, 3160.0], [83.4, 3170.0], [83.5, 3190.0], [83.6, 3199.0], [83.7, 3289.0], [83.8, 3289.0], [83.9, 3301.0], [84.0, 3301.0], [84.1, 3320.0], [84.2, 3345.0], [84.3, 3361.0], [84.4, 3373.0], [84.5, 3379.0], [84.6, 3411.0], [84.7, 3414.0], [84.8, 3424.0], [84.9, 3438.0], [85.0, 3446.0], [85.1, 3477.0], [85.2, 3517.0], [85.3, 3524.0], [85.4, 3524.0], [85.5, 3548.0], [85.6, 3584.0], [85.7, 3605.0], [85.8, 3664.0], [85.9, 3674.0], [86.0, 3704.0], [86.1, 3720.0], [86.2, 3723.0], [86.3, 3763.0], [86.4, 3780.0], [86.5, 3828.0], [86.6, 3832.0], [86.7, 3843.0], [86.8, 3845.0], [86.9, 3859.0], [87.0, 3882.0], [87.1, 3888.0], [87.2, 3898.0], [87.3, 3906.0], [87.4, 3939.0], [87.5, 3950.0], [87.6, 3955.0], [87.7, 4001.0], [87.8, 4133.0], [87.9, 4181.0], [88.0, 4182.0], [88.1, 4205.0], [88.2, 4241.0], [88.3, 4285.0], [88.4, 4351.0], [88.5, 4355.0], [88.6, 4373.0], [88.7, 4426.0], [88.8, 4509.0], [88.9, 4581.0], [89.0, 4604.0], [89.1, 4833.0], [89.2, 4846.0], [89.3, 4886.0], [89.4, 4900.0], [89.5, 5030.0], [89.6, 5052.0], [89.7, 5066.0], [89.8, 5086.0], [89.9, 5128.0], [90.0, 5166.0], [90.1, 5189.0], [90.2, 5279.0], [90.3, 5292.0], [90.4, 5323.0], [90.5, 5379.0], [90.6, 5416.0], [90.7, 5522.0], [90.8, 5527.0], [90.9, 5601.0], [91.0, 5608.0], [91.1, 5649.0], [91.2, 5718.0], [91.3, 5722.0], [91.4, 5782.0], [91.5, 5822.0], [91.6, 5895.0], [91.7, 5910.0], [91.8, 5920.0], [91.9, 5963.0], [92.0, 5977.0], [92.1, 6011.0], [92.2, 6100.0], [92.3, 6162.0], [92.4, 6168.0], [92.5, 6176.0], [92.6, 6265.0], [92.7, 6275.0], [92.8, 6278.0], [92.9, 6289.0], [93.0, 6332.0], [93.1, 6364.0], [93.2, 6378.0], [93.3, 6409.0], [93.4, 6417.0], [93.5, 6527.0], [93.6, 6542.0], [93.7, 6564.0], [93.8, 6573.0], [93.9, 6619.0], [94.0, 6732.0], [94.1, 6735.0], [94.2, 6745.0], [94.3, 6792.0], [94.4, 6807.0], [94.5, 6828.0], [94.6, 6834.0], [94.7, 6946.0], [94.8, 6952.0], [94.9, 7001.0], [95.0, 7023.0], [95.1, 7112.0], [95.2, 7132.0], [95.3, 7196.0], [95.4, 7247.0], [95.5, 7270.0], [95.6, 7435.0], [95.7, 7442.0], [95.8, 7663.0], [95.9, 7819.0], [96.0, 7842.0], [96.1, 8009.0], [96.2, 8167.0], [96.3, 8235.0], [96.4, 8252.0], [96.5, 8274.0], [96.6, 8319.0], [96.7, 8522.0], [96.8, 8838.0], [96.9, 8904.0], [97.0, 8915.0], [97.1, 8946.0], [97.2, 9133.0], [97.3, 9447.0], [97.4, 9505.0], [97.5, 9600.0], [97.6, 9859.0], [97.7, 11013.0], [97.8, 11333.0], [97.9, 11916.0], [98.0, 12111.0], [98.1, 12162.0], [98.2, 12253.0], [98.3, 12352.0], [98.4, 12431.0], [98.5, 12432.0], [98.6, 12453.0], [98.7, 12477.0], [98.8, 12480.0], [98.9, 12600.0], [99.0, 12806.0], [99.1, 12897.0], [99.2, 12900.0], [99.3, 13204.0], [99.4, 13483.0], [99.5, 13682.0], [99.6, 13830.0], [99.7, 14048.0], [99.8, 16203.0], [99.9, 20286.0], [100.0, 25043.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 318.0, "series": [{"data": [[0.0, 145.0], [100.0, 318.0], [200.0, 210.0], [300.0, 89.0], [400.0, 38.0], [500.0, 22.0], [600.0, 40.0], [700.0, 14.0], [800.0, 19.0], [900.0, 18.0], [1000.0, 17.0], [1100.0, 23.0], [1200.0, 19.0], [1300.0, 11.0], [1400.0, 15.0], [1500.0, 15.0], [1600.0, 22.0], [1700.0, 22.0], [1800.0, 19.0], [1900.0, 13.0], [2000.0, 12.0], [2100.0, 8.0], [2300.0, 3.0], [2200.0, 8.0], [2400.0, 5.0], [2500.0, 6.0], [2600.0, 10.0], [2700.0, 18.0], [2800.0, 8.0], [2900.0, 4.0], [3000.0, 10.0], [3100.0, 13.0], [3300.0, 9.0], [3200.0, 4.0], [3400.0, 9.0], [3500.0, 7.0], [3700.0, 6.0], [3600.0, 5.0], [3800.0, 12.0], [3900.0, 6.0], [4000.0, 1.0], [4200.0, 4.0], [4100.0, 5.0], [4300.0, 4.0], [4500.0, 2.0], [4600.0, 1.0], [4400.0, 2.0], [4800.0, 4.0], [4700.0, 1.0], [5000.0, 5.0], [5100.0, 4.0], [4900.0, 2.0], [5300.0, 3.0], [5200.0, 3.0], [5500.0, 3.0], [5400.0, 2.0], [5600.0, 4.0], [5800.0, 3.0], [5700.0, 4.0], [6100.0, 6.0], [5900.0, 6.0], [6000.0, 1.0], [6200.0, 5.0], [6300.0, 5.0], [6400.0, 3.0], [6500.0, 5.0], [6600.0, 2.0], [6800.0, 4.0], [6900.0, 4.0], [6700.0, 5.0], [7100.0, 3.0], [7000.0, 3.0], [7400.0, 3.0], [7200.0, 4.0], [7600.0, 1.0], [7900.0, 1.0], [7800.0, 2.0], [8000.0, 1.0], [8100.0, 1.0], [8500.0, 1.0], [8600.0, 1.0], [8200.0, 5.0], [8300.0, 1.0], [8900.0, 4.0], [8800.0, 1.0], [9100.0, 1.0], [9000.0, 1.0], [9500.0, 2.0], [9400.0, 1.0], [9600.0, 1.0], [9800.0, 1.0], [10300.0, 1.0], [11000.0, 1.0], [11300.0, 1.0], [11900.0, 1.0], [11800.0, 1.0], [12100.0, 2.0], [12200.0, 2.0], [12600.0, 1.0], [12400.0, 6.0], [12300.0, 2.0], [12500.0, 1.0], [12800.0, 3.0], [13200.0, 1.0], [12900.0, 2.0], [13400.0, 1.0], [13600.0, 1.0], [13800.0, 2.0], [14000.0, 1.0], [14300.0, 1.0], [16200.0, 1.0], [20200.0, 1.0], [25000.0, 1.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 25000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 29.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 800.0, "series": [{"data": [[0.0, 800.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 198.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 401.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 29.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 25.83168316831683, "minX": 1.79838174E12, "maxY": 30.0, "series": [{"data": [[1.7983818E12, 30.0], [1.79838174E12, 26.92625368731563], [1.79838186E12, 25.83168316831683]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838186E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 96.0, "minX": 1.0, "maxY": 25043.0, "series": [{"data": [[2.0, 5166.0], [3.0, 2404.333333333333], [4.0, 5069.0], [5.0, 460.5], [6.0, 515.0], [7.0, 571.5], [8.0, 467.0], [9.0, 1710.5], [10.0, 290.0], [11.0, 501.875], [12.0, 360.0], [13.0, 261.8461538461538], [14.0, 586.0], [15.0, 107.30769230769232], [16.0, 621.5], [1.0, 25043.0], [17.0, 257.1666666666667], [18.0, 244.8], [19.0, 362.2631578947369], [20.0, 5634.0], [21.0, 387.63157894736844], [22.0, 96.0], [23.0, 260.04545454545456], [24.0, 1289.75], [25.0, 404.5833333333333], [26.0, 122.5], [27.0, 476.38095238095235], [28.0, 122.57142857142857], [29.0, 616.8125], [30.0, 1837.304274937134]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[28.245798319327747, 1636.8844537815125]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 30.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 160.8, "minX": 1.79838174E12, "maxY": 311056.0333333333, "series": [{"data": [[1.7983818E12, 297744.85], [1.79838174E12, 311056.0333333333], [1.79838186E12, 34504.36666666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7983818E12, 1449.4333333333334], [1.79838174E12, 1514.2], [1.79838186E12, 160.8]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838186E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 495.5383480825958, "minX": 1.79838174E12, "maxY": 7036.999999999999, "series": [{"data": [[1.7983818E12, 1988.8428351309715], [1.79838174E12, 495.5383480825958], [1.79838186E12, 7036.999999999999]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838186E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 391.6946902654866, "minX": 1.79838174E12, "maxY": 3001.326732673266, "series": [{"data": [[1.7983818E12, 1681.2480739599382], [1.79838174E12, 391.6946902654866], [1.79838186E12, 3001.326732673266]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838186E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 8.396755162241883, "minX": 1.79838174E12, "maxY": 864.8613861386136, "series": [{"data": [[1.7983818E12, 110.87981510015395], [1.79838174E12, 8.396755162241883], [1.79838186E12, 864.8613861386136]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838186E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 38.0, "minX": 1.79838174E12, "maxY": 16203.0, "series": [{"data": [[1.7983818E12, 12600.0], [1.79838174E12, 7968.0], [1.79838186E12, 16203.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7983818E12, 38.0], [1.79838174E12, 46.0], [1.79838186E12, 683.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7983818E12, 5128.0], [1.79838174E12, 662.4000000000001], [1.79838186E12, 8813.400000000001]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7983818E12, 8930.5], [1.79838174E12, 6829.26], [1.79838186E12, 16203.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7983818E12, 1319.0], [1.79838174E12, 193.0], [1.79838186E12, 3419.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.7983818E12, 6677.0], [1.79838174E12, 2790.349999999986], [1.79838186E12, 10094.549999999992]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838186E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 130.0, "minX": 1.0, "maxY": 14394.0, "series": [{"data": [[2.0, 2725.0], [32.0, 1846.5], [35.0, 202.5], [37.0, 157.0], [38.0, 151.5], [3.0, 1650.5], [4.0, 2779.0], [5.0, 3166.5], [6.0, 1731.0], [7.0, 1144.0], [8.0, 2361.0], [9.0, 5932.5], [10.0, 1844.0], [11.0, 5379.0], [13.0, 1504.5], [14.0, 130.0], [15.0, 239.0], [16.0, 240.5], [1.0, 3438.0], [17.0, 910.0], [18.0, 3180.0], [21.0, 940.0], [22.0, 265.5], [23.0, 276.0], [24.0, 1827.0], [25.0, 275.0], [26.0, 187.0], [27.0, 195.0], [28.0, 228.0], [29.0, 1565.0], [30.0, 221.5], [31.0, 224.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[1.0, 14394.0], [2.0, 11601.0], [10.0, 12453.0], [14.0, 12833.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 38.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 0.0, "minX": 1.0, "maxY": 5858.0, "series": [{"data": [[2.0, 896.5], [32.0, 1590.5], [35.0, 180.0], [37.0, 150.0], [38.0, 113.0], [3.0, 1429.5], [4.0, 2198.5], [5.0, 2930.5], [6.0, 1433.0], [7.0, 1033.0], [8.0, 1480.0], [9.0, 5858.0], [10.0, 1683.0], [11.0, 2917.0], [13.0, 1165.0], [14.0, 123.0], [15.0, 232.0], [16.0, 231.0], [1.0, 1915.0], [17.0, 910.0], [18.0, 2720.0], [21.0, 932.5], [22.0, 237.0], [23.0, 271.0], [24.0, 1588.0], [25.0, 253.0], [26.0, 170.5], [27.0, 174.5], [28.0, 227.5], [29.0, 1470.0], [30.0, 210.5], [31.0, 208.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[1.0, 0.0], [2.0, 119.5], [10.0, 0.0], [14.0, 0.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 38.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 1.1833333333333333, "minX": 1.79838174E12, "maxY": 11.433333333333334, "series": [{"data": [[1.7983818E12, 11.183333333333334], [1.79838174E12, 11.433333333333334], [1.79838186E12, 1.1833333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838186E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.48333333333333334, "minX": 1.79838174E12, "maxY": 11.3, "series": [{"data": [[1.7983818E12, 10.816666666666666], [1.79838174E12, 11.3], [1.79838186E12, 1.2]], "isOverall": false, "label": "200", "isController": false}, {"data": [[1.79838186E12, 0.48333333333333334]], "isOverall": false, "label": "Non HTTP response code: java.net.SocketTimeoutException", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838186E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.48333333333333334, "minX": 1.79838174E12, "maxY": 11.3, "series": [{"data": [[1.7983818E12, 10.816666666666666], [1.79838174E12, 11.3], [1.79838186E12, 1.2]], "isOverall": false, "label": "GET Login Page-success", "isController": false}, {"data": [[1.79838186E12, 0.48333333333333334]], "isOverall": false, "label": "GET Login Page-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838186E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.48333333333333334, "minX": 1.79838174E12, "maxY": 11.3, "series": [{"data": [[1.7983818E12, 10.816666666666666], [1.79838174E12, 11.3], [1.79838186E12, 1.2]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.79838186E12, 0.48333333333333334]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838186E12, "title": "Total Transactions Per Second"}},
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

