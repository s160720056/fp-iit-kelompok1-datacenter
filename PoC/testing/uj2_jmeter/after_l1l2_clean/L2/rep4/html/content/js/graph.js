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
        data: {"result": {"minY": 37.0, "minX": 0.0, "maxY": 1774.0, "series": [{"data": [[0.0, 37.0], [0.1, 42.0], [0.2, 44.0], [0.3, 45.0], [0.4, 47.0], [0.5, 48.0], [0.6, 49.0], [0.7, 50.0], [0.8, 51.0], [0.9, 52.0], [1.0, 53.0], [1.1, 54.0], [1.2, 55.0], [1.3, 56.0], [1.4, 56.0], [1.5, 57.0], [1.6, 59.0], [1.7, 59.0], [1.8, 60.0], [1.9, 61.0], [2.0, 61.0], [2.1, 62.0], [2.2, 63.0], [2.3, 63.0], [2.4, 64.0], [2.5, 64.0], [2.6, 65.0], [2.7, 65.0], [2.8, 66.0], [2.9, 67.0], [3.0, 67.0], [3.1, 68.0], [3.2, 69.0], [3.3, 69.0], [3.4, 70.0], [3.5, 70.0], [3.6, 70.0], [3.7, 71.0], [3.8, 71.0], [3.9, 71.0], [4.0, 72.0], [4.1, 72.0], [4.2, 73.0], [4.3, 73.0], [4.4, 74.0], [4.5, 74.0], [4.6, 75.0], [4.7, 75.0], [4.8, 75.0], [4.9, 76.0], [5.0, 76.0], [5.1, 76.0], [5.2, 77.0], [5.3, 77.0], [5.4, 78.0], [5.5, 78.0], [5.6, 78.0], [5.7, 79.0], [5.8, 79.0], [5.9, 80.0], [6.0, 80.0], [6.1, 81.0], [6.2, 81.0], [6.3, 82.0], [6.4, 82.0], [6.5, 82.0], [6.6, 82.0], [6.7, 83.0], [6.8, 83.0], [6.9, 83.0], [7.0, 84.0], [7.1, 84.0], [7.2, 84.0], [7.3, 85.0], [7.4, 85.0], [7.5, 86.0], [7.6, 86.0], [7.7, 87.0], [7.8, 87.0], [7.9, 88.0], [8.0, 88.0], [8.1, 89.0], [8.2, 89.0], [8.3, 89.0], [8.4, 90.0], [8.5, 90.0], [8.6, 91.0], [8.7, 91.0], [8.8, 92.0], [8.9, 92.0], [9.0, 92.0], [9.1, 93.0], [9.2, 93.0], [9.3, 93.0], [9.4, 94.0], [9.5, 94.0], [9.6, 94.0], [9.7, 95.0], [9.8, 95.0], [9.9, 95.0], [10.0, 96.0], [10.1, 96.0], [10.2, 96.0], [10.3, 96.0], [10.4, 97.0], [10.5, 97.0], [10.6, 98.0], [10.7, 98.0], [10.8, 98.0], [10.9, 98.0], [11.0, 99.0], [11.1, 99.0], [11.2, 99.0], [11.3, 100.0], [11.4, 100.0], [11.5, 101.0], [11.6, 101.0], [11.7, 102.0], [11.8, 102.0], [11.9, 103.0], [12.0, 103.0], [12.1, 103.0], [12.2, 104.0], [12.3, 104.0], [12.4, 104.0], [12.5, 105.0], [12.6, 105.0], [12.7, 105.0], [12.8, 106.0], [12.9, 106.0], [13.0, 106.0], [13.1, 107.0], [13.2, 107.0], [13.3, 107.0], [13.4, 108.0], [13.5, 108.0], [13.6, 108.0], [13.7, 109.0], [13.8, 109.0], [13.9, 109.0], [14.0, 110.0], [14.1, 110.0], [14.2, 110.0], [14.3, 111.0], [14.4, 111.0], [14.5, 111.0], [14.6, 111.0], [14.7, 112.0], [14.8, 112.0], [14.9, 113.0], [15.0, 113.0], [15.1, 114.0], [15.2, 114.0], [15.3, 114.0], [15.4, 115.0], [15.5, 115.0], [15.6, 115.0], [15.7, 116.0], [15.8, 116.0], [15.9, 116.0], [16.0, 117.0], [16.1, 117.0], [16.2, 117.0], [16.3, 118.0], [16.4, 118.0], [16.5, 118.0], [16.6, 119.0], [16.7, 119.0], [16.8, 119.0], [16.9, 119.0], [17.0, 120.0], [17.1, 120.0], [17.2, 120.0], [17.3, 121.0], [17.4, 121.0], [17.5, 121.0], [17.6, 121.0], [17.7, 122.0], [17.8, 122.0], [17.9, 123.0], [18.0, 123.0], [18.1, 123.0], [18.2, 124.0], [18.3, 124.0], [18.4, 124.0], [18.5, 125.0], [18.6, 125.0], [18.7, 125.0], [18.8, 125.0], [18.9, 125.0], [19.0, 126.0], [19.1, 126.0], [19.2, 126.0], [19.3, 126.0], [19.4, 127.0], [19.5, 127.0], [19.6, 127.0], [19.7, 127.0], [19.8, 128.0], [19.9, 128.0], [20.0, 128.0], [20.1, 129.0], [20.2, 129.0], [20.3, 129.0], [20.4, 129.0], [20.5, 130.0], [20.6, 130.0], [20.7, 130.0], [20.8, 131.0], [20.9, 131.0], [21.0, 131.0], [21.1, 132.0], [21.2, 132.0], [21.3, 132.0], [21.4, 133.0], [21.5, 133.0], [21.6, 133.0], [21.7, 133.0], [21.8, 133.0], [21.9, 133.0], [22.0, 134.0], [22.1, 134.0], [22.2, 134.0], [22.3, 134.0], [22.4, 135.0], [22.5, 135.0], [22.6, 135.0], [22.7, 135.0], [22.8, 136.0], [22.9, 136.0], [23.0, 136.0], [23.1, 137.0], [23.2, 137.0], [23.3, 137.0], [23.4, 137.0], [23.5, 137.0], [23.6, 138.0], [23.7, 138.0], [23.8, 139.0], [23.9, 139.0], [24.0, 139.0], [24.1, 139.0], [24.2, 139.0], [24.3, 140.0], [24.4, 140.0], [24.5, 140.0], [24.6, 141.0], [24.7, 141.0], [24.8, 141.0], [24.9, 141.0], [25.0, 142.0], [25.1, 142.0], [25.2, 142.0], [25.3, 143.0], [25.4, 143.0], [25.5, 143.0], [25.6, 144.0], [25.7, 144.0], [25.8, 144.0], [25.9, 144.0], [26.0, 145.0], [26.1, 145.0], [26.2, 145.0], [26.3, 145.0], [26.4, 146.0], [26.5, 146.0], [26.6, 146.0], [26.7, 146.0], [26.8, 147.0], [26.9, 147.0], [27.0, 148.0], [27.1, 148.0], [27.2, 148.0], [27.3, 149.0], [27.4, 149.0], [27.5, 149.0], [27.6, 149.0], [27.7, 149.0], [27.8, 150.0], [27.9, 150.0], [28.0, 150.0], [28.1, 151.0], [28.2, 151.0], [28.3, 151.0], [28.4, 151.0], [28.5, 151.0], [28.6, 152.0], [28.7, 152.0], [28.8, 153.0], [28.9, 153.0], [29.0, 153.0], [29.1, 153.0], [29.2, 154.0], [29.3, 154.0], [29.4, 154.0], [29.5, 154.0], [29.6, 155.0], [29.7, 155.0], [29.8, 155.0], [29.9, 155.0], [30.0, 156.0], [30.1, 156.0], [30.2, 156.0], [30.3, 156.0], [30.4, 157.0], [30.5, 157.0], [30.6, 157.0], [30.7, 157.0], [30.8, 158.0], [30.9, 158.0], [31.0, 158.0], [31.1, 159.0], [31.2, 159.0], [31.3, 159.0], [31.4, 159.0], [31.5, 160.0], [31.6, 160.0], [31.7, 160.0], [31.8, 161.0], [31.9, 161.0], [32.0, 161.0], [32.1, 162.0], [32.2, 162.0], [32.3, 162.0], [32.4, 162.0], [32.5, 163.0], [32.6, 163.0], [32.7, 163.0], [32.8, 163.0], [32.9, 164.0], [33.0, 164.0], [33.1, 164.0], [33.2, 164.0], [33.3, 165.0], [33.4, 165.0], [33.5, 165.0], [33.6, 166.0], [33.7, 166.0], [33.8, 166.0], [33.9, 166.0], [34.0, 167.0], [34.1, 167.0], [34.2, 167.0], [34.3, 168.0], [34.4, 168.0], [34.5, 168.0], [34.6, 169.0], [34.7, 169.0], [34.8, 169.0], [34.9, 169.0], [35.0, 170.0], [35.1, 170.0], [35.2, 170.0], [35.3, 171.0], [35.4, 171.0], [35.5, 171.0], [35.6, 171.0], [35.7, 172.0], [35.8, 172.0], [35.9, 172.0], [36.0, 173.0], [36.1, 173.0], [36.2, 173.0], [36.3, 173.0], [36.4, 174.0], [36.5, 174.0], [36.6, 174.0], [36.7, 174.0], [36.8, 175.0], [36.9, 175.0], [37.0, 175.0], [37.1, 176.0], [37.2, 176.0], [37.3, 176.0], [37.4, 177.0], [37.5, 177.0], [37.6, 177.0], [37.7, 178.0], [37.8, 178.0], [37.9, 178.0], [38.0, 178.0], [38.1, 178.0], [38.2, 179.0], [38.3, 179.0], [38.4, 179.0], [38.5, 179.0], [38.6, 180.0], [38.7, 180.0], [38.8, 180.0], [38.9, 180.0], [39.0, 180.0], [39.1, 181.0], [39.2, 181.0], [39.3, 181.0], [39.4, 181.0], [39.5, 182.0], [39.6, 182.0], [39.7, 182.0], [39.8, 182.0], [39.9, 182.0], [40.0, 183.0], [40.1, 183.0], [40.2, 183.0], [40.3, 184.0], [40.4, 184.0], [40.5, 184.0], [40.6, 184.0], [40.7, 185.0], [40.8, 185.0], [40.9, 185.0], [41.0, 185.0], [41.1, 185.0], [41.2, 186.0], [41.3, 186.0], [41.4, 187.0], [41.5, 187.0], [41.6, 187.0], [41.7, 187.0], [41.8, 187.0], [41.9, 188.0], [42.0, 188.0], [42.1, 188.0], [42.2, 188.0], [42.3, 189.0], [42.4, 189.0], [42.5, 189.0], [42.6, 189.0], [42.7, 190.0], [42.8, 190.0], [42.9, 190.0], [43.0, 190.0], [43.1, 190.0], [43.2, 191.0], [43.3, 191.0], [43.4, 191.0], [43.5, 192.0], [43.6, 192.0], [43.7, 192.0], [43.8, 192.0], [43.9, 192.0], [44.0, 192.0], [44.1, 193.0], [44.2, 193.0], [44.3, 193.0], [44.4, 194.0], [44.5, 194.0], [44.6, 194.0], [44.7, 195.0], [44.8, 195.0], [44.9, 195.0], [45.0, 195.0], [45.1, 196.0], [45.2, 196.0], [45.3, 196.0], [45.4, 196.0], [45.5, 197.0], [45.6, 197.0], [45.7, 197.0], [45.8, 197.0], [45.9, 197.0], [46.0, 198.0], [46.1, 198.0], [46.2, 198.0], [46.3, 199.0], [46.4, 199.0], [46.5, 199.0], [46.6, 200.0], [46.7, 200.0], [46.8, 200.0], [46.9, 201.0], [47.0, 201.0], [47.1, 201.0], [47.2, 201.0], [47.3, 202.0], [47.4, 202.0], [47.5, 202.0], [47.6, 202.0], [47.7, 203.0], [47.8, 203.0], [47.9, 203.0], [48.0, 203.0], [48.1, 204.0], [48.2, 204.0], [48.3, 204.0], [48.4, 205.0], [48.5, 205.0], [48.6, 205.0], [48.7, 205.0], [48.8, 206.0], [48.9, 206.0], [49.0, 206.0], [49.1, 206.0], [49.2, 206.0], [49.3, 207.0], [49.4, 207.0], [49.5, 207.0], [49.6, 208.0], [49.7, 208.0], [49.8, 209.0], [49.9, 209.0], [50.0, 209.0], [50.1, 210.0], [50.2, 210.0], [50.3, 210.0], [50.4, 210.0], [50.5, 211.0], [50.6, 211.0], [50.7, 211.0], [50.8, 211.0], [50.9, 212.0], [51.0, 212.0], [51.1, 212.0], [51.2, 212.0], [51.3, 213.0], [51.4, 213.0], [51.5, 213.0], [51.6, 213.0], [51.7, 214.0], [51.8, 214.0], [51.9, 214.0], [52.0, 214.0], [52.1, 214.0], [52.2, 214.0], [52.3, 215.0], [52.4, 215.0], [52.5, 215.0], [52.6, 216.0], [52.7, 216.0], [52.8, 216.0], [52.9, 216.0], [53.0, 217.0], [53.1, 217.0], [53.2, 217.0], [53.3, 217.0], [53.4, 218.0], [53.5, 218.0], [53.6, 218.0], [53.7, 218.0], [53.8, 218.0], [53.9, 219.0], [54.0, 219.0], [54.1, 219.0], [54.2, 219.0], [54.3, 220.0], [54.4, 220.0], [54.5, 220.0], [54.6, 221.0], [54.7, 221.0], [54.8, 221.0], [54.9, 221.0], [55.0, 222.0], [55.1, 222.0], [55.2, 222.0], [55.3, 223.0], [55.4, 223.0], [55.5, 223.0], [55.6, 224.0], [55.7, 224.0], [55.8, 224.0], [55.9, 225.0], [56.0, 225.0], [56.1, 226.0], [56.2, 226.0], [56.3, 226.0], [56.4, 226.0], [56.5, 227.0], [56.6, 227.0], [56.7, 227.0], [56.8, 228.0], [56.9, 228.0], [57.0, 228.0], [57.1, 228.0], [57.2, 229.0], [57.3, 229.0], [57.4, 229.0], [57.5, 229.0], [57.6, 230.0], [57.7, 230.0], [57.8, 230.0], [57.9, 230.0], [58.0, 231.0], [58.1, 231.0], [58.2, 231.0], [58.3, 232.0], [58.4, 232.0], [58.5, 232.0], [58.6, 233.0], [58.7, 233.0], [58.8, 233.0], [58.9, 234.0], [59.0, 234.0], [59.1, 234.0], [59.2, 235.0], [59.3, 235.0], [59.4, 235.0], [59.5, 236.0], [59.6, 236.0], [59.7, 236.0], [59.8, 236.0], [59.9, 237.0], [60.0, 237.0], [60.1, 237.0], [60.2, 237.0], [60.3, 238.0], [60.4, 238.0], [60.5, 239.0], [60.6, 239.0], [60.7, 239.0], [60.8, 239.0], [60.9, 240.0], [61.0, 240.0], [61.1, 240.0], [61.2, 241.0], [61.3, 242.0], [61.4, 242.0], [61.5, 242.0], [61.6, 242.0], [61.7, 243.0], [61.8, 243.0], [61.9, 243.0], [62.0, 244.0], [62.1, 244.0], [62.2, 244.0], [62.3, 245.0], [62.4, 245.0], [62.5, 245.0], [62.6, 246.0], [62.7, 246.0], [62.8, 246.0], [62.9, 247.0], [63.0, 247.0], [63.1, 247.0], [63.2, 247.0], [63.3, 247.0], [63.4, 248.0], [63.5, 248.0], [63.6, 248.0], [63.7, 248.0], [63.8, 248.0], [63.9, 248.0], [64.0, 249.0], [64.1, 249.0], [64.2, 250.0], [64.3, 250.0], [64.4, 250.0], [64.5, 251.0], [64.6, 251.0], [64.7, 251.0], [64.8, 251.0], [64.9, 252.0], [65.0, 252.0], [65.1, 253.0], [65.2, 253.0], [65.3, 253.0], [65.4, 254.0], [65.5, 254.0], [65.6, 254.0], [65.7, 254.0], [65.8, 255.0], [65.9, 255.0], [66.0, 255.0], [66.1, 256.0], [66.2, 256.0], [66.3, 257.0], [66.4, 257.0], [66.5, 258.0], [66.6, 258.0], [66.7, 258.0], [66.8, 259.0], [66.9, 259.0], [67.0, 260.0], [67.1, 260.0], [67.2, 260.0], [67.3, 261.0], [67.4, 261.0], [67.5, 262.0], [67.6, 262.0], [67.7, 262.0], [67.8, 263.0], [67.9, 263.0], [68.0, 263.0], [68.1, 263.0], [68.2, 264.0], [68.3, 264.0], [68.4, 264.0], [68.5, 265.0], [68.6, 265.0], [68.7, 265.0], [68.8, 266.0], [68.9, 266.0], [69.0, 266.0], [69.1, 267.0], [69.2, 267.0], [69.3, 267.0], [69.4, 268.0], [69.5, 268.0], [69.6, 269.0], [69.7, 269.0], [69.8, 269.0], [69.9, 270.0], [70.0, 270.0], [70.1, 270.0], [70.2, 271.0], [70.3, 271.0], [70.4, 271.0], [70.5, 272.0], [70.6, 272.0], [70.7, 272.0], [70.8, 273.0], [70.9, 273.0], [71.0, 273.0], [71.1, 274.0], [71.2, 274.0], [71.3, 274.0], [71.4, 274.0], [71.5, 275.0], [71.6, 275.0], [71.7, 275.0], [71.8, 276.0], [71.9, 276.0], [72.0, 276.0], [72.1, 277.0], [72.2, 277.0], [72.3, 278.0], [72.4, 278.0], [72.5, 279.0], [72.6, 279.0], [72.7, 279.0], [72.8, 280.0], [72.9, 280.0], [73.0, 281.0], [73.1, 281.0], [73.2, 282.0], [73.3, 282.0], [73.4, 283.0], [73.5, 283.0], [73.6, 283.0], [73.7, 284.0], [73.8, 284.0], [73.9, 284.0], [74.0, 285.0], [74.1, 285.0], [74.2, 285.0], [74.3, 286.0], [74.4, 287.0], [74.5, 287.0], [74.6, 288.0], [74.7, 288.0], [74.8, 289.0], [74.9, 289.0], [75.0, 289.0], [75.1, 290.0], [75.2, 290.0], [75.3, 290.0], [75.4, 291.0], [75.5, 291.0], [75.6, 292.0], [75.7, 292.0], [75.8, 293.0], [75.9, 293.0], [76.0, 294.0], [76.1, 294.0], [76.2, 295.0], [76.3, 295.0], [76.4, 295.0], [76.5, 296.0], [76.6, 296.0], [76.7, 296.0], [76.8, 297.0], [76.9, 298.0], [77.0, 298.0], [77.1, 299.0], [77.2, 299.0], [77.3, 299.0], [77.4, 299.0], [77.5, 300.0], [77.6, 300.0], [77.7, 301.0], [77.8, 301.0], [77.9, 301.0], [78.0, 302.0], [78.1, 303.0], [78.2, 303.0], [78.3, 304.0], [78.4, 305.0], [78.5, 305.0], [78.6, 306.0], [78.7, 306.0], [78.8, 307.0], [78.9, 307.0], [79.0, 308.0], [79.1, 308.0], [79.2, 309.0], [79.3, 309.0], [79.4, 309.0], [79.5, 310.0], [79.6, 310.0], [79.7, 311.0], [79.8, 311.0], [79.9, 312.0], [80.0, 312.0], [80.1, 312.0], [80.2, 313.0], [80.3, 313.0], [80.4, 314.0], [80.5, 314.0], [80.6, 315.0], [80.7, 316.0], [80.8, 316.0], [80.9, 317.0], [81.0, 317.0], [81.1, 318.0], [81.2, 319.0], [81.3, 319.0], [81.4, 319.0], [81.5, 320.0], [81.6, 320.0], [81.7, 321.0], [81.8, 322.0], [81.9, 322.0], [82.0, 323.0], [82.1, 324.0], [82.2, 324.0], [82.3, 325.0], [82.4, 325.0], [82.5, 326.0], [82.6, 327.0], [82.7, 327.0], [82.8, 328.0], [82.9, 329.0], [83.0, 329.0], [83.1, 330.0], [83.2, 330.0], [83.3, 331.0], [83.4, 331.0], [83.5, 332.0], [83.6, 333.0], [83.7, 333.0], [83.8, 334.0], [83.9, 335.0], [84.0, 336.0], [84.1, 337.0], [84.2, 338.0], [84.3, 338.0], [84.4, 339.0], [84.5, 340.0], [84.6, 341.0], [84.7, 341.0], [84.8, 342.0], [84.9, 343.0], [85.0, 344.0], [85.1, 345.0], [85.2, 345.0], [85.3, 346.0], [85.4, 346.0], [85.5, 347.0], [85.6, 347.0], [85.7, 348.0], [85.8, 349.0], [85.9, 351.0], [86.0, 352.0], [86.1, 353.0], [86.2, 353.0], [86.3, 354.0], [86.4, 354.0], [86.5, 356.0], [86.6, 356.0], [86.7, 358.0], [86.8, 358.0], [86.9, 359.0], [87.0, 360.0], [87.1, 361.0], [87.2, 362.0], [87.3, 363.0], [87.4, 364.0], [87.5, 364.0], [87.6, 366.0], [87.7, 366.0], [87.8, 367.0], [87.9, 369.0], [88.0, 370.0], [88.1, 371.0], [88.2, 372.0], [88.3, 373.0], [88.4, 375.0], [88.5, 375.0], [88.6, 377.0], [88.7, 378.0], [88.8, 379.0], [88.9, 380.0], [89.0, 381.0], [89.1, 383.0], [89.2, 383.0], [89.3, 385.0], [89.4, 387.0], [89.5, 389.0], [89.6, 390.0], [89.7, 391.0], [89.8, 392.0], [89.9, 394.0], [90.0, 395.0], [90.1, 397.0], [90.2, 399.0], [90.3, 400.0], [90.4, 401.0], [90.5, 403.0], [90.6, 406.0], [90.7, 409.0], [90.8, 411.0], [90.9, 413.0], [91.0, 415.0], [91.1, 416.0], [91.2, 419.0], [91.3, 421.0], [91.4, 422.0], [91.5, 425.0], [91.6, 427.0], [91.7, 429.0], [91.8, 430.0], [91.9, 433.0], [92.0, 435.0], [92.1, 437.0], [92.2, 440.0], [92.3, 442.0], [92.4, 444.0], [92.5, 446.0], [92.6, 448.0], [92.7, 453.0], [92.8, 454.0], [92.9, 458.0], [93.0, 460.0], [93.1, 463.0], [93.2, 465.0], [93.3, 467.0], [93.4, 468.0], [93.5, 471.0], [93.6, 474.0], [93.7, 476.0], [93.8, 478.0], [93.9, 480.0], [94.0, 485.0], [94.1, 486.0], [94.2, 488.0], [94.3, 492.0], [94.4, 495.0], [94.5, 497.0], [94.6, 499.0], [94.7, 503.0], [94.8, 506.0], [94.9, 507.0], [95.0, 512.0], [95.1, 514.0], [95.2, 518.0], [95.3, 520.0], [95.4, 523.0], [95.5, 527.0], [95.6, 530.0], [95.7, 535.0], [95.8, 542.0], [95.9, 548.0], [96.0, 553.0], [96.1, 564.0], [96.2, 568.0], [96.3, 578.0], [96.4, 584.0], [96.5, 590.0], [96.6, 594.0], [96.7, 596.0], [96.8, 618.0], [96.9, 629.0], [97.0, 660.0], [97.1, 680.0], [97.2, 690.0], [97.3, 703.0], [97.4, 717.0], [97.5, 730.0], [97.6, 756.0], [97.7, 792.0], [97.8, 821.0], [97.9, 850.0], [98.0, 877.0], [98.1, 919.0], [98.2, 943.0], [98.3, 980.0], [98.4, 998.0], [98.5, 1027.0], [98.6, 1045.0], [98.7, 1075.0], [98.8, 1127.0], [98.9, 1143.0], [99.0, 1159.0], [99.1, 1185.0], [99.2, 1205.0], [99.3, 1240.0], [99.4, 1274.0], [99.5, 1353.0], [99.6, 1377.0], [99.7, 1431.0], [99.8, 1534.0], [99.9, 1640.0], [100.0, 1774.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 2376.0, "series": [{"data": [[0.0, 756.0], [600.0, 38.0], [700.0, 30.0], [200.0, 2082.0], [800.0, 24.0], [900.0, 23.0], [1000.0, 22.0], [1100.0, 30.0], [300.0, 863.0], [1200.0, 15.0], [1300.0, 17.0], [1400.0, 8.0], [1500.0, 4.0], [400.0, 292.0], [100.0, 2376.0], [1600.0, 8.0], [1700.0, 2.0], [500.0, 142.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1700.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 14.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6371.0, "series": [{"data": [[0.0, 6371.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 347.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 14.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 11.15384615384615, "minX": 1.7984628E12, "maxY": 59.50223147872656, "series": [{"data": [[1.79846292E12, 59.50223147872656], [1.7984628E12, 11.15384615384615], [1.79846286E12, 57.68101644245154]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846292E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 53.0, "minX": 3.0, "maxY": 640.0, "series": [{"data": [[3.0, 378.0], [4.0, 415.0], [5.0, 554.6666666666666], [6.0, 337.5], [7.0, 640.0], [8.0, 197.25], [9.0, 80.5], [10.0, 156.0], [11.0, 430.3333333333333], [12.0, 101.0], [13.0, 97.66666666666667], [14.0, 53.0], [15.0, 118.5], [16.0, 62.0], [17.0, 496.0], [18.0, 246.2], [19.0, 115.42857142857143], [20.0, 64.0], [21.0, 103.28571428571429], [22.0, 153.0], [23.0, 260.0], [24.0, 276.8888888888889], [25.0, 492.66666666666663], [26.0, 220.66666666666666], [27.0, 188.375], [28.0, 363.0], [29.0, 135.6], [30.0, 90.25], [31.0, 65.5], [32.0, 83.0909090909091], [33.0, 85.7], [34.0, 84.375], [35.0, 554.0714285714286], [36.0, 214.91666666666666], [37.0, 103.42857142857143], [38.0, 66.0], [39.0, 77.46153846153847], [40.0, 163.11111111111111], [41.0, 208.42105263157893], [42.0, 494.99999999999994], [43.0, 66.63636363636364], [44.0, 103.66666666666667], [45.0, 352.6], [46.0, 478.904761904762], [47.0, 224.1111111111111], [48.0, 374.5], [49.0, 506.0], [50.0, 481.0], [51.0, 503.64705882352945], [52.0, 541.4705882352941], [53.0, 363.5714285714285], [54.0, 137.6], [55.0, 167.5555555555556], [56.0, 168.94117647058823], [57.0, 190.5], [58.0, 164.39999999999998], [59.0, 187.15789473684208], [60.0, 244.62722748434754]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[58.41057635175295, 245.6399286987525]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 60.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 58.06666666666667, "minX": 1.7984628E12, "maxY": 1542011.8166666667, "series": [{"data": [[1.79846292E12, 1542011.8166666667], [1.7984628E12, 11927.716666666667], [1.79846286E12, 1534653.5166666666]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79846292E12, 7506.233333333334], [1.7984628E12, 58.06666666666667], [1.79846286E12, 7470.5]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846292E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 136.6153846153846, "minX": 1.7984628E12, "maxY": 257.36060696221375, "series": [{"data": [[1.79846292E12, 257.36060696221375], [1.7984628E12, 136.6153846153846], [1.79846286E12, 234.71061285500764]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846292E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 132.30769230769232, "minX": 1.7984628E12, "maxY": 242.38381434097056, "series": [{"data": [[1.79846292E12, 242.38381434097056], [1.7984628E12, 132.30769230769232], [1.79846286E12, 220.8442451420034]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846292E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 1.2813153961135997, "minX": 1.7984628E12, "maxY": 34.88461538461539, "series": [{"data": [[1.79846292E12, 1.9806605177030638], [1.7984628E12, 34.88461538461539], [1.79846286E12, 1.2813153961135997]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846292E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 37.0, "minX": 1.7984628E12, "maxY": 1774.0, "series": [{"data": [[1.79846292E12, 1275.0], [1.7984628E12, 450.0], [1.79846286E12, 1774.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79846292E12, 42.0], [1.7984628E12, 43.0], [1.79846286E12, 37.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79846292E12, 437.0], [1.7984628E12, 292.0000000000001], [1.79846286E12, 367.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79846292E12, 1130.420000000001], [1.7984628E12, 450.0], [1.79846286E12, 1358.3999999999996]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79846292E12, 215.0], [1.7984628E12, 115.5], [1.79846286E12, 201.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79846292E12, 550.0], [1.7984628E12, 436.34999999999997], [1.79846286E12, 473.39999999999964]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846292E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 57.0, "minX": 2.0, "maxY": 1291.5, "series": [{"data": [[2.0, 337.5], [32.0, 100.0], [33.0, 525.5], [36.0, 78.0], [37.0, 243.0], [41.0, 93.0], [43.0, 352.0], [42.0, 457.0], [46.0, 104.5], [47.0, 306.0], [49.0, 277.0], [48.0, 259.5], [51.0, 315.0], [52.0, 285.0], [53.0, 286.5], [55.0, 214.0], [54.0, 207.0], [57.0, 221.0], [59.0, 196.5], [58.0, 237.0], [60.0, 206.0], [61.0, 480.0], [62.0, 196.0], [63.0, 237.5], [66.0, 172.5], [65.0, 217.0], [64.0, 212.0], [67.0, 262.0], [69.0, 178.0], [68.0, 182.0], [70.0, 197.0], [71.0, 200.0], [74.0, 1291.5], [73.0, 180.0], [11.0, 682.0], [13.0, 114.0], [17.0, 57.0], [23.0, 223.5], [27.0, 96.0], [28.0, 393.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 74.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 52.0, "minX": 2.0, "maxY": 1280.5, "series": [{"data": [[2.0, 334.5], [32.0, 85.5], [33.0, 496.0], [36.0, 72.0], [37.0, 235.0], [41.0, 85.0], [43.0, 344.0], [42.0, 451.0], [46.0, 97.5], [47.0, 236.0], [49.0, 274.0], [48.0, 230.5], [51.0, 299.0], [52.0, 272.0], [53.0, 269.0], [55.0, 192.0], [54.0, 191.0], [57.0, 206.0], [59.0, 183.0], [58.0, 213.0], [60.0, 188.0], [61.0, 480.0], [62.0, 179.5], [63.0, 218.5], [66.0, 160.5], [65.0, 199.0], [64.0, 195.5], [67.0, 248.0], [69.0, 169.0], [68.0, 169.5], [70.0, 176.0], [71.0, 180.0], [74.0, 1280.5], [73.0, 161.0], [11.0, 678.5], [13.0, 82.0], [17.0, 52.0], [23.0, 222.5], [27.0, 96.0], [28.0, 372.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 74.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 0.4666666666666667, "minX": 1.7984628E12, "maxY": 56.06666666666667, "series": [{"data": [[1.79846292E12, 55.666666666666664], [1.7984628E12, 0.4666666666666667], [1.79846286E12, 56.06666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846292E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.43333333333333335, "minX": 1.7984628E12, "maxY": 56.016666666666666, "series": [{"data": [[1.79846292E12, 56.016666666666666], [1.7984628E12, 0.43333333333333335], [1.79846286E12, 55.75]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846292E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.43333333333333335, "minX": 1.7984628E12, "maxY": 56.016666666666666, "series": [{"data": [[1.79846292E12, 56.016666666666666], [1.7984628E12, 0.43333333333333335], [1.79846286E12, 55.75]], "isOverall": false, "label": "GET Login Page-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846292E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.43333333333333335, "minX": 1.7984628E12, "maxY": 56.016666666666666, "series": [{"data": [[1.79846292E12, 56.016666666666666], [1.7984628E12, 0.43333333333333335], [1.79846286E12, 55.75]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846292E12, "title": "Total Transactions Per Second"}},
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

