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
        data: {"result": {"minY": 36.0, "minX": 0.0, "maxY": 3878.0, "series": [{"data": [[0.0, 36.0], [0.1, 39.0], [0.2, 42.0], [0.3, 42.0], [0.4, 45.0], [0.5, 47.0], [0.6, 48.0], [0.7, 49.0], [0.8, 49.0], [0.9, 50.0], [1.0, 51.0], [1.1, 51.0], [1.2, 52.0], [1.3, 52.0], [1.4, 53.0], [1.5, 53.0], [1.6, 54.0], [1.7, 54.0], [1.8, 55.0], [1.9, 55.0], [2.0, 56.0], [2.1, 56.0], [2.2, 57.0], [2.3, 57.0], [2.4, 57.0], [2.5, 58.0], [2.6, 58.0], [2.7, 59.0], [2.8, 59.0], [2.9, 60.0], [3.0, 60.0], [3.1, 60.0], [3.2, 61.0], [3.3, 61.0], [3.4, 62.0], [3.5, 62.0], [3.6, 63.0], [3.7, 63.0], [3.8, 64.0], [3.9, 64.0], [4.0, 64.0], [4.1, 65.0], [4.2, 66.0], [4.3, 66.0], [4.4, 66.0], [4.5, 66.0], [4.6, 67.0], [4.7, 67.0], [4.8, 68.0], [4.9, 68.0], [5.0, 69.0], [5.1, 69.0], [5.2, 70.0], [5.3, 70.0], [5.4, 70.0], [5.5, 71.0], [5.6, 71.0], [5.7, 72.0], [5.8, 72.0], [5.9, 72.0], [6.0, 72.0], [6.1, 73.0], [6.2, 73.0], [6.3, 74.0], [6.4, 74.0], [6.5, 75.0], [6.6, 75.0], [6.7, 75.0], [6.8, 75.0], [6.9, 76.0], [7.0, 76.0], [7.1, 76.0], [7.2, 77.0], [7.3, 77.0], [7.4, 77.0], [7.5, 77.0], [7.6, 78.0], [7.7, 78.0], [7.8, 78.0], [7.9, 79.0], [8.0, 79.0], [8.1, 79.0], [8.2, 80.0], [8.3, 80.0], [8.4, 80.0], [8.5, 81.0], [8.6, 81.0], [8.7, 81.0], [8.8, 82.0], [8.9, 82.0], [9.0, 82.0], [9.1, 83.0], [9.2, 83.0], [9.3, 83.0], [9.4, 83.0], [9.5, 84.0], [9.6, 84.0], [9.7, 84.0], [9.8, 84.0], [9.9, 84.0], [10.0, 85.0], [10.1, 85.0], [10.2, 85.0], [10.3, 86.0], [10.4, 86.0], [10.5, 86.0], [10.6, 86.0], [10.7, 87.0], [10.8, 87.0], [10.9, 87.0], [11.0, 87.0], [11.1, 88.0], [11.2, 88.0], [11.3, 89.0], [11.4, 89.0], [11.5, 89.0], [11.6, 89.0], [11.7, 90.0], [11.8, 90.0], [11.9, 91.0], [12.0, 91.0], [12.1, 91.0], [12.2, 92.0], [12.3, 92.0], [12.4, 92.0], [12.5, 92.0], [12.6, 92.0], [12.7, 93.0], [12.8, 93.0], [12.9, 93.0], [13.0, 94.0], [13.1, 94.0], [13.2, 94.0], [13.3, 94.0], [13.4, 94.0], [13.5, 95.0], [13.6, 95.0], [13.7, 95.0], [13.8, 95.0], [13.9, 95.0], [14.0, 96.0], [14.1, 96.0], [14.2, 96.0], [14.3, 97.0], [14.4, 97.0], [14.5, 97.0], [14.6, 98.0], [14.7, 98.0], [14.8, 98.0], [14.9, 98.0], [15.0, 98.0], [15.1, 99.0], [15.2, 99.0], [15.3, 100.0], [15.4, 100.0], [15.5, 100.0], [15.6, 100.0], [15.7, 101.0], [15.8, 101.0], [15.9, 102.0], [16.0, 102.0], [16.1, 102.0], [16.2, 102.0], [16.3, 103.0], [16.4, 103.0], [16.5, 103.0], [16.6, 104.0], [16.7, 104.0], [16.8, 104.0], [16.9, 104.0], [17.0, 105.0], [17.1, 105.0], [17.2, 105.0], [17.3, 105.0], [17.4, 106.0], [17.5, 106.0], [17.6, 106.0], [17.7, 106.0], [17.8, 107.0], [17.9, 107.0], [18.0, 107.0], [18.1, 107.0], [18.2, 108.0], [18.3, 108.0], [18.4, 108.0], [18.5, 108.0], [18.6, 109.0], [18.7, 109.0], [18.8, 109.0], [18.9, 110.0], [19.0, 110.0], [19.1, 110.0], [19.2, 111.0], [19.3, 111.0], [19.4, 112.0], [19.5, 112.0], [19.6, 113.0], [19.7, 113.0], [19.8, 114.0], [19.9, 114.0], [20.0, 115.0], [20.1, 115.0], [20.2, 115.0], [20.3, 115.0], [20.4, 115.0], [20.5, 116.0], [20.6, 116.0], [20.7, 116.0], [20.8, 116.0], [20.9, 117.0], [21.0, 117.0], [21.1, 117.0], [21.2, 117.0], [21.3, 118.0], [21.4, 118.0], [21.5, 118.0], [21.6, 119.0], [21.7, 119.0], [21.8, 119.0], [21.9, 119.0], [22.0, 120.0], [22.1, 120.0], [22.2, 120.0], [22.3, 120.0], [22.4, 121.0], [22.5, 121.0], [22.6, 121.0], [22.7, 121.0], [22.8, 122.0], [22.9, 122.0], [23.0, 123.0], [23.1, 123.0], [23.2, 123.0], [23.3, 124.0], [23.4, 124.0], [23.5, 124.0], [23.6, 124.0], [23.7, 125.0], [23.8, 125.0], [23.9, 125.0], [24.0, 125.0], [24.1, 126.0], [24.2, 126.0], [24.3, 126.0], [24.4, 127.0], [24.5, 127.0], [24.6, 127.0], [24.7, 127.0], [24.8, 128.0], [24.9, 128.0], [25.0, 128.0], [25.1, 128.0], [25.2, 128.0], [25.3, 129.0], [25.4, 129.0], [25.5, 129.0], [25.6, 130.0], [25.7, 130.0], [25.8, 130.0], [25.9, 131.0], [26.0, 131.0], [26.1, 131.0], [26.2, 132.0], [26.3, 132.0], [26.4, 132.0], [26.5, 132.0], [26.6, 132.0], [26.7, 133.0], [26.8, 133.0], [26.9, 134.0], [27.0, 134.0], [27.1, 134.0], [27.2, 135.0], [27.3, 135.0], [27.4, 135.0], [27.5, 135.0], [27.6, 136.0], [27.7, 136.0], [27.8, 136.0], [27.9, 137.0], [28.0, 137.0], [28.1, 137.0], [28.2, 138.0], [28.3, 138.0], [28.4, 138.0], [28.5, 138.0], [28.6, 139.0], [28.7, 139.0], [28.8, 139.0], [28.9, 140.0], [29.0, 140.0], [29.1, 141.0], [29.2, 141.0], [29.3, 141.0], [29.4, 141.0], [29.5, 142.0], [29.6, 142.0], [29.7, 142.0], [29.8, 142.0], [29.9, 143.0], [30.0, 143.0], [30.1, 143.0], [30.2, 143.0], [30.3, 144.0], [30.4, 144.0], [30.5, 144.0], [30.6, 144.0], [30.7, 144.0], [30.8, 145.0], [30.9, 145.0], [31.0, 145.0], [31.1, 146.0], [31.2, 146.0], [31.3, 146.0], [31.4, 147.0], [31.5, 147.0], [31.6, 147.0], [31.7, 148.0], [31.8, 148.0], [31.9, 148.0], [32.0, 148.0], [32.1, 149.0], [32.2, 149.0], [32.3, 149.0], [32.4, 149.0], [32.5, 150.0], [32.6, 150.0], [32.7, 150.0], [32.8, 150.0], [32.9, 150.0], [33.0, 151.0], [33.1, 151.0], [33.2, 151.0], [33.3, 151.0], [33.4, 152.0], [33.5, 152.0], [33.6, 152.0], [33.7, 152.0], [33.8, 153.0], [33.9, 153.0], [34.0, 153.0], [34.1, 153.0], [34.2, 154.0], [34.3, 154.0], [34.4, 154.0], [34.5, 154.0], [34.6, 155.0], [34.7, 155.0], [34.8, 155.0], [34.9, 156.0], [35.0, 156.0], [35.1, 156.0], [35.2, 157.0], [35.3, 157.0], [35.4, 157.0], [35.5, 157.0], [35.6, 157.0], [35.7, 158.0], [35.8, 158.0], [35.9, 158.0], [36.0, 158.0], [36.1, 159.0], [36.2, 159.0], [36.3, 159.0], [36.4, 160.0], [36.5, 160.0], [36.6, 160.0], [36.7, 161.0], [36.8, 161.0], [36.9, 161.0], [37.0, 162.0], [37.1, 162.0], [37.2, 162.0], [37.3, 163.0], [37.4, 163.0], [37.5, 163.0], [37.6, 164.0], [37.7, 164.0], [37.8, 164.0], [37.9, 164.0], [38.0, 165.0], [38.1, 165.0], [38.2, 165.0], [38.3, 166.0], [38.4, 166.0], [38.5, 166.0], [38.6, 166.0], [38.7, 167.0], [38.8, 167.0], [38.9, 167.0], [39.0, 167.0], [39.1, 168.0], [39.2, 168.0], [39.3, 168.0], [39.4, 169.0], [39.5, 169.0], [39.6, 170.0], [39.7, 170.0], [39.8, 170.0], [39.9, 170.0], [40.0, 171.0], [40.1, 171.0], [40.2, 171.0], [40.3, 172.0], [40.4, 172.0], [40.5, 172.0], [40.6, 172.0], [40.7, 173.0], [40.8, 173.0], [40.9, 173.0], [41.0, 173.0], [41.1, 174.0], [41.2, 174.0], [41.3, 174.0], [41.4, 175.0], [41.5, 175.0], [41.6, 175.0], [41.7, 175.0], [41.8, 176.0], [41.9, 176.0], [42.0, 176.0], [42.1, 177.0], [42.2, 177.0], [42.3, 177.0], [42.4, 178.0], [42.5, 178.0], [42.6, 178.0], [42.7, 179.0], [42.8, 179.0], [42.9, 179.0], [43.0, 180.0], [43.1, 180.0], [43.2, 180.0], [43.3, 180.0], [43.4, 181.0], [43.5, 181.0], [43.6, 182.0], [43.7, 182.0], [43.8, 182.0], [43.9, 183.0], [44.0, 183.0], [44.1, 183.0], [44.2, 184.0], [44.3, 184.0], [44.4, 184.0], [44.5, 185.0], [44.6, 185.0], [44.7, 185.0], [44.8, 185.0], [44.9, 186.0], [45.0, 186.0], [45.1, 186.0], [45.2, 187.0], [45.3, 187.0], [45.4, 188.0], [45.5, 188.0], [45.6, 188.0], [45.7, 189.0], [45.8, 189.0], [45.9, 190.0], [46.0, 190.0], [46.1, 190.0], [46.2, 190.0], [46.3, 190.0], [46.4, 191.0], [46.5, 191.0], [46.6, 191.0], [46.7, 191.0], [46.8, 192.0], [46.9, 192.0], [47.0, 192.0], [47.1, 192.0], [47.2, 193.0], [47.3, 194.0], [47.4, 194.0], [47.5, 194.0], [47.6, 194.0], [47.7, 195.0], [47.8, 195.0], [47.9, 195.0], [48.0, 196.0], [48.1, 196.0], [48.2, 196.0], [48.3, 196.0], [48.4, 197.0], [48.5, 197.0], [48.6, 197.0], [48.7, 198.0], [48.8, 198.0], [48.9, 198.0], [49.0, 198.0], [49.1, 198.0], [49.2, 199.0], [49.3, 199.0], [49.4, 199.0], [49.5, 200.0], [49.6, 200.0], [49.7, 201.0], [49.8, 201.0], [49.9, 201.0], [50.0, 201.0], [50.1, 202.0], [50.2, 202.0], [50.3, 203.0], [50.4, 203.0], [50.5, 203.0], [50.6, 203.0], [50.7, 204.0], [50.8, 204.0], [50.9, 204.0], [51.0, 205.0], [51.1, 205.0], [51.2, 205.0], [51.3, 206.0], [51.4, 206.0], [51.5, 207.0], [51.6, 207.0], [51.7, 207.0], [51.8, 208.0], [51.9, 208.0], [52.0, 208.0], [52.1, 209.0], [52.2, 209.0], [52.3, 209.0], [52.4, 210.0], [52.5, 210.0], [52.6, 210.0], [52.7, 210.0], [52.8, 211.0], [52.9, 211.0], [53.0, 211.0], [53.1, 211.0], [53.2, 212.0], [53.3, 212.0], [53.4, 212.0], [53.5, 213.0], [53.6, 213.0], [53.7, 213.0], [53.8, 214.0], [53.9, 214.0], [54.0, 214.0], [54.1, 214.0], [54.2, 215.0], [54.3, 215.0], [54.4, 215.0], [54.5, 215.0], [54.6, 216.0], [54.7, 216.0], [54.8, 216.0], [54.9, 216.0], [55.0, 217.0], [55.1, 217.0], [55.2, 217.0], [55.3, 218.0], [55.4, 218.0], [55.5, 218.0], [55.6, 219.0], [55.7, 219.0], [55.8, 220.0], [55.9, 220.0], [56.0, 220.0], [56.1, 220.0], [56.2, 220.0], [56.3, 221.0], [56.4, 221.0], [56.5, 222.0], [56.6, 222.0], [56.7, 222.0], [56.8, 222.0], [56.9, 223.0], [57.0, 223.0], [57.1, 223.0], [57.2, 224.0], [57.3, 224.0], [57.4, 224.0], [57.5, 224.0], [57.6, 225.0], [57.7, 225.0], [57.8, 226.0], [57.9, 226.0], [58.0, 226.0], [58.1, 226.0], [58.2, 227.0], [58.3, 227.0], [58.4, 227.0], [58.5, 228.0], [58.6, 228.0], [58.7, 228.0], [58.8, 229.0], [58.9, 230.0], [59.0, 230.0], [59.1, 230.0], [59.2, 231.0], [59.3, 231.0], [59.4, 232.0], [59.5, 232.0], [59.6, 233.0], [59.7, 233.0], [59.8, 233.0], [59.9, 234.0], [60.0, 234.0], [60.1, 235.0], [60.2, 235.0], [60.3, 235.0], [60.4, 236.0], [60.5, 236.0], [60.6, 237.0], [60.7, 237.0], [60.8, 238.0], [60.9, 238.0], [61.0, 238.0], [61.1, 239.0], [61.2, 239.0], [61.3, 240.0], [61.4, 240.0], [61.5, 240.0], [61.6, 241.0], [61.7, 241.0], [61.8, 241.0], [61.9, 242.0], [62.0, 242.0], [62.1, 243.0], [62.2, 243.0], [62.3, 244.0], [62.4, 244.0], [62.5, 244.0], [62.6, 245.0], [62.7, 246.0], [62.8, 246.0], [62.9, 246.0], [63.0, 247.0], [63.1, 247.0], [63.2, 248.0], [63.3, 248.0], [63.4, 248.0], [63.5, 249.0], [63.6, 249.0], [63.7, 250.0], [63.8, 250.0], [63.9, 251.0], [64.0, 251.0], [64.1, 252.0], [64.2, 253.0], [64.3, 253.0], [64.4, 254.0], [64.5, 254.0], [64.6, 254.0], [64.7, 255.0], [64.8, 255.0], [64.9, 255.0], [65.0, 256.0], [65.1, 256.0], [65.2, 256.0], [65.3, 257.0], [65.4, 257.0], [65.5, 258.0], [65.6, 258.0], [65.7, 259.0], [65.8, 259.0], [65.9, 259.0], [66.0, 260.0], [66.1, 260.0], [66.2, 260.0], [66.3, 261.0], [66.4, 261.0], [66.5, 261.0], [66.6, 262.0], [66.7, 263.0], [66.8, 263.0], [66.9, 264.0], [67.0, 264.0], [67.1, 265.0], [67.2, 265.0], [67.3, 266.0], [67.4, 266.0], [67.5, 267.0], [67.6, 268.0], [67.7, 269.0], [67.8, 269.0], [67.9, 270.0], [68.0, 270.0], [68.1, 271.0], [68.2, 271.0], [68.3, 271.0], [68.4, 271.0], [68.5, 272.0], [68.6, 273.0], [68.7, 273.0], [68.8, 273.0], [68.9, 274.0], [69.0, 275.0], [69.1, 275.0], [69.2, 276.0], [69.3, 276.0], [69.4, 276.0], [69.5, 277.0], [69.6, 277.0], [69.7, 278.0], [69.8, 279.0], [69.9, 279.0], [70.0, 280.0], [70.1, 280.0], [70.2, 281.0], [70.3, 281.0], [70.4, 282.0], [70.5, 283.0], [70.6, 283.0], [70.7, 284.0], [70.8, 285.0], [70.9, 286.0], [71.0, 286.0], [71.1, 287.0], [71.2, 288.0], [71.3, 288.0], [71.4, 288.0], [71.5, 289.0], [71.6, 290.0], [71.7, 290.0], [71.8, 290.0], [71.9, 291.0], [72.0, 292.0], [72.1, 293.0], [72.2, 293.0], [72.3, 294.0], [72.4, 295.0], [72.5, 296.0], [72.6, 296.0], [72.7, 297.0], [72.8, 297.0], [72.9, 298.0], [73.0, 299.0], [73.1, 300.0], [73.2, 301.0], [73.3, 302.0], [73.4, 302.0], [73.5, 304.0], [73.6, 305.0], [73.7, 306.0], [73.8, 306.0], [73.9, 308.0], [74.0, 309.0], [74.1, 310.0], [74.2, 311.0], [74.3, 312.0], [74.4, 312.0], [74.5, 313.0], [74.6, 314.0], [74.7, 314.0], [74.8, 315.0], [74.9, 316.0], [75.0, 316.0], [75.1, 317.0], [75.2, 317.0], [75.3, 318.0], [75.4, 319.0], [75.5, 320.0], [75.6, 321.0], [75.7, 321.0], [75.8, 323.0], [75.9, 323.0], [76.0, 325.0], [76.1, 326.0], [76.2, 327.0], [76.3, 328.0], [76.4, 329.0], [76.5, 329.0], [76.6, 330.0], [76.7, 331.0], [76.8, 333.0], [76.9, 334.0], [77.0, 334.0], [77.1, 335.0], [77.2, 335.0], [77.3, 336.0], [77.4, 337.0], [77.5, 338.0], [77.6, 340.0], [77.7, 341.0], [77.8, 342.0], [77.9, 342.0], [78.0, 343.0], [78.1, 344.0], [78.2, 345.0], [78.3, 346.0], [78.4, 346.0], [78.5, 347.0], [78.6, 348.0], [78.7, 349.0], [78.8, 350.0], [78.9, 351.0], [79.0, 351.0], [79.1, 352.0], [79.2, 353.0], [79.3, 353.0], [79.4, 354.0], [79.5, 355.0], [79.6, 357.0], [79.7, 359.0], [79.8, 360.0], [79.9, 360.0], [80.0, 361.0], [80.1, 363.0], [80.2, 364.0], [80.3, 366.0], [80.4, 367.0], [80.5, 368.0], [80.6, 370.0], [80.7, 370.0], [80.8, 371.0], [80.9, 373.0], [81.0, 374.0], [81.1, 375.0], [81.2, 377.0], [81.3, 378.0], [81.4, 379.0], [81.5, 382.0], [81.6, 383.0], [81.7, 384.0], [81.8, 386.0], [81.9, 387.0], [82.0, 388.0], [82.1, 390.0], [82.2, 391.0], [82.3, 393.0], [82.4, 394.0], [82.5, 395.0], [82.6, 396.0], [82.7, 399.0], [82.8, 400.0], [82.9, 402.0], [83.0, 404.0], [83.1, 405.0], [83.2, 407.0], [83.3, 407.0], [83.4, 409.0], [83.5, 411.0], [83.6, 411.0], [83.7, 412.0], [83.8, 414.0], [83.9, 414.0], [84.0, 415.0], [84.1, 418.0], [84.2, 420.0], [84.3, 420.0], [84.4, 422.0], [84.5, 424.0], [84.6, 429.0], [84.7, 431.0], [84.8, 432.0], [84.9, 433.0], [85.0, 436.0], [85.1, 438.0], [85.2, 440.0], [85.3, 443.0], [85.4, 445.0], [85.5, 447.0], [85.6, 450.0], [85.7, 450.0], [85.8, 452.0], [85.9, 455.0], [86.0, 458.0], [86.1, 460.0], [86.2, 464.0], [86.3, 466.0], [86.4, 469.0], [86.5, 472.0], [86.6, 475.0], [86.7, 479.0], [86.8, 482.0], [86.9, 488.0], [87.0, 491.0], [87.1, 495.0], [87.2, 496.0], [87.3, 498.0], [87.4, 503.0], [87.5, 506.0], [87.6, 513.0], [87.7, 516.0], [87.8, 522.0], [87.9, 527.0], [88.0, 531.0], [88.1, 537.0], [88.2, 543.0], [88.3, 545.0], [88.4, 547.0], [88.5, 552.0], [88.6, 557.0], [88.7, 560.0], [88.8, 563.0], [88.9, 568.0], [89.0, 571.0], [89.1, 575.0], [89.2, 582.0], [89.3, 584.0], [89.4, 590.0], [89.5, 595.0], [89.6, 597.0], [89.7, 600.0], [89.8, 604.0], [89.9, 607.0], [90.0, 611.0], [90.1, 616.0], [90.2, 622.0], [90.3, 626.0], [90.4, 628.0], [90.5, 634.0], [90.6, 642.0], [90.7, 645.0], [90.8, 649.0], [90.9, 652.0], [91.0, 662.0], [91.1, 666.0], [91.2, 672.0], [91.3, 674.0], [91.4, 676.0], [91.5, 683.0], [91.6, 686.0], [91.7, 691.0], [91.8, 693.0], [91.9, 698.0], [92.0, 702.0], [92.1, 709.0], [92.2, 714.0], [92.3, 720.0], [92.4, 726.0], [92.5, 731.0], [92.6, 739.0], [92.7, 743.0], [92.8, 745.0], [92.9, 753.0], [93.0, 760.0], [93.1, 763.0], [93.2, 769.0], [93.3, 776.0], [93.4, 785.0], [93.5, 791.0], [93.6, 795.0], [93.7, 801.0], [93.8, 812.0], [93.9, 817.0], [94.0, 823.0], [94.1, 832.0], [94.2, 839.0], [94.3, 846.0], [94.4, 853.0], [94.5, 867.0], [94.6, 878.0], [94.7, 887.0], [94.8, 901.0], [94.9, 913.0], [95.0, 924.0], [95.1, 930.0], [95.2, 935.0], [95.3, 960.0], [95.4, 967.0], [95.5, 981.0], [95.6, 991.0], [95.7, 999.0], [95.8, 1005.0], [95.9, 1012.0], [96.0, 1033.0], [96.1, 1040.0], [96.2, 1045.0], [96.3, 1057.0], [96.4, 1068.0], [96.5, 1092.0], [96.6, 1100.0], [96.7, 1117.0], [96.8, 1134.0], [96.9, 1150.0], [97.0, 1161.0], [97.1, 1174.0], [97.2, 1189.0], [97.3, 1193.0], [97.4, 1204.0], [97.5, 1218.0], [97.6, 1226.0], [97.7, 1234.0], [97.8, 1248.0], [97.9, 1269.0], [98.0, 1284.0], [98.1, 1306.0], [98.2, 1331.0], [98.3, 1348.0], [98.4, 1380.0], [98.5, 1395.0], [98.6, 1417.0], [98.7, 1447.0], [98.8, 1503.0], [98.9, 1522.0], [99.0, 1600.0], [99.1, 1842.0], [99.2, 1998.0], [99.3, 2231.0], [99.4, 2283.0], [99.5, 2375.0], [99.6, 2499.0], [99.7, 2568.0], [99.8, 2711.0], [99.9, 3021.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2200.0, "series": [{"data": [[0.0, 976.0], [600.0, 145.0], [700.0, 112.0], [800.0, 70.0], [900.0, 60.0], [1000.0, 56.0], [1100.0, 49.0], [1200.0, 46.0], [1300.0, 28.0], [1400.0, 18.0], [1500.0, 13.0], [100.0, 2200.0], [1600.0, 3.0], [1700.0, 1.0], [1800.0, 5.0], [1900.0, 5.0], [2000.0, 1.0], [2100.0, 4.0], [2200.0, 9.0], [2300.0, 6.0], [2400.0, 6.0], [2500.0, 9.0], [2600.0, 3.0], [2700.0, 5.0], [3000.0, 2.0], [3100.0, 3.0], [200.0, 1513.0], [3400.0, 1.0], [3700.0, 1.0], [3800.0, 1.0], [300.0, 622.0], [400.0, 295.0], [500.0, 150.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 3800.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 78.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5608.0, "series": [{"data": [[0.0, 5608.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 732.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 78.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 42.24489795918367, "minX": 1.7984631E12, "maxY": 60.0, "series": [{"data": [[1.7984631E12, 57.18142144638396], [1.79846322E12, 42.24489795918367], [1.79846316E12, 60.0]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846322E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 55.0, "minX": 2.0, "maxY": 718.090909090909, "series": [{"data": [[2.0, 383.0], [4.0, 362.5], [5.0, 326.0], [6.0, 329.0], [7.0, 384.0], [8.0, 190.5], [9.0, 267.8], [10.0, 55.0], [11.0, 398.6666666666667], [12.0, 207.33333333333334], [13.0, 299.6666666666667], [14.0, 141.8], [15.0, 74.0], [16.0, 57.83333333333333], [17.0, 59.0], [18.0, 301.6666666666667], [19.0, 143.33333333333334], [20.0, 90.0], [21.0, 231.0], [23.0, 168.00000000000003], [24.0, 100.33333333333334], [25.0, 64.75], [26.0, 295.2], [27.0, 230.66666666666669], [28.0, 103.0], [29.0, 73.0], [30.0, 278.2307692307692], [31.0, 102.72727272727272], [32.0, 179.36363636363637], [33.0, 133.44444444444446], [34.0, 199.875], [35.0, 140.6], [36.0, 269.8888888888889], [37.0, 168.46153846153845], [38.0, 158.375], [39.0, 218.26666666666665], [40.0, 124.4705882352941], [41.0, 58.333333333333336], [42.0, 277.8], [43.0, 206.06250000000003], [44.0, 170.57142857142856], [45.0, 172.27272727272725], [46.0, 61.142857142857146], [47.0, 540.6666666666666], [48.0, 371.5], [49.0, 589.5], [50.0, 707.5333333333333], [51.0, 718.090909090909], [52.0, 429.62962962962956], [53.0, 590.8333333333334], [54.0, 206.2], [55.0, 413.55555555555554], [56.0, 195.8461538461539], [57.0, 433.2352941176471], [58.0, 100.0], [59.0, 636.2], [60.0, 298.41614486376676]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[58.32003739482701, 296.4122779682147]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 60.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 218.86666666666667, "minX": 1.7984631E12, "maxY": 1471801.0833333333, "series": [{"data": [[1.7984631E12, 1471801.0833333333], [1.79846322E12, 44960.51666666667], [1.79846316E12, 1427767.0333333334]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7984631E12, 7164.533333333334], [1.79846322E12, 218.86666666666667], [1.79846316E12, 6950.133333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846322E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 182.59226932668332, "minX": 1.7984631E12, "maxY": 1008.6632653061226, "series": [{"data": [[1.7984631E12, 182.59226932668332], [1.79846322E12, 1008.6632653061226], [1.79846316E12, 391.31394601542405]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846322E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 169.68173316708214, "minX": 1.7984631E12, "maxY": 944.8673469387757, "series": [{"data": [[1.7984631E12, 169.68173316708214], [1.79846322E12, 944.8673469387757], [1.79846316E12, 363.1070051413875]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846322E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7984631E12, "maxY": 6.29273778920311, "series": [{"data": [[1.7984631E12, 1.4417082294264316], [1.79846322E12, 0.0], [1.79846316E12, 6.29273778920311]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846322E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 36.0, "minX": 1.7984631E12, "maxY": 3878.0, "series": [{"data": [[1.7984631E12, 835.0], [1.79846322E12, 1681.0], [1.79846316E12, 3878.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7984631E12, 36.0], [1.79846322E12, 288.0], [1.79846316E12, 40.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7984631E12, 317.0], [1.79846322E12, 1507.1], [1.79846316E12, 838.1000000000008]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7984631E12, 697.4599999999991], [1.79846322E12, 1681.0], [1.79846316E12, 2400.0899999999992]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7984631E12, 157.0], [1.79846322E12, 1117.0], [1.79846316E12, 258.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.7984631E12, 376.5499999999997], [1.79846322E12, 1548.6], [1.79846316E12, 1144.3999999999996]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846322E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 68.0, "minX": 6.0, "maxY": 1209.0, "series": [{"data": [[32.0, 703.5], [33.0, 826.0], [35.0, 190.0], [37.0, 357.5], [38.0, 432.5], [41.0, 823.0], [40.0, 1208.5], [43.0, 485.0], [42.0, 431.5], [44.0, 452.0], [47.0, 586.0], [48.0, 88.0], [49.0, 389.0], [50.0, 278.0], [53.0, 166.0], [55.0, 134.0], [54.0, 292.0], [56.0, 216.5], [57.0, 205.0], [59.0, 109.0], [58.0, 230.0], [61.0, 176.0], [60.0, 260.5], [63.0, 187.0], [62.0, 215.0], [67.0, 183.0], [64.0, 181.5], [66.0, 143.0], [65.0, 183.5], [68.0, 171.0], [69.0, 184.0], [70.0, 253.0], [71.0, 215.0], [73.0, 143.0], [72.0, 190.0], [74.0, 163.0], [6.0, 167.0], [10.0, 1209.0], [11.0, 175.0], [16.0, 68.0], [19.0, 85.0], [21.0, 479.0], [24.0, 908.0], [25.0, 520.5], [27.0, 140.0], [28.0, 209.0], [31.0, 104.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 74.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 64.0, "minX": 6.0, "maxY": 1179.0, "series": [{"data": [[32.0, 670.5], [33.0, 790.0], [35.0, 172.0], [37.0, 348.5], [38.0, 415.0], [41.0, 789.5], [40.0, 1179.0], [43.0, 464.0], [42.0, 333.5], [44.0, 402.5], [47.0, 570.0], [48.0, 83.5], [49.0, 370.0], [50.0, 261.0], [53.0, 142.0], [55.0, 122.0], [54.0, 263.5], [56.0, 190.5], [57.0, 193.0], [59.0, 96.0], [58.0, 199.0], [61.0, 158.0], [60.0, 244.5], [63.0, 173.0], [62.0, 200.0], [67.0, 166.0], [64.0, 169.0], [66.0, 129.5], [65.0, 162.5], [68.0, 160.5], [69.0, 171.0], [70.0, 233.5], [71.0, 200.0], [73.0, 131.0], [72.0, 176.5], [74.0, 146.5], [6.0, 164.0], [10.0, 702.0], [11.0, 170.0], [16.0, 64.0], [19.0, 83.0], [21.0, 479.0], [24.0, 718.0], [25.0, 514.0], [27.0, 127.0], [28.0, 139.5], [31.0, 90.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 74.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 0.8833333333333333, "minX": 1.7984631E12, "maxY": 53.75, "series": [{"data": [[1.7984631E12, 53.75], [1.79846322E12, 0.8833333333333333], [1.79846316E12, 52.333333333333336]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846322E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 1.6333333333333333, "minX": 1.7984631E12, "maxY": 53.46666666666667, "series": [{"data": [[1.7984631E12, 53.46666666666667], [1.79846322E12, 1.6333333333333333], [1.79846316E12, 51.86666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846322E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 1.6333333333333333, "minX": 1.7984631E12, "maxY": 53.46666666666667, "series": [{"data": [[1.7984631E12, 53.46666666666667], [1.79846322E12, 1.6333333333333333], [1.79846316E12, 51.86666666666667]], "isOverall": false, "label": "GET Login Page-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846322E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 1.6333333333333333, "minX": 1.7984631E12, "maxY": 53.46666666666667, "series": [{"data": [[1.7984631E12, 53.46666666666667], [1.79846322E12, 1.6333333333333333], [1.79846316E12, 51.86666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846322E12, "title": "Total Transactions Per Second"}},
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

