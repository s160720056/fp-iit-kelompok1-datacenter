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
        data: {"result": {"minY": 45.0, "minX": 0.0, "maxY": 5040.0, "series": [{"data": [[0.0, 45.0], [0.1, 48.0], [0.2, 53.0], [0.3, 58.0], [0.4, 59.0], [0.5, 59.0], [0.6, 60.0], [0.7, 61.0], [0.8, 62.0], [0.9, 62.0], [1.0, 63.0], [1.1, 63.0], [1.2, 64.0], [1.3, 65.0], [1.4, 67.0], [1.5, 68.0], [1.6, 69.0], [1.7, 69.0], [1.8, 70.0], [1.9, 70.0], [2.0, 71.0], [2.1, 72.0], [2.2, 72.0], [2.3, 73.0], [2.4, 73.0], [2.5, 75.0], [2.6, 76.0], [2.7, 77.0], [2.8, 77.0], [2.9, 78.0], [3.0, 79.0], [3.1, 79.0], [3.2, 79.0], [3.3, 80.0], [3.4, 80.0], [3.5, 81.0], [3.6, 82.0], [3.7, 82.0], [3.8, 83.0], [3.9, 83.0], [4.0, 84.0], [4.1, 84.0], [4.2, 85.0], [4.3, 85.0], [4.4, 86.0], [4.5, 86.0], [4.6, 87.0], [4.7, 88.0], [4.8, 88.0], [4.9, 89.0], [5.0, 90.0], [5.1, 90.0], [5.2, 92.0], [5.3, 92.0], [5.4, 93.0], [5.5, 94.0], [5.6, 95.0], [5.7, 96.0], [5.8, 97.0], [5.9, 97.0], [6.0, 98.0], [6.1, 98.0], [6.2, 98.0], [6.3, 98.0], [6.4, 100.0], [6.5, 101.0], [6.6, 101.0], [6.7, 101.0], [6.8, 102.0], [6.9, 103.0], [7.0, 103.0], [7.1, 104.0], [7.2, 105.0], [7.3, 106.0], [7.4, 106.0], [7.5, 107.0], [7.6, 108.0], [7.7, 108.0], [7.8, 109.0], [7.9, 109.0], [8.0, 109.0], [8.1, 109.0], [8.2, 110.0], [8.3, 110.0], [8.4, 111.0], [8.5, 111.0], [8.6, 111.0], [8.7, 111.0], [8.8, 112.0], [8.9, 113.0], [9.0, 114.0], [9.1, 114.0], [9.2, 114.0], [9.3, 115.0], [9.4, 115.0], [9.5, 115.0], [9.6, 116.0], [9.7, 116.0], [9.8, 117.0], [9.9, 117.0], [10.0, 118.0], [10.1, 118.0], [10.2, 118.0], [10.3, 119.0], [10.4, 119.0], [10.5, 119.0], [10.6, 119.0], [10.7, 120.0], [10.8, 120.0], [10.9, 120.0], [11.0, 121.0], [11.1, 121.0], [11.2, 121.0], [11.3, 122.0], [11.4, 122.0], [11.5, 122.0], [11.6, 123.0], [11.7, 123.0], [11.8, 123.0], [11.9, 124.0], [12.0, 124.0], [12.1, 124.0], [12.2, 125.0], [12.3, 125.0], [12.4, 125.0], [12.5, 126.0], [12.6, 127.0], [12.7, 127.0], [12.8, 128.0], [12.9, 128.0], [13.0, 129.0], [13.1, 129.0], [13.2, 129.0], [13.3, 130.0], [13.4, 130.0], [13.5, 131.0], [13.6, 131.0], [13.7, 131.0], [13.8, 132.0], [13.9, 132.0], [14.0, 132.0], [14.1, 132.0], [14.2, 133.0], [14.3, 134.0], [14.4, 134.0], [14.5, 134.0], [14.6, 134.0], [14.7, 134.0], [14.8, 135.0], [14.9, 135.0], [15.0, 135.0], [15.1, 136.0], [15.2, 136.0], [15.3, 136.0], [15.4, 137.0], [15.5, 137.0], [15.6, 138.0], [15.7, 138.0], [15.8, 138.0], [15.9, 139.0], [16.0, 139.0], [16.1, 139.0], [16.2, 140.0], [16.3, 140.0], [16.4, 141.0], [16.5, 141.0], [16.6, 141.0], [16.7, 142.0], [16.8, 142.0], [16.9, 143.0], [17.0, 143.0], [17.1, 143.0], [17.2, 144.0], [17.3, 144.0], [17.4, 144.0], [17.5, 144.0], [17.6, 145.0], [17.7, 145.0], [17.8, 145.0], [17.9, 145.0], [18.0, 146.0], [18.1, 146.0], [18.2, 147.0], [18.3, 147.0], [18.4, 147.0], [18.5, 148.0], [18.6, 148.0], [18.7, 149.0], [18.8, 149.0], [18.9, 150.0], [19.0, 150.0], [19.1, 150.0], [19.2, 151.0], [19.3, 151.0], [19.4, 151.0], [19.5, 152.0], [19.6, 152.0], [19.7, 153.0], [19.8, 153.0], [19.9, 153.0], [20.0, 153.0], [20.1, 154.0], [20.2, 154.0], [20.3, 154.0], [20.4, 154.0], [20.5, 155.0], [20.6, 155.0], [20.7, 155.0], [20.8, 156.0], [20.9, 157.0], [21.0, 157.0], [21.1, 157.0], [21.2, 158.0], [21.3, 158.0], [21.4, 158.0], [21.5, 159.0], [21.6, 159.0], [21.7, 159.0], [21.8, 160.0], [21.9, 160.0], [22.0, 160.0], [22.1, 160.0], [22.2, 161.0], [22.3, 161.0], [22.4, 161.0], [22.5, 161.0], [22.6, 162.0], [22.7, 162.0], [22.8, 163.0], [22.9, 163.0], [23.0, 163.0], [23.1, 163.0], [23.2, 163.0], [23.3, 164.0], [23.4, 164.0], [23.5, 164.0], [23.6, 164.0], [23.7, 165.0], [23.8, 166.0], [23.9, 166.0], [24.0, 166.0], [24.1, 167.0], [24.2, 167.0], [24.3, 167.0], [24.4, 168.0], [24.5, 168.0], [24.6, 168.0], [24.7, 168.0], [24.8, 169.0], [24.9, 169.0], [25.0, 169.0], [25.1, 170.0], [25.2, 170.0], [25.3, 170.0], [25.4, 170.0], [25.5, 171.0], [25.6, 171.0], [25.7, 171.0], [25.8, 171.0], [25.9, 171.0], [26.0, 172.0], [26.1, 172.0], [26.2, 173.0], [26.3, 173.0], [26.4, 173.0], [26.5, 174.0], [26.6, 174.0], [26.7, 174.0], [26.8, 174.0], [26.9, 175.0], [27.0, 175.0], [27.1, 176.0], [27.2, 176.0], [27.3, 176.0], [27.4, 177.0], [27.5, 177.0], [27.6, 177.0], [27.7, 178.0], [27.8, 178.0], [27.9, 178.0], [28.0, 178.0], [28.1, 178.0], [28.2, 178.0], [28.3, 179.0], [28.4, 179.0], [28.5, 179.0], [28.6, 180.0], [28.7, 180.0], [28.8, 180.0], [28.9, 181.0], [29.0, 181.0], [29.1, 182.0], [29.2, 182.0], [29.3, 183.0], [29.4, 183.0], [29.5, 183.0], [29.6, 183.0], [29.7, 184.0], [29.8, 184.0], [29.9, 184.0], [30.0, 185.0], [30.1, 185.0], [30.2, 185.0], [30.3, 185.0], [30.4, 185.0], [30.5, 186.0], [30.6, 186.0], [30.7, 186.0], [30.8, 187.0], [30.9, 187.0], [31.0, 187.0], [31.1, 188.0], [31.2, 188.0], [31.3, 189.0], [31.4, 189.0], [31.5, 189.0], [31.6, 189.0], [31.7, 190.0], [31.8, 190.0], [31.9, 190.0], [32.0, 191.0], [32.1, 191.0], [32.2, 191.0], [32.3, 191.0], [32.4, 191.0], [32.5, 191.0], [32.6, 192.0], [32.7, 192.0], [32.8, 192.0], [32.9, 193.0], [33.0, 193.0], [33.1, 193.0], [33.2, 193.0], [33.3, 194.0], [33.4, 194.0], [33.5, 194.0], [33.6, 194.0], [33.7, 195.0], [33.8, 195.0], [33.9, 195.0], [34.0, 195.0], [34.1, 195.0], [34.2, 196.0], [34.3, 196.0], [34.4, 196.0], [34.5, 197.0], [34.6, 197.0], [34.7, 198.0], [34.8, 198.0], [34.9, 198.0], [35.0, 199.0], [35.1, 199.0], [35.2, 199.0], [35.3, 199.0], [35.4, 200.0], [35.5, 200.0], [35.6, 200.0], [35.7, 201.0], [35.8, 201.0], [35.9, 201.0], [36.0, 201.0], [36.1, 202.0], [36.2, 202.0], [36.3, 203.0], [36.4, 203.0], [36.5, 203.0], [36.6, 203.0], [36.7, 204.0], [36.8, 204.0], [36.9, 204.0], [37.0, 204.0], [37.1, 205.0], [37.2, 205.0], [37.3, 206.0], [37.4, 206.0], [37.5, 206.0], [37.6, 207.0], [37.7, 207.0], [37.8, 207.0], [37.9, 207.0], [38.0, 208.0], [38.1, 208.0], [38.2, 208.0], [38.3, 209.0], [38.4, 209.0], [38.5, 209.0], [38.6, 210.0], [38.7, 210.0], [38.8, 210.0], [38.9, 211.0], [39.0, 212.0], [39.1, 212.0], [39.2, 212.0], [39.3, 213.0], [39.4, 213.0], [39.5, 213.0], [39.6, 213.0], [39.7, 213.0], [39.8, 213.0], [39.9, 213.0], [40.0, 214.0], [40.1, 214.0], [40.2, 215.0], [40.3, 215.0], [40.4, 216.0], [40.5, 216.0], [40.6, 216.0], [40.7, 217.0], [40.8, 218.0], [40.9, 218.0], [41.0, 219.0], [41.1, 219.0], [41.2, 219.0], [41.3, 220.0], [41.4, 220.0], [41.5, 220.0], [41.6, 220.0], [41.7, 221.0], [41.8, 221.0], [41.9, 222.0], [42.0, 222.0], [42.1, 222.0], [42.2, 223.0], [42.3, 223.0], [42.4, 224.0], [42.5, 225.0], [42.6, 225.0], [42.7, 225.0], [42.8, 226.0], [42.9, 226.0], [43.0, 226.0], [43.1, 226.0], [43.2, 227.0], [43.3, 227.0], [43.4, 227.0], [43.5, 227.0], [43.6, 227.0], [43.7, 228.0], [43.8, 228.0], [43.9, 229.0], [44.0, 229.0], [44.1, 230.0], [44.2, 230.0], [44.3, 231.0], [44.4, 231.0], [44.5, 232.0], [44.6, 232.0], [44.7, 232.0], [44.8, 233.0], [44.9, 233.0], [45.0, 233.0], [45.1, 234.0], [45.2, 234.0], [45.3, 235.0], [45.4, 235.0], [45.5, 236.0], [45.6, 237.0], [45.7, 237.0], [45.8, 238.0], [45.9, 238.0], [46.0, 238.0], [46.1, 239.0], [46.2, 239.0], [46.3, 240.0], [46.4, 240.0], [46.5, 241.0], [46.6, 241.0], [46.7, 241.0], [46.8, 242.0], [46.9, 242.0], [47.0, 243.0], [47.1, 244.0], [47.2, 244.0], [47.3, 244.0], [47.4, 245.0], [47.5, 245.0], [47.6, 245.0], [47.7, 246.0], [47.8, 246.0], [47.9, 246.0], [48.0, 246.0], [48.1, 247.0], [48.2, 247.0], [48.3, 247.0], [48.4, 248.0], [48.5, 248.0], [48.6, 248.0], [48.7, 249.0], [48.8, 249.0], [48.9, 250.0], [49.0, 250.0], [49.1, 251.0], [49.2, 252.0], [49.3, 252.0], [49.4, 253.0], [49.5, 253.0], [49.6, 253.0], [49.7, 254.0], [49.8, 254.0], [49.9, 254.0], [50.0, 255.0], [50.1, 255.0], [50.2, 256.0], [50.3, 256.0], [50.4, 256.0], [50.5, 257.0], [50.6, 257.0], [50.7, 258.0], [50.8, 258.0], [50.9, 258.0], [51.0, 259.0], [51.1, 260.0], [51.2, 260.0], [51.3, 261.0], [51.4, 261.0], [51.5, 262.0], [51.6, 262.0], [51.7, 262.0], [51.8, 262.0], [51.9, 263.0], [52.0, 263.0], [52.1, 264.0], [52.2, 265.0], [52.3, 265.0], [52.4, 265.0], [52.5, 266.0], [52.6, 267.0], [52.7, 267.0], [52.8, 268.0], [52.9, 268.0], [53.0, 268.0], [53.1, 269.0], [53.2, 269.0], [53.3, 269.0], [53.4, 269.0], [53.5, 270.0], [53.6, 271.0], [53.7, 272.0], [53.8, 273.0], [53.9, 273.0], [54.0, 273.0], [54.1, 273.0], [54.2, 274.0], [54.3, 274.0], [54.4, 275.0], [54.5, 275.0], [54.6, 275.0], [54.7, 276.0], [54.8, 276.0], [54.9, 277.0], [55.0, 277.0], [55.1, 278.0], [55.2, 278.0], [55.3, 278.0], [55.4, 278.0], [55.5, 279.0], [55.6, 280.0], [55.7, 280.0], [55.8, 280.0], [55.9, 280.0], [56.0, 280.0], [56.1, 281.0], [56.2, 281.0], [56.3, 282.0], [56.4, 283.0], [56.5, 283.0], [56.6, 284.0], [56.7, 284.0], [56.8, 285.0], [56.9, 286.0], [57.0, 286.0], [57.1, 287.0], [57.2, 287.0], [57.3, 287.0], [57.4, 287.0], [57.5, 288.0], [57.6, 288.0], [57.7, 289.0], [57.8, 289.0], [57.9, 290.0], [58.0, 291.0], [58.1, 292.0], [58.2, 292.0], [58.3, 292.0], [58.4, 292.0], [58.5, 293.0], [58.6, 293.0], [58.7, 294.0], [58.8, 294.0], [58.9, 295.0], [59.0, 295.0], [59.1, 296.0], [59.2, 296.0], [59.3, 297.0], [59.4, 298.0], [59.5, 300.0], [59.6, 300.0], [59.7, 301.0], [59.8, 301.0], [59.9, 302.0], [60.0, 302.0], [60.1, 302.0], [60.2, 303.0], [60.3, 303.0], [60.4, 305.0], [60.5, 306.0], [60.6, 307.0], [60.7, 307.0], [60.8, 308.0], [60.9, 309.0], [61.0, 309.0], [61.1, 310.0], [61.2, 310.0], [61.3, 311.0], [61.4, 313.0], [61.5, 313.0], [61.6, 314.0], [61.7, 315.0], [61.8, 315.0], [61.9, 316.0], [62.0, 316.0], [62.1, 317.0], [62.2, 317.0], [62.3, 318.0], [62.4, 319.0], [62.5, 320.0], [62.6, 321.0], [62.7, 321.0], [62.8, 322.0], [62.9, 323.0], [63.0, 323.0], [63.1, 324.0], [63.2, 324.0], [63.3, 326.0], [63.4, 326.0], [63.5, 327.0], [63.6, 328.0], [63.7, 328.0], [63.8, 329.0], [63.9, 329.0], [64.0, 329.0], [64.1, 330.0], [64.2, 331.0], [64.3, 331.0], [64.4, 332.0], [64.5, 333.0], [64.6, 333.0], [64.7, 334.0], [64.8, 335.0], [64.9, 335.0], [65.0, 336.0], [65.1, 337.0], [65.2, 337.0], [65.3, 338.0], [65.4, 339.0], [65.5, 340.0], [65.6, 341.0], [65.7, 341.0], [65.8, 342.0], [65.9, 343.0], [66.0, 343.0], [66.1, 344.0], [66.2, 345.0], [66.3, 345.0], [66.4, 346.0], [66.5, 347.0], [66.6, 348.0], [66.7, 349.0], [66.8, 350.0], [66.9, 351.0], [67.0, 352.0], [67.1, 353.0], [67.2, 353.0], [67.3, 354.0], [67.4, 355.0], [67.5, 355.0], [67.6, 358.0], [67.7, 358.0], [67.8, 360.0], [67.9, 360.0], [68.0, 362.0], [68.1, 363.0], [68.2, 364.0], [68.3, 365.0], [68.4, 368.0], [68.5, 369.0], [68.6, 370.0], [68.7, 371.0], [68.8, 371.0], [68.9, 372.0], [69.0, 373.0], [69.1, 373.0], [69.2, 374.0], [69.3, 374.0], [69.4, 375.0], [69.5, 375.0], [69.6, 377.0], [69.7, 378.0], [69.8, 379.0], [69.9, 380.0], [70.0, 380.0], [70.1, 380.0], [70.2, 382.0], [70.3, 382.0], [70.4, 384.0], [70.5, 386.0], [70.6, 387.0], [70.7, 388.0], [70.8, 388.0], [70.9, 389.0], [71.0, 389.0], [71.1, 389.0], [71.2, 390.0], [71.3, 390.0], [71.4, 392.0], [71.5, 394.0], [71.6, 394.0], [71.7, 395.0], [71.8, 396.0], [71.9, 397.0], [72.0, 398.0], [72.1, 399.0], [72.2, 401.0], [72.3, 402.0], [72.4, 406.0], [72.5, 407.0], [72.6, 407.0], [72.7, 408.0], [72.8, 408.0], [72.9, 408.0], [73.0, 409.0], [73.1, 409.0], [73.2, 410.0], [73.3, 411.0], [73.4, 411.0], [73.5, 413.0], [73.6, 413.0], [73.7, 415.0], [73.8, 416.0], [73.9, 417.0], [74.0, 419.0], [74.1, 420.0], [74.2, 421.0], [74.3, 423.0], [74.4, 425.0], [74.5, 427.0], [74.6, 428.0], [74.7, 429.0], [74.8, 430.0], [74.9, 431.0], [75.0, 431.0], [75.1, 433.0], [75.2, 434.0], [75.3, 435.0], [75.4, 437.0], [75.5, 437.0], [75.6, 439.0], [75.7, 440.0], [75.8, 441.0], [75.9, 442.0], [76.0, 443.0], [76.1, 444.0], [76.2, 446.0], [76.3, 446.0], [76.4, 447.0], [76.5, 448.0], [76.6, 450.0], [76.7, 451.0], [76.8, 451.0], [76.9, 452.0], [77.0, 453.0], [77.1, 454.0], [77.2, 455.0], [77.3, 456.0], [77.4, 457.0], [77.5, 458.0], [77.6, 458.0], [77.7, 460.0], [77.8, 461.0], [77.9, 463.0], [78.0, 464.0], [78.1, 466.0], [78.2, 467.0], [78.3, 469.0], [78.4, 473.0], [78.5, 475.0], [78.6, 476.0], [78.7, 476.0], [78.8, 477.0], [78.9, 479.0], [79.0, 480.0], [79.1, 481.0], [79.2, 482.0], [79.3, 483.0], [79.4, 483.0], [79.5, 485.0], [79.6, 487.0], [79.7, 488.0], [79.8, 489.0], [79.9, 490.0], [80.0, 491.0], [80.1, 493.0], [80.2, 495.0], [80.3, 497.0], [80.4, 499.0], [80.5, 500.0], [80.6, 500.0], [80.7, 501.0], [80.8, 501.0], [80.9, 502.0], [81.0, 504.0], [81.1, 506.0], [81.2, 508.0], [81.3, 509.0], [81.4, 510.0], [81.5, 512.0], [81.6, 515.0], [81.7, 517.0], [81.8, 518.0], [81.9, 520.0], [82.0, 521.0], [82.1, 523.0], [82.2, 525.0], [82.3, 525.0], [82.4, 528.0], [82.5, 528.0], [82.6, 530.0], [82.7, 531.0], [82.8, 532.0], [82.9, 532.0], [83.0, 535.0], [83.1, 537.0], [83.2, 541.0], [83.3, 544.0], [83.4, 546.0], [83.5, 546.0], [83.6, 548.0], [83.7, 549.0], [83.8, 551.0], [83.9, 553.0], [84.0, 556.0], [84.1, 558.0], [84.2, 561.0], [84.3, 562.0], [84.4, 563.0], [84.5, 564.0], [84.6, 567.0], [84.7, 570.0], [84.8, 572.0], [84.9, 573.0], [85.0, 574.0], [85.1, 577.0], [85.2, 580.0], [85.3, 585.0], [85.4, 587.0], [85.5, 589.0], [85.6, 592.0], [85.7, 596.0], [85.8, 599.0], [85.9, 601.0], [86.0, 603.0], [86.1, 606.0], [86.2, 609.0], [86.3, 614.0], [86.4, 618.0], [86.5, 619.0], [86.6, 620.0], [86.7, 623.0], [86.8, 628.0], [86.9, 630.0], [87.0, 636.0], [87.1, 639.0], [87.2, 643.0], [87.3, 645.0], [87.4, 646.0], [87.5, 649.0], [87.6, 655.0], [87.7, 658.0], [87.8, 670.0], [87.9, 673.0], [88.0, 681.0], [88.1, 684.0], [88.2, 689.0], [88.3, 696.0], [88.4, 704.0], [88.5, 706.0], [88.6, 707.0], [88.7, 711.0], [88.8, 721.0], [88.9, 728.0], [89.0, 732.0], [89.1, 734.0], [89.2, 739.0], [89.3, 743.0], [89.4, 745.0], [89.5, 751.0], [89.6, 756.0], [89.7, 759.0], [89.8, 761.0], [89.9, 763.0], [90.0, 767.0], [90.1, 770.0], [90.2, 773.0], [90.3, 777.0], [90.4, 786.0], [90.5, 789.0], [90.6, 794.0], [90.7, 797.0], [90.8, 801.0], [90.9, 801.0], [91.0, 803.0], [91.1, 811.0], [91.2, 813.0], [91.3, 817.0], [91.4, 819.0], [91.5, 824.0], [91.6, 826.0], [91.7, 831.0], [91.8, 837.0], [91.9, 841.0], [92.0, 844.0], [92.1, 848.0], [92.2, 853.0], [92.3, 859.0], [92.4, 861.0], [92.5, 864.0], [92.6, 866.0], [92.7, 867.0], [92.8, 870.0], [92.9, 876.0], [93.0, 879.0], [93.1, 886.0], [93.2, 893.0], [93.3, 897.0], [93.4, 900.0], [93.5, 911.0], [93.6, 919.0], [93.7, 927.0], [93.8, 934.0], [93.9, 939.0], [94.0, 959.0], [94.1, 991.0], [94.2, 1034.0], [94.3, 1044.0], [94.4, 1062.0], [94.5, 1099.0], [94.6, 1118.0], [94.7, 1123.0], [94.8, 1147.0], [94.9, 1150.0], [95.0, 1159.0], [95.1, 1175.0], [95.2, 1186.0], [95.3, 1210.0], [95.4, 1223.0], [95.5, 1227.0], [95.6, 1235.0], [95.7, 1243.0], [95.8, 1247.0], [95.9, 1260.0], [96.0, 1277.0], [96.1, 1292.0], [96.2, 1320.0], [96.3, 1328.0], [96.4, 1353.0], [96.5, 1372.0], [96.6, 1403.0], [96.7, 1409.0], [96.8, 1447.0], [96.9, 1482.0], [97.0, 1493.0], [97.1, 1508.0], [97.2, 1533.0], [97.3, 1549.0], [97.4, 1594.0], [97.5, 1629.0], [97.6, 1649.0], [97.7, 1668.0], [97.8, 1673.0], [97.9, 1686.0], [98.0, 1709.0], [98.1, 1759.0], [98.2, 1784.0], [98.3, 1839.0], [98.4, 1900.0], [98.5, 1940.0], [98.6, 2024.0], [98.7, 2097.0], [98.8, 2145.0], [98.9, 2191.0], [99.0, 2298.0], [99.1, 2438.0], [99.2, 2590.0], [99.3, 2672.0], [99.4, 3012.0], [99.5, 3038.0], [99.6, 3174.0], [99.7, 3309.0], [99.8, 3409.0], [99.9, 4433.0], [100.0, 5040.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 860.0, "series": [{"data": [[0.0, 189.0], [600.0, 74.0], [700.0, 72.0], [800.0, 78.0], [900.0, 22.0], [1000.0, 11.0], [1100.0, 23.0], [1200.0, 25.0], [1300.0, 14.0], [1400.0, 13.0], [1500.0, 11.0], [100.0, 860.0], [1600.0, 17.0], [1700.0, 7.0], [1800.0, 5.0], [1900.0, 5.0], [2000.0, 6.0], [2100.0, 5.0], [2200.0, 3.0], [2300.0, 1.0], [2400.0, 2.0], [2500.0, 3.0], [2600.0, 3.0], [2800.0, 1.0], [2900.0, 1.0], [3000.0, 5.0], [3100.0, 2.0], [200.0, 716.0], [3300.0, 3.0], [3200.0, 2.0], [3400.0, 1.0], [3700.0, 1.0], [4200.0, 1.0], [4500.0, 1.0], [4400.0, 1.0], [300.0, 375.0], [5000.0, 1.0], [400.0, 248.0], [500.0, 159.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 5000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 88.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 2392.0, "series": [{"data": [[0.0, 2392.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 487.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 88.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 25.16113744075829, "minX": 1.7983806E12, "maxY": 30.0, "series": [{"data": [[1.79838066E12, 30.0], [1.7983806E12, 25.16113744075829], [1.79838072E12, 29.59421641791045]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838072E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 112.27272727272728, "minX": 3.0, "maxY": 810.6666666666666, "series": [{"data": [[3.0, 396.0], [4.0, 265.5], [5.0, 466.4], [6.0, 311.5], [7.0, 201.66666666666666], [8.0, 169.0], [9.0, 147.8], [10.0, 357.8], [11.0, 278.7], [12.0, 192.85714285714286], [13.0, 119.28571428571428], [14.0, 217.57142857142858], [15.0, 157.375], [16.0, 130.0], [17.0, 121.125], [18.0, 112.27272727272728], [19.0, 154.33333333333331], [20.0, 194.75], [21.0, 227.26666666666668], [22.0, 175.1818181818182], [23.0, 272.8666666666666], [24.0, 194.77777777777777], [25.0, 213.94444444444443], [26.0, 161.0], [27.0, 244.33333333333334], [28.0, 722.9230769230769], [29.0, 810.6666666666666], [30.0, 395.06402328119276]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[29.1651499831479, 385.266262217728]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 30.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 942.4666666666667, "minX": 1.7983806E12, "maxY": 675796.5833333334, "series": [{"data": [[1.79838066E12, 675796.5833333334], [1.7983806E12, 193606.05], [1.79838072E12, 491826.01666666666]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79838066E12, 3289.7], [1.7983806E12, 942.4666666666667], [1.79838072E12, 2394.133333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838072E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 282.1380597014928, "minX": 1.7983806E12, "maxY": 469.42430414120827, "series": [{"data": [[1.79838066E12, 469.42430414120827], [1.7983806E12, 353.4857819905217], [1.79838072E12, 282.1380597014928]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838072E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 255.29477611940354, "minX": 1.7983806E12, "maxY": 408.40054310930077, "series": [{"data": [[1.79838066E12, 408.40054310930077], [1.7983806E12, 327.81990521327015], [1.79838072E12, 255.29477611940354]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838072E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7983806E12, "maxY": 28.19905213270142, "series": [{"data": [[1.79838066E12, 15.983027834351663], [1.7983806E12, 28.19905213270142], [1.79838072E12, 0.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838072E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 45.0, "minX": 1.7983806E12, "maxY": 5040.0, "series": [{"data": [[1.79838066E12, 5040.0], [1.7983806E12, 3094.0], [1.79838072E12, 2232.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79838066E12, 45.0], [1.7983806E12, 55.0], [1.79838072E12, 48.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79838066E12, 912.2000000000016], [1.7983806E12, 859.0], [1.79838072E12, 505.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79838066E12, 3024.68], [1.7983806E12, 2469.439999999986], [1.79838072E12, 911.27]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79838066E12, 301.0], [1.7983806E12, 211.5], [1.79838072E12, 230.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79838066E12, 1508.3], [1.7983806E12, 1228.7499999999995], [1.79838072E12, 656.5499999999988]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838072E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 178.0, "minX": 1.0, "maxY": 1902.0, "series": [{"data": [[2.0, 265.5], [32.0, 232.0], [33.0, 232.0], [34.0, 204.0], [35.0, 207.5], [36.0, 194.0], [37.0, 178.0], [38.0, 273.0], [40.0, 216.5], [3.0, 1481.0], [6.0, 569.5], [8.0, 463.0], [10.0, 255.5], [12.0, 746.5], [13.0, 451.5], [14.0, 472.5], [15.0, 1902.0], [1.0, 720.0], [16.0, 327.5], [17.0, 826.0], [18.0, 301.5], [19.0, 537.5], [20.0, 319.0], [21.0, 444.0], [22.0, 436.0], [23.0, 323.0], [24.0, 348.5], [25.0, 324.0], [26.0, 263.0], [27.0, 246.0], [28.0, 275.0], [29.0, 205.0], [30.0, 226.0], [31.0, 213.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 40.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 162.0, "minX": 1.0, "maxY": 1482.0, "series": [{"data": [[2.0, 242.0], [32.0, 212.5], [33.0, 213.0], [34.0, 186.0], [35.0, 186.5], [36.0, 181.0], [37.0, 162.0], [38.0, 260.5], [40.0, 191.5], [3.0, 1481.0], [6.0, 336.0], [8.0, 456.5], [10.0, 224.0], [12.0, 488.0], [13.0, 445.5], [14.0, 404.0], [15.0, 1482.0], [1.0, 718.0], [16.0, 222.5], [17.0, 750.0], [18.0, 271.5], [19.0, 517.0], [20.0, 258.5], [21.0, 400.0], [22.0, 407.0], [23.0, 281.0], [24.0, 303.5], [25.0, 302.0], [26.0, 211.0], [27.0, 226.0], [28.0, 244.0], [29.0, 178.0], [30.0, 195.0], [31.0, 201.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 40.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 7.116666666666666, "minX": 1.7983806E12, "maxY": 24.633333333333333, "series": [{"data": [[1.79838066E12, 24.633333333333333], [1.7983806E12, 7.116666666666666], [1.79838072E12, 17.7]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838072E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 7.033333333333333, "minX": 1.7983806E12, "maxY": 24.55, "series": [{"data": [[1.79838066E12, 24.55], [1.7983806E12, 7.033333333333333], [1.79838072E12, 17.866666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838072E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 7.033333333333333, "minX": 1.7983806E12, "maxY": 24.55, "series": [{"data": [[1.79838066E12, 24.55], [1.7983806E12, 7.033333333333333], [1.79838072E12, 17.866666666666667]], "isOverall": false, "label": "GET Login Page-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838072E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 7.033333333333333, "minX": 1.7983806E12, "maxY": 24.55, "series": [{"data": [[1.79838066E12, 24.55], [1.7983806E12, 7.033333333333333], [1.79838072E12, 17.866666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838072E12, "title": "Total Transactions Per Second"}},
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

