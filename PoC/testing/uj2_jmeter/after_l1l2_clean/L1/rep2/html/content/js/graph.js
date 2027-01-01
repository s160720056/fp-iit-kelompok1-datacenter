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
        data: {"result": {"minY": 41.0, "minX": 0.0, "maxY": 2151.0, "series": [{"data": [[0.0, 41.0], [0.1, 46.0], [0.2, 49.0], [0.3, 53.0], [0.4, 59.0], [0.5, 61.0], [0.6, 62.0], [0.7, 64.0], [0.8, 64.0], [0.9, 64.0], [1.0, 65.0], [1.1, 66.0], [1.2, 67.0], [1.3, 68.0], [1.4, 70.0], [1.5, 70.0], [1.6, 71.0], [1.7, 73.0], [1.8, 74.0], [1.9, 75.0], [2.0, 75.0], [2.1, 76.0], [2.2, 76.0], [2.3, 77.0], [2.4, 77.0], [2.5, 78.0], [2.6, 78.0], [2.7, 78.0], [2.8, 79.0], [2.9, 80.0], [3.0, 80.0], [3.1, 81.0], [3.2, 81.0], [3.3, 82.0], [3.4, 82.0], [3.5, 83.0], [3.6, 83.0], [3.7, 84.0], [3.8, 85.0], [3.9, 86.0], [4.0, 87.0], [4.1, 87.0], [4.2, 88.0], [4.3, 88.0], [4.4, 89.0], [4.5, 89.0], [4.6, 90.0], [4.7, 90.0], [4.8, 90.0], [4.9, 91.0], [5.0, 91.0], [5.1, 92.0], [5.2, 92.0], [5.3, 93.0], [5.4, 94.0], [5.5, 94.0], [5.6, 95.0], [5.7, 95.0], [5.8, 96.0], [5.9, 97.0], [6.0, 97.0], [6.1, 97.0], [6.2, 98.0], [6.3, 98.0], [6.4, 99.0], [6.5, 99.0], [6.6, 100.0], [6.7, 101.0], [6.8, 101.0], [6.9, 102.0], [7.0, 102.0], [7.1, 103.0], [7.2, 103.0], [7.3, 104.0], [7.4, 104.0], [7.5, 105.0], [7.6, 106.0], [7.7, 106.0], [7.8, 106.0], [7.9, 106.0], [8.0, 107.0], [8.1, 108.0], [8.2, 108.0], [8.3, 108.0], [8.4, 108.0], [8.5, 108.0], [8.6, 108.0], [8.7, 109.0], [8.8, 109.0], [8.9, 109.0], [9.0, 110.0], [9.1, 110.0], [9.2, 111.0], [9.3, 111.0], [9.4, 111.0], [9.5, 111.0], [9.6, 111.0], [9.7, 111.0], [9.8, 112.0], [9.9, 112.0], [10.0, 112.0], [10.1, 113.0], [10.2, 113.0], [10.3, 113.0], [10.4, 114.0], [10.5, 115.0], [10.6, 115.0], [10.7, 116.0], [10.8, 116.0], [10.9, 117.0], [11.0, 117.0], [11.1, 117.0], [11.2, 117.0], [11.3, 117.0], [11.4, 117.0], [11.5, 118.0], [11.6, 118.0], [11.7, 119.0], [11.8, 119.0], [11.9, 119.0], [12.0, 120.0], [12.1, 120.0], [12.2, 121.0], [12.3, 121.0], [12.4, 122.0], [12.5, 122.0], [12.6, 122.0], [12.7, 123.0], [12.8, 124.0], [12.9, 124.0], [13.0, 125.0], [13.1, 125.0], [13.2, 125.0], [13.3, 126.0], [13.4, 126.0], [13.5, 126.0], [13.6, 127.0], [13.7, 127.0], [13.8, 127.0], [13.9, 128.0], [14.0, 128.0], [14.1, 128.0], [14.2, 128.0], [14.3, 129.0], [14.4, 129.0], [14.5, 129.0], [14.6, 130.0], [14.7, 131.0], [14.8, 131.0], [14.9, 131.0], [15.0, 132.0], [15.1, 132.0], [15.2, 133.0], [15.3, 133.0], [15.4, 133.0], [15.5, 133.0], [15.6, 134.0], [15.7, 134.0], [15.8, 134.0], [15.9, 135.0], [16.0, 135.0], [16.1, 136.0], [16.2, 136.0], [16.3, 137.0], [16.4, 137.0], [16.5, 137.0], [16.6, 137.0], [16.7, 137.0], [16.8, 138.0], [16.9, 138.0], [17.0, 138.0], [17.1, 138.0], [17.2, 139.0], [17.3, 139.0], [17.4, 139.0], [17.5, 139.0], [17.6, 139.0], [17.7, 140.0], [17.8, 140.0], [17.9, 140.0], [18.0, 141.0], [18.1, 141.0], [18.2, 141.0], [18.3, 141.0], [18.4, 142.0], [18.5, 142.0], [18.6, 143.0], [18.7, 143.0], [18.8, 143.0], [18.9, 143.0], [19.0, 144.0], [19.1, 144.0], [19.2, 144.0], [19.3, 145.0], [19.4, 145.0], [19.5, 146.0], [19.6, 146.0], [19.7, 146.0], [19.8, 147.0], [19.9, 147.0], [20.0, 148.0], [20.1, 148.0], [20.2, 149.0], [20.3, 149.0], [20.4, 149.0], [20.5, 149.0], [20.6, 149.0], [20.7, 150.0], [20.8, 150.0], [20.9, 150.0], [21.0, 150.0], [21.1, 151.0], [21.2, 151.0], [21.3, 151.0], [21.4, 152.0], [21.5, 152.0], [21.6, 152.0], [21.7, 153.0], [21.8, 153.0], [21.9, 154.0], [22.0, 154.0], [22.1, 154.0], [22.2, 155.0], [22.3, 155.0], [22.4, 155.0], [22.5, 155.0], [22.6, 156.0], [22.7, 156.0], [22.8, 156.0], [22.9, 156.0], [23.0, 156.0], [23.1, 157.0], [23.2, 157.0], [23.3, 157.0], [23.4, 158.0], [23.5, 158.0], [23.6, 159.0], [23.7, 159.0], [23.8, 159.0], [23.9, 159.0], [24.0, 159.0], [24.1, 160.0], [24.2, 161.0], [24.3, 161.0], [24.4, 161.0], [24.5, 161.0], [24.6, 161.0], [24.7, 162.0], [24.8, 162.0], [24.9, 162.0], [25.0, 163.0], [25.1, 163.0], [25.2, 163.0], [25.3, 163.0], [25.4, 163.0], [25.5, 163.0], [25.6, 164.0], [25.7, 164.0], [25.8, 164.0], [25.9, 164.0], [26.0, 165.0], [26.1, 165.0], [26.2, 165.0], [26.3, 165.0], [26.4, 165.0], [26.5, 166.0], [26.6, 166.0], [26.7, 167.0], [26.8, 167.0], [26.9, 167.0], [27.0, 168.0], [27.1, 168.0], [27.2, 168.0], [27.3, 169.0], [27.4, 169.0], [27.5, 169.0], [27.6, 170.0], [27.7, 170.0], [27.8, 170.0], [27.9, 171.0], [28.0, 171.0], [28.1, 171.0], [28.2, 171.0], [28.3, 172.0], [28.4, 172.0], [28.5, 172.0], [28.6, 173.0], [28.7, 173.0], [28.8, 173.0], [28.9, 173.0], [29.0, 173.0], [29.1, 174.0], [29.2, 174.0], [29.3, 174.0], [29.4, 175.0], [29.5, 175.0], [29.6, 176.0], [29.7, 176.0], [29.8, 176.0], [29.9, 176.0], [30.0, 176.0], [30.1, 176.0], [30.2, 177.0], [30.3, 177.0], [30.4, 177.0], [30.5, 178.0], [30.6, 178.0], [30.7, 178.0], [30.8, 179.0], [30.9, 179.0], [31.0, 179.0], [31.1, 179.0], [31.2, 180.0], [31.3, 180.0], [31.4, 180.0], [31.5, 181.0], [31.6, 181.0], [31.7, 182.0], [31.8, 182.0], [31.9, 183.0], [32.0, 183.0], [32.1, 184.0], [32.2, 184.0], [32.3, 184.0], [32.4, 185.0], [32.5, 185.0], [32.6, 186.0], [32.7, 186.0], [32.8, 186.0], [32.9, 187.0], [33.0, 187.0], [33.1, 187.0], [33.2, 188.0], [33.3, 188.0], [33.4, 188.0], [33.5, 188.0], [33.6, 188.0], [33.7, 189.0], [33.8, 189.0], [33.9, 189.0], [34.0, 189.0], [34.1, 190.0], [34.2, 190.0], [34.3, 190.0], [34.4, 190.0], [34.5, 191.0], [34.6, 191.0], [34.7, 192.0], [34.8, 192.0], [34.9, 192.0], [35.0, 192.0], [35.1, 193.0], [35.2, 193.0], [35.3, 193.0], [35.4, 193.0], [35.5, 193.0], [35.6, 194.0], [35.7, 194.0], [35.8, 194.0], [35.9, 195.0], [36.0, 195.0], [36.1, 195.0], [36.2, 195.0], [36.3, 195.0], [36.4, 195.0], [36.5, 195.0], [36.6, 196.0], [36.7, 196.0], [36.8, 196.0], [36.9, 197.0], [37.0, 197.0], [37.1, 197.0], [37.2, 197.0], [37.3, 198.0], [37.4, 198.0], [37.5, 198.0], [37.6, 199.0], [37.7, 199.0], [37.8, 199.0], [37.9, 200.0], [38.0, 200.0], [38.1, 200.0], [38.2, 200.0], [38.3, 200.0], [38.4, 201.0], [38.5, 202.0], [38.6, 202.0], [38.7, 202.0], [38.8, 203.0], [38.9, 203.0], [39.0, 203.0], [39.1, 203.0], [39.2, 203.0], [39.3, 204.0], [39.4, 204.0], [39.5, 204.0], [39.6, 204.0], [39.7, 204.0], [39.8, 205.0], [39.9, 205.0], [40.0, 205.0], [40.1, 205.0], [40.2, 206.0], [40.3, 206.0], [40.4, 206.0], [40.5, 206.0], [40.6, 206.0], [40.7, 207.0], [40.8, 207.0], [40.9, 207.0], [41.0, 208.0], [41.1, 208.0], [41.2, 208.0], [41.3, 209.0], [41.4, 209.0], [41.5, 209.0], [41.6, 209.0], [41.7, 209.0], [41.8, 210.0], [41.9, 210.0], [42.0, 210.0], [42.1, 211.0], [42.2, 211.0], [42.3, 211.0], [42.4, 212.0], [42.5, 212.0], [42.6, 212.0], [42.7, 213.0], [42.8, 213.0], [42.9, 214.0], [43.0, 214.0], [43.1, 214.0], [43.2, 214.0], [43.3, 215.0], [43.4, 215.0], [43.5, 215.0], [43.6, 216.0], [43.7, 217.0], [43.8, 217.0], [43.9, 217.0], [44.0, 217.0], [44.1, 218.0], [44.2, 218.0], [44.3, 218.0], [44.4, 219.0], [44.5, 219.0], [44.6, 220.0], [44.7, 220.0], [44.8, 221.0], [44.9, 221.0], [45.0, 221.0], [45.1, 221.0], [45.2, 222.0], [45.3, 222.0], [45.4, 222.0], [45.5, 222.0], [45.6, 223.0], [45.7, 223.0], [45.8, 223.0], [45.9, 224.0], [46.0, 224.0], [46.1, 224.0], [46.2, 225.0], [46.3, 226.0], [46.4, 226.0], [46.5, 226.0], [46.6, 226.0], [46.7, 227.0], [46.8, 227.0], [46.9, 228.0], [47.0, 228.0], [47.1, 228.0], [47.2, 228.0], [47.3, 229.0], [47.4, 230.0], [47.5, 230.0], [47.6, 230.0], [47.7, 231.0], [47.8, 231.0], [47.9, 231.0], [48.0, 231.0], [48.1, 232.0], [48.2, 232.0], [48.3, 232.0], [48.4, 233.0], [48.5, 233.0], [48.6, 233.0], [48.7, 234.0], [48.8, 234.0], [48.9, 234.0], [49.0, 234.0], [49.1, 235.0], [49.2, 235.0], [49.3, 236.0], [49.4, 236.0], [49.5, 236.0], [49.6, 237.0], [49.7, 237.0], [49.8, 237.0], [49.9, 238.0], [50.0, 238.0], [50.1, 239.0], [50.2, 239.0], [50.3, 239.0], [50.4, 239.0], [50.5, 240.0], [50.6, 240.0], [50.7, 240.0], [50.8, 241.0], [50.9, 241.0], [51.0, 242.0], [51.1, 242.0], [51.2, 242.0], [51.3, 242.0], [51.4, 243.0], [51.5, 243.0], [51.6, 243.0], [51.7, 243.0], [51.8, 244.0], [51.9, 244.0], [52.0, 245.0], [52.1, 245.0], [52.2, 245.0], [52.3, 245.0], [52.4, 246.0], [52.5, 247.0], [52.6, 247.0], [52.7, 247.0], [52.8, 248.0], [52.9, 248.0], [53.0, 248.0], [53.1, 248.0], [53.2, 248.0], [53.3, 249.0], [53.4, 249.0], [53.5, 250.0], [53.6, 250.0], [53.7, 251.0], [53.8, 251.0], [53.9, 251.0], [54.0, 252.0], [54.1, 252.0], [54.2, 253.0], [54.3, 253.0], [54.4, 254.0], [54.5, 254.0], [54.6, 255.0], [54.7, 255.0], [54.8, 255.0], [54.9, 256.0], [55.0, 257.0], [55.1, 257.0], [55.2, 258.0], [55.3, 258.0], [55.4, 258.0], [55.5, 259.0], [55.6, 259.0], [55.7, 260.0], [55.8, 260.0], [55.9, 260.0], [56.0, 260.0], [56.1, 261.0], [56.2, 261.0], [56.3, 261.0], [56.4, 262.0], [56.5, 262.0], [56.6, 262.0], [56.7, 263.0], [56.8, 263.0], [56.9, 264.0], [57.0, 264.0], [57.1, 265.0], [57.2, 265.0], [57.3, 265.0], [57.4, 266.0], [57.5, 266.0], [57.6, 267.0], [57.7, 267.0], [57.8, 268.0], [57.9, 268.0], [58.0, 269.0], [58.1, 269.0], [58.2, 269.0], [58.3, 269.0], [58.4, 270.0], [58.5, 270.0], [58.6, 270.0], [58.7, 271.0], [58.8, 271.0], [58.9, 272.0], [59.0, 272.0], [59.1, 272.0], [59.2, 273.0], [59.3, 273.0], [59.4, 273.0], [59.5, 274.0], [59.6, 274.0], [59.7, 275.0], [59.8, 275.0], [59.9, 276.0], [60.0, 277.0], [60.1, 277.0], [60.2, 277.0], [60.3, 278.0], [60.4, 278.0], [60.5, 279.0], [60.6, 279.0], [60.7, 279.0], [60.8, 280.0], [60.9, 280.0], [61.0, 281.0], [61.1, 281.0], [61.2, 282.0], [61.3, 282.0], [61.4, 282.0], [61.5, 282.0], [61.6, 283.0], [61.7, 284.0], [61.8, 284.0], [61.9, 284.0], [62.0, 285.0], [62.1, 285.0], [62.2, 286.0], [62.3, 286.0], [62.4, 287.0], [62.5, 288.0], [62.6, 289.0], [62.7, 290.0], [62.8, 290.0], [62.9, 291.0], [63.0, 292.0], [63.1, 292.0], [63.2, 293.0], [63.3, 293.0], [63.4, 294.0], [63.5, 295.0], [63.6, 295.0], [63.7, 296.0], [63.8, 296.0], [63.9, 296.0], [64.0, 297.0], [64.1, 297.0], [64.2, 298.0], [64.3, 298.0], [64.4, 298.0], [64.5, 299.0], [64.6, 299.0], [64.7, 299.0], [64.8, 300.0], [64.9, 300.0], [65.0, 301.0], [65.1, 301.0], [65.2, 302.0], [65.3, 302.0], [65.4, 303.0], [65.5, 304.0], [65.6, 304.0], [65.7, 305.0], [65.8, 305.0], [65.9, 305.0], [66.0, 306.0], [66.1, 306.0], [66.2, 307.0], [66.3, 307.0], [66.4, 308.0], [66.5, 308.0], [66.6, 309.0], [66.7, 310.0], [66.8, 310.0], [66.9, 311.0], [67.0, 311.0], [67.1, 312.0], [67.2, 313.0], [67.3, 313.0], [67.4, 314.0], [67.5, 315.0], [67.6, 315.0], [67.7, 315.0], [67.8, 317.0], [67.9, 317.0], [68.0, 319.0], [68.1, 320.0], [68.2, 320.0], [68.3, 322.0], [68.4, 322.0], [68.5, 323.0], [68.6, 324.0], [68.7, 325.0], [68.8, 326.0], [68.9, 326.0], [69.0, 327.0], [69.1, 328.0], [69.2, 329.0], [69.3, 329.0], [69.4, 330.0], [69.5, 331.0], [69.6, 333.0], [69.7, 334.0], [69.8, 336.0], [69.9, 337.0], [70.0, 337.0], [70.1, 338.0], [70.2, 338.0], [70.3, 340.0], [70.4, 340.0], [70.5, 341.0], [70.6, 342.0], [70.7, 343.0], [70.8, 344.0], [70.9, 345.0], [71.0, 345.0], [71.1, 346.0], [71.2, 346.0], [71.3, 347.0], [71.4, 349.0], [71.5, 349.0], [71.6, 349.0], [71.7, 351.0], [71.8, 351.0], [71.9, 353.0], [72.0, 353.0], [72.1, 353.0], [72.2, 354.0], [72.3, 355.0], [72.4, 356.0], [72.5, 358.0], [72.6, 359.0], [72.7, 361.0], [72.8, 363.0], [72.9, 364.0], [73.0, 365.0], [73.1, 366.0], [73.2, 367.0], [73.3, 368.0], [73.4, 369.0], [73.5, 370.0], [73.6, 372.0], [73.7, 373.0], [73.8, 373.0], [73.9, 374.0], [74.0, 375.0], [74.1, 377.0], [74.2, 378.0], [74.3, 378.0], [74.4, 379.0], [74.5, 380.0], [74.6, 382.0], [74.7, 383.0], [74.8, 384.0], [74.9, 384.0], [75.0, 385.0], [75.1, 386.0], [75.2, 386.0], [75.3, 387.0], [75.4, 388.0], [75.5, 390.0], [75.6, 390.0], [75.7, 392.0], [75.8, 393.0], [75.9, 394.0], [76.0, 395.0], [76.1, 397.0], [76.2, 397.0], [76.3, 399.0], [76.4, 400.0], [76.5, 401.0], [76.6, 402.0], [76.7, 403.0], [76.8, 404.0], [76.9, 404.0], [77.0, 405.0], [77.1, 405.0], [77.2, 406.0], [77.3, 407.0], [77.4, 408.0], [77.5, 410.0], [77.6, 411.0], [77.7, 411.0], [77.8, 412.0], [77.9, 413.0], [78.0, 415.0], [78.1, 416.0], [78.2, 416.0], [78.3, 418.0], [78.4, 421.0], [78.5, 425.0], [78.6, 426.0], [78.7, 427.0], [78.8, 429.0], [78.9, 430.0], [79.0, 432.0], [79.1, 433.0], [79.2, 434.0], [79.3, 436.0], [79.4, 436.0], [79.5, 437.0], [79.6, 438.0], [79.7, 439.0], [79.8, 441.0], [79.9, 442.0], [80.0, 443.0], [80.1, 444.0], [80.2, 448.0], [80.3, 450.0], [80.4, 453.0], [80.5, 454.0], [80.6, 456.0], [80.7, 457.0], [80.8, 458.0], [80.9, 459.0], [81.0, 460.0], [81.1, 463.0], [81.2, 464.0], [81.3, 467.0], [81.4, 468.0], [81.5, 470.0], [81.6, 471.0], [81.7, 473.0], [81.8, 475.0], [81.9, 476.0], [82.0, 477.0], [82.1, 478.0], [82.2, 479.0], [82.3, 481.0], [82.4, 483.0], [82.5, 484.0], [82.6, 486.0], [82.7, 486.0], [82.8, 488.0], [82.9, 490.0], [83.0, 493.0], [83.1, 495.0], [83.2, 498.0], [83.3, 499.0], [83.4, 501.0], [83.5, 502.0], [83.6, 505.0], [83.7, 508.0], [83.8, 512.0], [83.9, 514.0], [84.0, 516.0], [84.1, 519.0], [84.2, 519.0], [84.3, 520.0], [84.4, 521.0], [84.5, 522.0], [84.6, 524.0], [84.7, 524.0], [84.8, 527.0], [84.9, 528.0], [85.0, 532.0], [85.1, 533.0], [85.2, 535.0], [85.3, 537.0], [85.4, 538.0], [85.5, 540.0], [85.6, 541.0], [85.7, 542.0], [85.8, 544.0], [85.9, 548.0], [86.0, 550.0], [86.1, 551.0], [86.2, 553.0], [86.3, 554.0], [86.4, 555.0], [86.5, 556.0], [86.6, 557.0], [86.7, 559.0], [86.8, 561.0], [86.9, 565.0], [87.0, 567.0], [87.1, 568.0], [87.2, 569.0], [87.3, 570.0], [87.4, 572.0], [87.5, 573.0], [87.6, 576.0], [87.7, 578.0], [87.8, 580.0], [87.9, 583.0], [88.0, 584.0], [88.1, 585.0], [88.2, 586.0], [88.3, 589.0], [88.4, 591.0], [88.5, 593.0], [88.6, 595.0], [88.7, 597.0], [88.8, 599.0], [88.9, 600.0], [89.0, 607.0], [89.1, 611.0], [89.2, 614.0], [89.3, 619.0], [89.4, 620.0], [89.5, 621.0], [89.6, 627.0], [89.7, 630.0], [89.8, 631.0], [89.9, 636.0], [90.0, 638.0], [90.1, 641.0], [90.2, 644.0], [90.3, 645.0], [90.4, 649.0], [90.5, 652.0], [90.6, 655.0], [90.7, 658.0], [90.8, 666.0], [90.9, 667.0], [91.0, 670.0], [91.1, 672.0], [91.2, 675.0], [91.3, 679.0], [91.4, 682.0], [91.5, 688.0], [91.6, 689.0], [91.7, 691.0], [91.8, 696.0], [91.9, 700.0], [92.0, 703.0], [92.1, 709.0], [92.2, 710.0], [92.3, 711.0], [92.4, 716.0], [92.5, 719.0], [92.6, 720.0], [92.7, 722.0], [92.8, 727.0], [92.9, 731.0], [93.0, 734.0], [93.1, 735.0], [93.2, 742.0], [93.3, 745.0], [93.4, 750.0], [93.5, 755.0], [93.6, 758.0], [93.7, 763.0], [93.8, 768.0], [93.9, 772.0], [94.0, 773.0], [94.1, 780.0], [94.2, 788.0], [94.3, 792.0], [94.4, 798.0], [94.5, 801.0], [94.6, 810.0], [94.7, 815.0], [94.8, 818.0], [94.9, 820.0], [95.0, 821.0], [95.1, 827.0], [95.2, 834.0], [95.3, 840.0], [95.4, 849.0], [95.5, 851.0], [95.6, 861.0], [95.7, 867.0], [95.8, 871.0], [95.9, 878.0], [96.0, 880.0], [96.1, 889.0], [96.2, 894.0], [96.3, 913.0], [96.4, 925.0], [96.5, 943.0], [96.6, 967.0], [96.7, 987.0], [96.8, 1000.0], [96.9, 1017.0], [97.0, 1046.0], [97.1, 1070.0], [97.2, 1085.0], [97.3, 1106.0], [97.4, 1123.0], [97.5, 1127.0], [97.6, 1162.0], [97.7, 1181.0], [97.8, 1203.0], [97.9, 1226.0], [98.0, 1282.0], [98.1, 1317.0], [98.2, 1334.0], [98.3, 1376.0], [98.4, 1423.0], [98.5, 1445.0], [98.6, 1457.0], [98.7, 1472.0], [98.8, 1493.0], [98.9, 1506.0], [99.0, 1526.0], [99.1, 1536.0], [99.2, 1545.0], [99.3, 1553.0], [99.4, 1579.0], [99.5, 1592.0], [99.6, 1611.0], [99.7, 1622.0], [99.8, 1695.0], [99.9, 1788.0], [100.0, 2151.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 976.0, "series": [{"data": [[2100.0, 1.0], [0.0, 205.0], [600.0, 95.0], [700.0, 81.0], [200.0, 840.0], [800.0, 54.0], [900.0, 18.0], [1000.0, 15.0], [1100.0, 15.0], [1200.0, 9.0], [300.0, 361.0], [1300.0, 11.0], [1400.0, 14.0], [1500.0, 21.0], [100.0, 976.0], [400.0, 217.0], [1600.0, 9.0], [1700.0, 3.0], [1800.0, 2.0], [500.0, 173.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 36.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 2602.0, "series": [{"data": [[0.0, 2602.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 482.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 36.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 27.889570552147223, "minX": 1.79846112E12, "maxY": 30.0, "series": [{"data": [[1.79846112E12, 27.889570552147223], [1.79846118E12, 30.0], [1.79846124E12, 29.132653061224488]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846124E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 78.12500000000001, "minX": 1.0, "maxY": 1681.4285714285713, "series": [{"data": [[3.0, 153.0], [5.0, 129.0], [6.0, 1002.0], [7.0, 106.0], [8.0, 164.71428571428572], [9.0, 78.12500000000001], [10.0, 98.33333333333333], [11.0, 105.1111111111111], [12.0, 112.75], [13.0, 257.14285714285717], [14.0, 145.2], [15.0, 163.83333333333334], [16.0, 221.6], [1.0, 128.0], [17.0, 149.1818181818182], [18.0, 304.6], [19.0, 543.6], [20.0, 410.5], [21.0, 1275.0], [22.0, 1681.4285714285713], [23.0, 1053.8461538461538], [24.0, 534.8333333333333], [25.0, 792.6666666666667], [26.0, 460.5238095238095], [27.0, 298.5], [28.0, 522.8461538461538], [29.0, 819.6000000000001], [30.0, 313.50238582140383]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[29.31249999999997, 323.3650641025639]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 30.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 1094.3333333333333, "minX": 1.79846112E12, "maxY": 832704.95, "series": [{"data": [[1.79846112E12, 373915.86666666664], [1.79846118E12, 832704.95], [1.79846124E12, 224812.3]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79846112E12, 1820.1666666666667], [1.79846118E12, 4053.5], [1.79846124E12, 1094.3333333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846124E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 236.92451790633612, "minX": 1.79846112E12, "maxY": 522.2466257668718, "series": [{"data": [[1.79846112E12, 522.2466257668718], [1.79846118E12, 236.92451790633612], [1.79846124E12, 312.7551020408162]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846124E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 227.80936639118454, "minX": 1.79846112E12, "maxY": 509.9693251533747, "series": [{"data": [[1.79846112E12, 509.9693251533747], [1.79846118E12, 227.80936639118454], [1.79846124E12, 303.45918367346945]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846124E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79846112E12, "maxY": 8.825766871165637, "series": [{"data": [[1.79846112E12, 8.825766871165637], [1.79846118E12, 0.9112947658402202], [1.79846124E12, 0.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846124E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 41.0, "minX": 1.79846112E12, "maxY": 2151.0, "series": [{"data": [[1.79846112E12, 2151.0], [1.79846118E12, 1153.0], [1.79846124E12, 1213.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79846112E12, 41.0], [1.79846118E12, 49.0], [1.79846124E12, 76.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79846112E12, 1095.1999999999996], [1.79846118E12, 403.4000000000001], [1.79846124E12, 556.9000000000001]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79846112E12, 1661.1600000000008], [1.79846118E12, 818.8399999999999], [1.79846124E12, 1084.8999999999996]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79846112E12, 417.0], [1.79846118E12, 203.0], [1.79846124E12, 248.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79846112E12, 1472.0], [1.79846118E12, 538.7999999999993], [1.79846124E12, 684.05]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846124E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 128.0, "minX": 4.0, "maxY": 1547.5, "series": [{"data": [[32.0, 210.0], [33.0, 205.0], [34.0, 178.5], [35.0, 155.5], [36.0, 230.5], [4.0, 985.0], [5.0, 1504.0], [7.0, 486.5], [10.0, 644.0], [13.0, 128.0], [14.0, 1547.5], [15.0, 302.0], [16.0, 545.0], [17.0, 550.0], [19.0, 549.0], [20.0, 457.5], [21.0, 519.5], [22.0, 1471.0], [23.0, 591.0], [24.0, 628.0], [25.0, 301.5], [26.0, 222.5], [27.0, 332.0], [28.0, 202.0], [29.0, 279.0], [30.0, 277.0], [31.0, 190.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 36.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 123.0, "minX": 4.0, "maxY": 1544.5, "series": [{"data": [[32.0, 200.0], [33.0, 195.5], [34.0, 171.0], [35.0, 151.0], [36.0, 219.5], [4.0, 933.5], [5.0, 1136.0], [7.0, 486.0], [10.0, 641.5], [13.0, 123.0], [14.0, 1544.5], [15.0, 289.0], [16.0, 470.0], [17.0, 536.0], [19.0, 543.0], [20.0, 454.5], [21.0, 516.5], [22.0, 1467.0], [23.0, 584.0], [24.0, 621.0], [25.0, 290.0], [26.0, 215.5], [27.0, 298.0], [28.0, 196.5], [29.0, 274.0], [30.0, 263.0], [31.0, 181.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 36.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 8.05, "minX": 1.79846112E12, "maxY": 30.216666666666665, "series": [{"data": [[1.79846112E12, 13.733333333333333], [1.79846118E12, 30.216666666666665], [1.79846124E12, 8.05]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846124E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 8.166666666666666, "minX": 1.79846112E12, "maxY": 30.25, "series": [{"data": [[1.79846112E12, 13.583333333333334], [1.79846118E12, 30.25], [1.79846124E12, 8.166666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846124E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 8.166666666666666, "minX": 1.79846112E12, "maxY": 30.25, "series": [{"data": [[1.79846112E12, 13.583333333333334], [1.79846118E12, 30.25], [1.79846124E12, 8.166666666666666]], "isOverall": false, "label": "GET Login Page-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846124E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 8.166666666666666, "minX": 1.79846112E12, "maxY": 30.25, "series": [{"data": [[1.79846112E12, 13.583333333333334], [1.79846118E12, 30.25], [1.79846124E12, 8.166666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846124E12, "title": "Total Transactions Per Second"}},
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

