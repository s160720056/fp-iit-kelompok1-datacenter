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
        data: {"result": {"minY": 36.0, "minX": 0.0, "maxY": 1782.0, "series": [{"data": [[0.0, 36.0], [0.1, 40.0], [0.2, 45.0], [0.3, 49.0], [0.4, 51.0], [0.5, 53.0], [0.6, 55.0], [0.7, 58.0], [0.8, 60.0], [0.9, 61.0], [1.0, 62.0], [1.1, 63.0], [1.2, 65.0], [1.3, 66.0], [1.4, 68.0], [1.5, 70.0], [1.6, 72.0], [1.7, 74.0], [1.8, 75.0], [1.9, 76.0], [2.0, 77.0], [2.1, 78.0], [2.2, 78.0], [2.3, 79.0], [2.4, 80.0], [2.5, 81.0], [2.6, 82.0], [2.7, 82.0], [2.8, 83.0], [2.9, 84.0], [3.0, 84.0], [3.1, 85.0], [3.2, 85.0], [3.3, 86.0], [3.4, 87.0], [3.5, 88.0], [3.6, 88.0], [3.7, 89.0], [3.8, 90.0], [3.9, 90.0], [4.0, 91.0], [4.1, 91.0], [4.2, 92.0], [4.3, 93.0], [4.4, 93.0], [4.5, 93.0], [4.6, 94.0], [4.7, 94.0], [4.8, 95.0], [4.9, 96.0], [5.0, 96.0], [5.1, 96.0], [5.2, 97.0], [5.3, 97.0], [5.4, 98.0], [5.5, 99.0], [5.6, 99.0], [5.7, 100.0], [5.8, 100.0], [5.9, 101.0], [6.0, 101.0], [6.1, 102.0], [6.2, 102.0], [6.3, 103.0], [6.4, 103.0], [6.5, 103.0], [6.6, 104.0], [6.7, 105.0], [6.8, 106.0], [6.9, 106.0], [7.0, 107.0], [7.1, 107.0], [7.2, 107.0], [7.3, 108.0], [7.4, 108.0], [7.5, 109.0], [7.6, 109.0], [7.7, 110.0], [7.8, 110.0], [7.9, 111.0], [8.0, 111.0], [8.1, 112.0], [8.2, 112.0], [8.3, 113.0], [8.4, 114.0], [8.5, 115.0], [8.6, 115.0], [8.7, 116.0], [8.8, 116.0], [8.9, 116.0], [9.0, 117.0], [9.1, 117.0], [9.2, 118.0], [9.3, 118.0], [9.4, 118.0], [9.5, 119.0], [9.6, 119.0], [9.7, 120.0], [9.8, 120.0], [9.9, 120.0], [10.0, 121.0], [10.1, 121.0], [10.2, 122.0], [10.3, 122.0], [10.4, 122.0], [10.5, 123.0], [10.6, 123.0], [10.7, 124.0], [10.8, 124.0], [10.9, 124.0], [11.0, 125.0], [11.1, 125.0], [11.2, 125.0], [11.3, 126.0], [11.4, 126.0], [11.5, 126.0], [11.6, 127.0], [11.7, 127.0], [11.8, 127.0], [11.9, 128.0], [12.0, 128.0], [12.1, 129.0], [12.2, 129.0], [12.3, 130.0], [12.4, 131.0], [12.5, 131.0], [12.6, 132.0], [12.7, 132.0], [12.8, 132.0], [12.9, 133.0], [13.0, 133.0], [13.1, 133.0], [13.2, 134.0], [13.3, 135.0], [13.4, 135.0], [13.5, 135.0], [13.6, 136.0], [13.7, 136.0], [13.8, 137.0], [13.9, 137.0], [14.0, 137.0], [14.1, 138.0], [14.2, 138.0], [14.3, 138.0], [14.4, 139.0], [14.5, 139.0], [14.6, 139.0], [14.7, 140.0], [14.8, 140.0], [14.9, 140.0], [15.0, 141.0], [15.1, 141.0], [15.2, 141.0], [15.3, 141.0], [15.4, 142.0], [15.5, 142.0], [15.6, 143.0], [15.7, 143.0], [15.8, 143.0], [15.9, 144.0], [16.0, 144.0], [16.1, 144.0], [16.2, 145.0], [16.3, 145.0], [16.4, 146.0], [16.5, 146.0], [16.6, 146.0], [16.7, 147.0], [16.8, 147.0], [16.9, 148.0], [17.0, 148.0], [17.1, 148.0], [17.2, 149.0], [17.3, 149.0], [17.4, 149.0], [17.5, 150.0], [17.6, 150.0], [17.7, 150.0], [17.8, 150.0], [17.9, 151.0], [18.0, 151.0], [18.1, 151.0], [18.2, 152.0], [18.3, 152.0], [18.4, 153.0], [18.5, 153.0], [18.6, 153.0], [18.7, 154.0], [18.8, 154.0], [18.9, 155.0], [19.0, 156.0], [19.1, 156.0], [19.2, 156.0], [19.3, 156.0], [19.4, 157.0], [19.5, 157.0], [19.6, 157.0], [19.7, 158.0], [19.8, 158.0], [19.9, 158.0], [20.0, 159.0], [20.1, 159.0], [20.2, 159.0], [20.3, 160.0], [20.4, 160.0], [20.5, 161.0], [20.6, 161.0], [20.7, 161.0], [20.8, 162.0], [20.9, 162.0], [21.0, 162.0], [21.1, 163.0], [21.2, 163.0], [21.3, 164.0], [21.4, 164.0], [21.5, 164.0], [21.6, 165.0], [21.7, 165.0], [21.8, 166.0], [21.9, 166.0], [22.0, 166.0], [22.1, 167.0], [22.2, 167.0], [22.3, 167.0], [22.4, 168.0], [22.5, 168.0], [22.6, 168.0], [22.7, 168.0], [22.8, 169.0], [22.9, 169.0], [23.0, 170.0], [23.1, 170.0], [23.2, 170.0], [23.3, 170.0], [23.4, 171.0], [23.5, 171.0], [23.6, 172.0], [23.7, 172.0], [23.8, 173.0], [23.9, 173.0], [24.0, 173.0], [24.1, 174.0], [24.2, 174.0], [24.3, 174.0], [24.4, 175.0], [24.5, 175.0], [24.6, 175.0], [24.7, 176.0], [24.8, 176.0], [24.9, 177.0], [25.0, 177.0], [25.1, 177.0], [25.2, 178.0], [25.3, 178.0], [25.4, 178.0], [25.5, 178.0], [25.6, 179.0], [25.7, 180.0], [25.8, 180.0], [25.9, 180.0], [26.0, 181.0], [26.1, 181.0], [26.2, 181.0], [26.3, 182.0], [26.4, 182.0], [26.5, 182.0], [26.6, 183.0], [26.7, 183.0], [26.8, 184.0], [26.9, 184.0], [27.0, 184.0], [27.1, 185.0], [27.2, 185.0], [27.3, 185.0], [27.4, 186.0], [27.5, 186.0], [27.6, 186.0], [27.7, 187.0], [27.8, 187.0], [27.9, 187.0], [28.0, 188.0], [28.1, 189.0], [28.2, 189.0], [28.3, 190.0], [28.4, 190.0], [28.5, 190.0], [28.6, 190.0], [28.7, 190.0], [28.8, 191.0], [28.9, 191.0], [29.0, 191.0], [29.1, 192.0], [29.2, 193.0], [29.3, 193.0], [29.4, 193.0], [29.5, 194.0], [29.6, 194.0], [29.7, 194.0], [29.8, 194.0], [29.9, 195.0], [30.0, 195.0], [30.1, 195.0], [30.2, 195.0], [30.3, 196.0], [30.4, 196.0], [30.5, 196.0], [30.6, 196.0], [30.7, 197.0], [30.8, 197.0], [30.9, 197.0], [31.0, 198.0], [31.1, 198.0], [31.2, 198.0], [31.3, 199.0], [31.4, 200.0], [31.5, 200.0], [31.6, 200.0], [31.7, 201.0], [31.8, 201.0], [31.9, 201.0], [32.0, 201.0], [32.1, 202.0], [32.2, 202.0], [32.3, 202.0], [32.4, 203.0], [32.5, 203.0], [32.6, 203.0], [32.7, 203.0], [32.8, 204.0], [32.9, 204.0], [33.0, 205.0], [33.1, 205.0], [33.2, 205.0], [33.3, 206.0], [33.4, 206.0], [33.5, 207.0], [33.6, 207.0], [33.7, 207.0], [33.8, 208.0], [33.9, 208.0], [34.0, 208.0], [34.1, 209.0], [34.2, 209.0], [34.3, 209.0], [34.4, 209.0], [34.5, 210.0], [34.6, 210.0], [34.7, 210.0], [34.8, 211.0], [34.9, 212.0], [35.0, 212.0], [35.1, 212.0], [35.2, 212.0], [35.3, 213.0], [35.4, 213.0], [35.5, 213.0], [35.6, 214.0], [35.7, 214.0], [35.8, 214.0], [35.9, 215.0], [36.0, 215.0], [36.1, 215.0], [36.2, 216.0], [36.3, 216.0], [36.4, 217.0], [36.5, 217.0], [36.6, 217.0], [36.7, 218.0], [36.8, 218.0], [36.9, 218.0], [37.0, 218.0], [37.1, 219.0], [37.2, 219.0], [37.3, 219.0], [37.4, 220.0], [37.5, 220.0], [37.6, 220.0], [37.7, 220.0], [37.8, 221.0], [37.9, 221.0], [38.0, 221.0], [38.1, 221.0], [38.2, 222.0], [38.3, 222.0], [38.4, 223.0], [38.5, 223.0], [38.6, 224.0], [38.7, 224.0], [38.8, 224.0], [38.9, 225.0], [39.0, 225.0], [39.1, 225.0], [39.2, 225.0], [39.3, 226.0], [39.4, 226.0], [39.5, 226.0], [39.6, 227.0], [39.7, 227.0], [39.8, 228.0], [39.9, 228.0], [40.0, 228.0], [40.1, 229.0], [40.2, 229.0], [40.3, 229.0], [40.4, 230.0], [40.5, 230.0], [40.6, 230.0], [40.7, 230.0], [40.8, 231.0], [40.9, 231.0], [41.0, 231.0], [41.1, 232.0], [41.2, 232.0], [41.3, 232.0], [41.4, 233.0], [41.5, 233.0], [41.6, 233.0], [41.7, 234.0], [41.8, 234.0], [41.9, 234.0], [42.0, 235.0], [42.1, 235.0], [42.2, 235.0], [42.3, 236.0], [42.4, 236.0], [42.5, 236.0], [42.6, 236.0], [42.7, 237.0], [42.8, 237.0], [42.9, 237.0], [43.0, 238.0], [43.1, 238.0], [43.2, 238.0], [43.3, 239.0], [43.4, 239.0], [43.5, 239.0], [43.6, 240.0], [43.7, 240.0], [43.8, 240.0], [43.9, 241.0], [44.0, 241.0], [44.1, 241.0], [44.2, 242.0], [44.3, 242.0], [44.4, 242.0], [44.5, 243.0], [44.6, 243.0], [44.7, 243.0], [44.8, 244.0], [44.9, 244.0], [45.0, 245.0], [45.1, 245.0], [45.2, 246.0], [45.3, 246.0], [45.4, 246.0], [45.5, 247.0], [45.6, 247.0], [45.7, 248.0], [45.8, 248.0], [45.9, 248.0], [46.0, 249.0], [46.1, 249.0], [46.2, 250.0], [46.3, 250.0], [46.4, 250.0], [46.5, 251.0], [46.6, 251.0], [46.7, 252.0], [46.8, 252.0], [46.9, 252.0], [47.0, 253.0], [47.1, 253.0], [47.2, 253.0], [47.3, 254.0], [47.4, 254.0], [47.5, 254.0], [47.6, 255.0], [47.7, 255.0], [47.8, 256.0], [47.9, 256.0], [48.0, 256.0], [48.1, 257.0], [48.2, 257.0], [48.3, 257.0], [48.4, 258.0], [48.5, 258.0], [48.6, 258.0], [48.7, 259.0], [48.8, 259.0], [48.9, 259.0], [49.0, 259.0], [49.1, 260.0], [49.2, 260.0], [49.3, 260.0], [49.4, 260.0], [49.5, 261.0], [49.6, 261.0], [49.7, 261.0], [49.8, 262.0], [49.9, 262.0], [50.0, 262.0], [50.1, 263.0], [50.2, 263.0], [50.3, 264.0], [50.4, 264.0], [50.5, 264.0], [50.6, 265.0], [50.7, 265.0], [50.8, 265.0], [50.9, 266.0], [51.0, 266.0], [51.1, 266.0], [51.2, 266.0], [51.3, 267.0], [51.4, 267.0], [51.5, 267.0], [51.6, 268.0], [51.7, 268.0], [51.8, 268.0], [51.9, 269.0], [52.0, 269.0], [52.1, 269.0], [52.2, 269.0], [52.3, 270.0], [52.4, 270.0], [52.5, 271.0], [52.6, 271.0], [52.7, 271.0], [52.8, 272.0], [52.9, 272.0], [53.0, 272.0], [53.1, 273.0], [53.2, 273.0], [53.3, 273.0], [53.4, 274.0], [53.5, 274.0], [53.6, 274.0], [53.7, 274.0], [53.8, 275.0], [53.9, 275.0], [54.0, 275.0], [54.1, 275.0], [54.2, 276.0], [54.3, 276.0], [54.4, 276.0], [54.5, 277.0], [54.6, 277.0], [54.7, 277.0], [54.8, 278.0], [54.9, 278.0], [55.0, 278.0], [55.1, 279.0], [55.2, 279.0], [55.3, 279.0], [55.4, 280.0], [55.5, 280.0], [55.6, 280.0], [55.7, 281.0], [55.8, 281.0], [55.9, 281.0], [56.0, 282.0], [56.1, 282.0], [56.2, 282.0], [56.3, 282.0], [56.4, 282.0], [56.5, 283.0], [56.6, 283.0], [56.7, 283.0], [56.8, 283.0], [56.9, 283.0], [57.0, 284.0], [57.1, 284.0], [57.2, 285.0], [57.3, 285.0], [57.4, 286.0], [57.5, 286.0], [57.6, 286.0], [57.7, 287.0], [57.8, 287.0], [57.9, 288.0], [58.0, 288.0], [58.1, 289.0], [58.2, 289.0], [58.3, 290.0], [58.4, 290.0], [58.5, 290.0], [58.6, 291.0], [58.7, 291.0], [58.8, 291.0], [58.9, 292.0], [59.0, 292.0], [59.1, 292.0], [59.2, 292.0], [59.3, 293.0], [59.4, 293.0], [59.5, 293.0], [59.6, 294.0], [59.7, 294.0], [59.8, 295.0], [59.9, 295.0], [60.0, 296.0], [60.1, 296.0], [60.2, 296.0], [60.3, 297.0], [60.4, 297.0], [60.5, 297.0], [60.6, 298.0], [60.7, 298.0], [60.8, 299.0], [60.9, 299.0], [61.0, 299.0], [61.1, 299.0], [61.2, 300.0], [61.3, 300.0], [61.4, 301.0], [61.5, 301.0], [61.6, 301.0], [61.7, 302.0], [61.8, 302.0], [61.9, 302.0], [62.0, 303.0], [62.1, 303.0], [62.2, 304.0], [62.3, 304.0], [62.4, 304.0], [62.5, 305.0], [62.6, 305.0], [62.7, 305.0], [62.8, 306.0], [62.9, 306.0], [63.0, 306.0], [63.1, 307.0], [63.2, 307.0], [63.3, 307.0], [63.4, 307.0], [63.5, 308.0], [63.6, 308.0], [63.7, 308.0], [63.8, 309.0], [63.9, 310.0], [64.0, 310.0], [64.1, 310.0], [64.2, 311.0], [64.3, 311.0], [64.4, 312.0], [64.5, 312.0], [64.6, 312.0], [64.7, 313.0], [64.8, 313.0], [64.9, 314.0], [65.0, 314.0], [65.1, 314.0], [65.2, 315.0], [65.3, 315.0], [65.4, 316.0], [65.5, 316.0], [65.6, 317.0], [65.7, 317.0], [65.8, 318.0], [65.9, 318.0], [66.0, 318.0], [66.1, 319.0], [66.2, 319.0], [66.3, 320.0], [66.4, 320.0], [66.5, 320.0], [66.6, 320.0], [66.7, 321.0], [66.8, 321.0], [66.9, 321.0], [67.0, 322.0], [67.1, 322.0], [67.2, 322.0], [67.3, 323.0], [67.4, 323.0], [67.5, 324.0], [67.6, 324.0], [67.7, 325.0], [67.8, 326.0], [67.9, 326.0], [68.0, 327.0], [68.1, 328.0], [68.2, 328.0], [68.3, 329.0], [68.4, 329.0], [68.5, 330.0], [68.6, 330.0], [68.7, 331.0], [68.8, 331.0], [68.9, 331.0], [69.0, 332.0], [69.1, 333.0], [69.2, 333.0], [69.3, 333.0], [69.4, 334.0], [69.5, 335.0], [69.6, 335.0], [69.7, 335.0], [69.8, 337.0], [69.9, 337.0], [70.0, 337.0], [70.1, 338.0], [70.2, 339.0], [70.3, 339.0], [70.4, 339.0], [70.5, 340.0], [70.6, 341.0], [70.7, 341.0], [70.8, 342.0], [70.9, 342.0], [71.0, 342.0], [71.1, 343.0], [71.2, 343.0], [71.3, 344.0], [71.4, 344.0], [71.5, 344.0], [71.6, 345.0], [71.7, 346.0], [71.8, 346.0], [71.9, 347.0], [72.0, 347.0], [72.1, 347.0], [72.2, 348.0], [72.3, 349.0], [72.4, 349.0], [72.5, 350.0], [72.6, 351.0], [72.7, 352.0], [72.8, 353.0], [72.9, 353.0], [73.0, 354.0], [73.1, 355.0], [73.2, 355.0], [73.3, 356.0], [73.4, 356.0], [73.5, 356.0], [73.6, 357.0], [73.7, 357.0], [73.8, 358.0], [73.9, 358.0], [74.0, 359.0], [74.1, 359.0], [74.2, 360.0], [74.3, 360.0], [74.4, 361.0], [74.5, 362.0], [74.6, 362.0], [74.7, 363.0], [74.8, 363.0], [74.9, 364.0], [75.0, 364.0], [75.1, 365.0], [75.2, 365.0], [75.3, 366.0], [75.4, 366.0], [75.5, 367.0], [75.6, 368.0], [75.7, 368.0], [75.8, 368.0], [75.9, 369.0], [76.0, 370.0], [76.1, 370.0], [76.2, 371.0], [76.3, 371.0], [76.4, 372.0], [76.5, 372.0], [76.6, 373.0], [76.7, 373.0], [76.8, 374.0], [76.9, 374.0], [77.0, 375.0], [77.1, 376.0], [77.2, 376.0], [77.3, 377.0], [77.4, 378.0], [77.5, 379.0], [77.6, 379.0], [77.7, 380.0], [77.8, 380.0], [77.9, 381.0], [78.0, 382.0], [78.1, 382.0], [78.2, 383.0], [78.3, 384.0], [78.4, 385.0], [78.5, 386.0], [78.6, 386.0], [78.7, 387.0], [78.8, 388.0], [78.9, 389.0], [79.0, 390.0], [79.1, 391.0], [79.2, 391.0], [79.3, 392.0], [79.4, 393.0], [79.5, 393.0], [79.6, 394.0], [79.7, 395.0], [79.8, 396.0], [79.9, 397.0], [80.0, 397.0], [80.1, 398.0], [80.2, 399.0], [80.3, 399.0], [80.4, 400.0], [80.5, 401.0], [80.6, 401.0], [80.7, 402.0], [80.8, 403.0], [80.9, 404.0], [81.0, 404.0], [81.1, 405.0], [81.2, 405.0], [81.3, 406.0], [81.4, 407.0], [81.5, 408.0], [81.6, 408.0], [81.7, 409.0], [81.8, 410.0], [81.9, 411.0], [82.0, 412.0], [82.1, 413.0], [82.2, 414.0], [82.3, 414.0], [82.4, 416.0], [82.5, 416.0], [82.6, 417.0], [82.7, 418.0], [82.8, 418.0], [82.9, 418.0], [83.0, 419.0], [83.1, 420.0], [83.2, 421.0], [83.3, 422.0], [83.4, 422.0], [83.5, 423.0], [83.6, 424.0], [83.7, 425.0], [83.8, 427.0], [83.9, 429.0], [84.0, 430.0], [84.1, 431.0], [84.2, 432.0], [84.3, 434.0], [84.4, 434.0], [84.5, 435.0], [84.6, 438.0], [84.7, 439.0], [84.8, 440.0], [84.9, 441.0], [85.0, 442.0], [85.1, 443.0], [85.2, 445.0], [85.3, 445.0], [85.4, 446.0], [85.5, 447.0], [85.6, 449.0], [85.7, 450.0], [85.8, 451.0], [85.9, 452.0], [86.0, 453.0], [86.1, 454.0], [86.2, 455.0], [86.3, 456.0], [86.4, 457.0], [86.5, 458.0], [86.6, 459.0], [86.7, 460.0], [86.8, 461.0], [86.9, 462.0], [87.0, 463.0], [87.1, 464.0], [87.2, 465.0], [87.3, 466.0], [87.4, 467.0], [87.5, 468.0], [87.6, 470.0], [87.7, 471.0], [87.8, 473.0], [87.9, 474.0], [88.0, 475.0], [88.1, 477.0], [88.2, 479.0], [88.3, 481.0], [88.4, 482.0], [88.5, 485.0], [88.6, 487.0], [88.7, 488.0], [88.8, 490.0], [88.9, 492.0], [89.0, 493.0], [89.1, 494.0], [89.2, 495.0], [89.3, 498.0], [89.4, 498.0], [89.5, 500.0], [89.6, 502.0], [89.7, 504.0], [89.8, 505.0], [89.9, 507.0], [90.0, 508.0], [90.1, 511.0], [90.2, 514.0], [90.3, 516.0], [90.4, 518.0], [90.5, 520.0], [90.6, 523.0], [90.7, 524.0], [90.8, 526.0], [90.9, 528.0], [91.0, 529.0], [91.1, 531.0], [91.2, 534.0], [91.3, 534.0], [91.4, 538.0], [91.5, 540.0], [91.6, 542.0], [91.7, 545.0], [91.8, 548.0], [91.9, 549.0], [92.0, 552.0], [92.1, 554.0], [92.2, 556.0], [92.3, 558.0], [92.4, 560.0], [92.5, 561.0], [92.6, 565.0], [92.7, 567.0], [92.8, 570.0], [92.9, 572.0], [93.0, 574.0], [93.1, 578.0], [93.2, 583.0], [93.3, 584.0], [93.4, 587.0], [93.5, 595.0], [93.6, 598.0], [93.7, 604.0], [93.8, 610.0], [93.9, 615.0], [94.0, 621.0], [94.1, 628.0], [94.2, 637.0], [94.3, 644.0], [94.4, 651.0], [94.5, 654.0], [94.6, 661.0], [94.7, 672.0], [94.8, 683.0], [94.9, 690.0], [95.0, 698.0], [95.1, 724.0], [95.2, 738.0], [95.3, 746.0], [95.4, 759.0], [95.5, 774.0], [95.6, 786.0], [95.7, 797.0], [95.8, 808.0], [95.9, 816.0], [96.0, 830.0], [96.1, 841.0], [96.2, 848.0], [96.3, 859.0], [96.4, 868.0], [96.5, 880.0], [96.6, 894.0], [96.7, 913.0], [96.8, 936.0], [96.9, 948.0], [97.0, 969.0], [97.1, 978.0], [97.2, 988.0], [97.3, 1014.0], [97.4, 1024.0], [97.5, 1049.0], [97.6, 1062.0], [97.7, 1088.0], [97.8, 1097.0], [97.9, 1169.0], [98.0, 1200.0], [98.1, 1266.0], [98.2, 1322.0], [98.3, 1356.0], [98.4, 1367.0], [98.5, 1379.0], [98.6, 1401.0], [98.7, 1439.0], [98.8, 1459.0], [98.9, 1496.0], [99.0, 1514.0], [99.1, 1522.0], [99.2, 1541.0], [99.3, 1546.0], [99.4, 1594.0], [99.5, 1619.0], [99.6, 1648.0], [99.7, 1659.0], [99.8, 1672.0], [99.9, 1707.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 8.0, "minX": 0.0, "maxY": 1896.0, "series": [{"data": [[0.0, 358.0], [600.0, 87.0], [700.0, 45.0], [200.0, 1896.0], [800.0, 57.0], [900.0, 40.0], [1000.0, 38.0], [1100.0, 10.0], [300.0, 1219.0], [1200.0, 11.0], [1300.0, 26.0], [1400.0, 22.0], [1500.0, 33.0], [400.0, 582.0], [100.0, 1636.0], [1600.0, 28.0], [1700.0, 8.0], [500.0, 266.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1700.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 68.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5696.0, "series": [{"data": [[0.0, 5696.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 598.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 68.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 39.790094339622634, "minX": 1.79846232E12, "maxY": 60.0, "series": [{"data": [[1.79846244E12, 59.3050847457627], [1.79846232E12, 39.790094339622634], [1.79846238E12, 60.0]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846244E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 64.5, "minX": 3.0, "maxY": 1628.0, "series": [{"data": [[3.0, 1575.3333333333333], [5.0, 760.8], [6.0, 1628.0], [8.0, 91.25], [9.0, 64.5], [10.0, 1163.0], [11.0, 89.0], [12.0, 262.5], [13.0, 702.375], [14.0, 143.0], [15.0, 896.25], [16.0, 338.875], [17.0, 348.83333333333337], [18.0, 881.5], [19.0, 107.125], [20.0, 136.66666666666666], [21.0, 144.28571428571428], [22.0, 103.75], [23.0, 903.5], [24.0, 603.0], [25.0, 302.4], [26.0, 85.62499999999999], [27.0, 413.20000000000005], [28.0, 348.5], [29.0, 286.1111111111111], [30.0, 113.5], [31.0, 401.0], [32.0, 389.8], [33.0, 180.54545454545453], [34.0, 126.49999999999999], [35.0, 546.0909090909091], [36.0, 361.375], [37.0, 312.9230769230769], [38.0, 160.08333333333334], [39.0, 141.0], [40.0, 130.85714285714286], [41.0, 612.8571428571429], [42.0, 379.25000000000006], [43.0, 148.07142857142856], [44.0, 151.875], [45.0, 215.125], [46.0, 632.4166666666666], [47.0, 335.2], [48.0, 334.09090909090907], [49.0, 176.0], [50.0, 182.72727272727272], [51.0, 1114.25], [52.0, 594.0], [53.0, 633.4], [54.0, 1239.0], [55.0, 1077.2], [56.0, 980.6666666666666], [57.0, 1472.6], [58.0, 1479.9230769230771], [59.0, 1268.3], [60.0, 299.9991569718426]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[58.38242690977696, 312.80540710468375]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 60.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 946.9333333333333, "minX": 1.79846232E12, "maxY": 1587425.3333333333, "series": [{"data": [[1.79846244E12, 1136900.9166666667], [1.79846232E12, 194528.23333333334], [1.79846238E12, 1587425.3333333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79846244E12, 5534.2], [1.79846232E12, 946.9333333333333], [1.79846238E12, 7727.333333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846244E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 284.60289017341097, "minX": 1.79846232E12, "maxY": 348.4075867635186, "series": [{"data": [[1.79846244E12, 348.4075867635186], [1.79846232E12, 334.87735849056594], [1.79846238E12, 284.60289017341097]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846244E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 259.9080924855496, "minX": 1.79846232E12, "maxY": 320.68396226415115, "series": [{"data": [[1.79846244E12, 320.5326876513319], [1.79846232E12, 320.68396226415115], [1.79846238E12, 259.9080924855496]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846244E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.12994350282485886, "minX": 1.79846232E12, "maxY": 9.379716981132077, "series": [{"data": [[1.79846244E12, 0.12994350282485886], [1.79846232E12, 9.379716981132077], [1.79846238E12, 3.1679190751445074]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846244E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 36.0, "minX": 1.79846232E12, "maxY": 1782.0, "series": [{"data": [[1.79846244E12, 1782.0], [1.79846232E12, 1659.0], [1.79846238E12, 1102.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79846244E12, 53.0], [1.79846232E12, 40.0], [1.79846238E12, 36.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79846244E12, 538.0], [1.79846232E12, 1013.5], [1.79846238E12, 474.9000000000001]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79846244E12, 1643.2600000000002], [1.79846232E12, 1607.25], [1.79846238E12, 937.1699999999996]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79846244E12, 281.0], [1.79846232E12, 177.5], [1.79846238E12, 257.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79846244E12, 907.0499999999997], [1.79846232E12, 1495.5], [1.79846238E12, 578.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846244E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 82.5, "minX": 3.0, "maxY": 1660.0, "series": [{"data": [[32.0, 110.0], [33.0, 456.0], [34.0, 205.0], [36.0, 397.5], [37.0, 1660.0], [40.0, 236.5], [41.0, 1100.0], [42.0, 300.0], [44.0, 396.5], [46.0, 590.0], [47.0, 446.5], [3.0, 256.0], [48.0, 316.0], [49.0, 219.0], [51.0, 286.0], [50.0, 278.0], [52.0, 273.0], [53.0, 166.0], [54.0, 275.0], [55.0, 370.5], [56.0, 243.0], [57.0, 322.0], [59.0, 268.0], [58.0, 262.0], [60.0, 275.0], [61.0, 215.0], [62.0, 251.0], [63.0, 224.0], [67.0, 394.5], [66.0, 260.0], [65.0, 298.5], [64.0, 208.0], [69.0, 195.0], [71.0, 170.0], [70.0, 242.0], [68.0, 216.0], [77.0, 255.0], [10.0, 82.5], [13.0, 351.0], [17.0, 113.0], [18.0, 191.0], [20.0, 1058.0], [26.0, 106.0], [27.0, 107.0], [28.0, 626.0], [30.0, 138.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 77.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 81.0, "minX": 3.0, "maxY": 1638.0, "series": [{"data": [[32.0, 101.0], [33.0, 439.0], [34.0, 193.0], [36.0, 379.5], [37.0, 1638.0], [40.0, 205.5], [41.0, 1078.0], [42.0, 287.5], [44.0, 351.0], [46.0, 378.0], [47.0, 385.5], [3.0, 255.0], [48.0, 308.5], [49.0, 199.0], [51.0, 264.0], [50.0, 228.0], [52.0, 262.0], [53.0, 154.5], [54.0, 253.0], [55.0, 353.0], [56.0, 224.0], [57.0, 278.0], [59.0, 243.5], [58.0, 230.5], [60.0, 255.0], [61.0, 196.0], [62.0, 231.0], [63.0, 215.0], [67.0, 379.5], [66.0, 240.0], [65.0, 268.0], [64.0, 182.0], [69.0, 178.0], [71.0, 151.0], [70.0, 225.5], [68.0, 178.0], [77.0, 236.0], [10.0, 81.0], [13.0, 296.5], [17.0, 112.0], [18.0, 174.0], [20.0, 986.5], [26.0, 98.5], [27.0, 102.0], [28.0, 581.5], [30.0, 116.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 77.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 7.466666666666667, "minX": 1.79846232E12, "maxY": 57.63333333333333, "series": [{"data": [[1.79846244E12, 40.93333333333333], [1.79846232E12, 7.466666666666667], [1.79846238E12, 57.63333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846244E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 7.066666666666666, "minX": 1.79846232E12, "maxY": 57.666666666666664, "series": [{"data": [[1.79846244E12, 41.3], [1.79846232E12, 7.066666666666666], [1.79846238E12, 57.666666666666664]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846244E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 7.066666666666666, "minX": 1.79846232E12, "maxY": 57.666666666666664, "series": [{"data": [[1.79846244E12, 41.3], [1.79846232E12, 7.066666666666666], [1.79846238E12, 57.666666666666664]], "isOverall": false, "label": "GET Login Page-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846244E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 7.066666666666666, "minX": 1.79846232E12, "maxY": 57.666666666666664, "series": [{"data": [[1.79846244E12, 41.3], [1.79846232E12, 7.066666666666666], [1.79846238E12, 57.666666666666664]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846244E12, "title": "Total Transactions Per Second"}},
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

