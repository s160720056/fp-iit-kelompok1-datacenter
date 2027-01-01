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
        data: {"result": {"minY": 35.0, "minX": 0.0, "maxY": 2377.0, "series": [{"data": [[0.0, 35.0], [0.1, 41.0], [0.2, 44.0], [0.3, 45.0], [0.4, 46.0], [0.5, 48.0], [0.6, 48.0], [0.7, 49.0], [0.8, 50.0], [0.9, 51.0], [1.0, 52.0], [1.1, 52.0], [1.2, 53.0], [1.3, 54.0], [1.4, 55.0], [1.5, 55.0], [1.6, 56.0], [1.7, 57.0], [1.8, 57.0], [1.9, 58.0], [2.0, 59.0], [2.1, 59.0], [2.2, 59.0], [2.3, 60.0], [2.4, 60.0], [2.5, 61.0], [2.6, 61.0], [2.7, 62.0], [2.8, 63.0], [2.9, 63.0], [3.0, 64.0], [3.1, 64.0], [3.2, 65.0], [3.3, 65.0], [3.4, 65.0], [3.5, 66.0], [3.6, 66.0], [3.7, 67.0], [3.8, 67.0], [3.9, 68.0], [4.0, 69.0], [4.1, 69.0], [4.2, 70.0], [4.3, 70.0], [4.4, 71.0], [4.5, 71.0], [4.6, 71.0], [4.7, 72.0], [4.8, 72.0], [4.9, 73.0], [5.0, 73.0], [5.1, 73.0], [5.2, 74.0], [5.3, 74.0], [5.4, 74.0], [5.5, 75.0], [5.6, 75.0], [5.7, 76.0], [5.8, 76.0], [5.9, 77.0], [6.0, 77.0], [6.1, 77.0], [6.2, 78.0], [6.3, 78.0], [6.4, 78.0], [6.5, 79.0], [6.6, 79.0], [6.7, 79.0], [6.8, 80.0], [6.9, 80.0], [7.0, 81.0], [7.1, 81.0], [7.2, 81.0], [7.3, 82.0], [7.4, 82.0], [7.5, 82.0], [7.6, 83.0], [7.7, 83.0], [7.8, 84.0], [7.9, 84.0], [8.0, 85.0], [8.1, 85.0], [8.2, 85.0], [8.3, 86.0], [8.4, 86.0], [8.5, 86.0], [8.6, 87.0], [8.7, 87.0], [8.8, 87.0], [8.9, 88.0], [9.0, 88.0], [9.1, 88.0], [9.2, 89.0], [9.3, 89.0], [9.4, 89.0], [9.5, 90.0], [9.6, 90.0], [9.7, 90.0], [9.8, 91.0], [9.9, 91.0], [10.0, 91.0], [10.1, 91.0], [10.2, 92.0], [10.3, 92.0], [10.4, 93.0], [10.5, 93.0], [10.6, 93.0], [10.7, 94.0], [10.8, 94.0], [10.9, 94.0], [11.0, 95.0], [11.1, 95.0], [11.2, 95.0], [11.3, 95.0], [11.4, 96.0], [11.5, 96.0], [11.6, 97.0], [11.7, 97.0], [11.8, 97.0], [11.9, 97.0], [12.0, 98.0], [12.1, 98.0], [12.2, 99.0], [12.3, 99.0], [12.4, 99.0], [12.5, 99.0], [12.6, 100.0], [12.7, 100.0], [12.8, 100.0], [12.9, 101.0], [13.0, 101.0], [13.1, 101.0], [13.2, 101.0], [13.3, 102.0], [13.4, 102.0], [13.5, 102.0], [13.6, 103.0], [13.7, 103.0], [13.8, 103.0], [13.9, 103.0], [14.0, 104.0], [14.1, 104.0], [14.2, 104.0], [14.3, 104.0], [14.4, 105.0], [14.5, 105.0], [14.6, 105.0], [14.7, 105.0], [14.8, 106.0], [14.9, 106.0], [15.0, 107.0], [15.1, 107.0], [15.2, 107.0], [15.3, 108.0], [15.4, 108.0], [15.5, 108.0], [15.6, 108.0], [15.7, 109.0], [15.8, 109.0], [15.9, 109.0], [16.0, 109.0], [16.1, 110.0], [16.2, 110.0], [16.3, 110.0], [16.4, 110.0], [16.5, 110.0], [16.6, 111.0], [16.7, 111.0], [16.8, 112.0], [16.9, 112.0], [17.0, 112.0], [17.1, 112.0], [17.2, 113.0], [17.3, 113.0], [17.4, 113.0], [17.5, 114.0], [17.6, 114.0], [17.7, 114.0], [17.8, 114.0], [17.9, 115.0], [18.0, 115.0], [18.1, 115.0], [18.2, 115.0], [18.3, 116.0], [18.4, 116.0], [18.5, 116.0], [18.6, 116.0], [18.7, 116.0], [18.8, 117.0], [18.9, 117.0], [19.0, 117.0], [19.1, 117.0], [19.2, 117.0], [19.3, 118.0], [19.4, 118.0], [19.5, 118.0], [19.6, 118.0], [19.7, 118.0], [19.8, 119.0], [19.9, 119.0], [20.0, 119.0], [20.1, 120.0], [20.2, 120.0], [20.3, 120.0], [20.4, 120.0], [20.5, 120.0], [20.6, 121.0], [20.7, 121.0], [20.8, 121.0], [20.9, 122.0], [21.0, 122.0], [21.1, 122.0], [21.2, 122.0], [21.3, 123.0], [21.4, 123.0], [21.5, 123.0], [21.6, 123.0], [21.7, 123.0], [21.8, 124.0], [21.9, 124.0], [22.0, 124.0], [22.1, 124.0], [22.2, 125.0], [22.3, 125.0], [22.4, 125.0], [22.5, 125.0], [22.6, 126.0], [22.7, 126.0], [22.8, 126.0], [22.9, 126.0], [23.0, 126.0], [23.1, 126.0], [23.2, 127.0], [23.3, 127.0], [23.4, 127.0], [23.5, 127.0], [23.6, 128.0], [23.7, 128.0], [23.8, 128.0], [23.9, 128.0], [24.0, 129.0], [24.1, 129.0], [24.2, 129.0], [24.3, 129.0], [24.4, 129.0], [24.5, 130.0], [24.6, 130.0], [24.7, 130.0], [24.8, 130.0], [24.9, 131.0], [25.0, 131.0], [25.1, 131.0], [25.2, 131.0], [25.3, 132.0], [25.4, 132.0], [25.5, 132.0], [25.6, 132.0], [25.7, 132.0], [25.8, 132.0], [25.9, 133.0], [26.0, 133.0], [26.1, 133.0], [26.2, 133.0], [26.3, 134.0], [26.4, 134.0], [26.5, 134.0], [26.6, 134.0], [26.7, 134.0], [26.8, 134.0], [26.9, 135.0], [27.0, 135.0], [27.1, 135.0], [27.2, 136.0], [27.3, 136.0], [27.4, 136.0], [27.5, 136.0], [27.6, 137.0], [27.7, 137.0], [27.8, 137.0], [27.9, 137.0], [28.0, 138.0], [28.1, 138.0], [28.2, 138.0], [28.3, 138.0], [28.4, 139.0], [28.5, 139.0], [28.6, 139.0], [28.7, 139.0], [28.8, 140.0], [28.9, 140.0], [29.0, 140.0], [29.1, 140.0], [29.2, 140.0], [29.3, 140.0], [29.4, 140.0], [29.5, 141.0], [29.6, 141.0], [29.7, 141.0], [29.8, 142.0], [29.9, 142.0], [30.0, 142.0], [30.1, 142.0], [30.2, 143.0], [30.3, 143.0], [30.4, 143.0], [30.5, 143.0], [30.6, 144.0], [30.7, 144.0], [30.8, 144.0], [30.9, 145.0], [31.0, 145.0], [31.1, 145.0], [31.2, 146.0], [31.3, 146.0], [31.4, 146.0], [31.5, 146.0], [31.6, 146.0], [31.7, 146.0], [31.8, 147.0], [31.9, 147.0], [32.0, 147.0], [32.1, 147.0], [32.2, 148.0], [32.3, 148.0], [32.4, 148.0], [32.5, 148.0], [32.6, 149.0], [32.7, 149.0], [32.8, 149.0], [32.9, 149.0], [33.0, 150.0], [33.1, 150.0], [33.2, 150.0], [33.3, 150.0], [33.4, 150.0], [33.5, 151.0], [33.6, 151.0], [33.7, 152.0], [33.8, 152.0], [33.9, 152.0], [34.0, 152.0], [34.1, 152.0], [34.2, 153.0], [34.3, 153.0], [34.4, 153.0], [34.5, 153.0], [34.6, 154.0], [34.7, 154.0], [34.8, 154.0], [34.9, 155.0], [35.0, 155.0], [35.1, 155.0], [35.2, 155.0], [35.3, 156.0], [35.4, 156.0], [35.5, 156.0], [35.6, 156.0], [35.7, 157.0], [35.8, 157.0], [35.9, 157.0], [36.0, 157.0], [36.1, 158.0], [36.2, 158.0], [36.3, 158.0], [36.4, 159.0], [36.5, 159.0], [36.6, 159.0], [36.7, 159.0], [36.8, 160.0], [36.9, 160.0], [37.0, 160.0], [37.1, 160.0], [37.2, 161.0], [37.3, 161.0], [37.4, 161.0], [37.5, 161.0], [37.6, 162.0], [37.7, 162.0], [37.8, 162.0], [37.9, 163.0], [38.0, 163.0], [38.1, 163.0], [38.2, 163.0], [38.3, 164.0], [38.4, 164.0], [38.5, 164.0], [38.6, 164.0], [38.7, 164.0], [38.8, 164.0], [38.9, 165.0], [39.0, 165.0], [39.1, 165.0], [39.2, 165.0], [39.3, 166.0], [39.4, 166.0], [39.5, 166.0], [39.6, 166.0], [39.7, 167.0], [39.8, 167.0], [39.9, 167.0], [40.0, 167.0], [40.1, 168.0], [40.2, 168.0], [40.3, 168.0], [40.4, 168.0], [40.5, 168.0], [40.6, 169.0], [40.7, 169.0], [40.8, 169.0], [40.9, 169.0], [41.0, 169.0], [41.1, 170.0], [41.2, 170.0], [41.3, 170.0], [41.4, 170.0], [41.5, 171.0], [41.6, 171.0], [41.7, 171.0], [41.8, 171.0], [41.9, 171.0], [42.0, 172.0], [42.1, 172.0], [42.2, 172.0], [42.3, 173.0], [42.4, 173.0], [42.5, 173.0], [42.6, 173.0], [42.7, 174.0], [42.8, 174.0], [42.9, 174.0], [43.0, 174.0], [43.1, 174.0], [43.2, 175.0], [43.3, 175.0], [43.4, 175.0], [43.5, 176.0], [43.6, 176.0], [43.7, 176.0], [43.8, 176.0], [43.9, 176.0], [44.0, 177.0], [44.1, 177.0], [44.2, 178.0], [44.3, 178.0], [44.4, 178.0], [44.5, 178.0], [44.6, 179.0], [44.7, 179.0], [44.8, 179.0], [44.9, 179.0], [45.0, 179.0], [45.1, 180.0], [45.2, 180.0], [45.3, 180.0], [45.4, 181.0], [45.5, 181.0], [45.6, 181.0], [45.7, 182.0], [45.8, 182.0], [45.9, 182.0], [46.0, 182.0], [46.1, 183.0], [46.2, 183.0], [46.3, 183.0], [46.4, 184.0], [46.5, 184.0], [46.6, 184.0], [46.7, 184.0], [46.8, 184.0], [46.9, 185.0], [47.0, 185.0], [47.1, 185.0], [47.2, 185.0], [47.3, 185.0], [47.4, 186.0], [47.5, 186.0], [47.6, 186.0], [47.7, 187.0], [47.8, 187.0], [47.9, 187.0], [48.0, 187.0], [48.1, 188.0], [48.2, 188.0], [48.3, 188.0], [48.4, 189.0], [48.5, 189.0], [48.6, 189.0], [48.7, 190.0], [48.8, 190.0], [48.9, 190.0], [49.0, 190.0], [49.1, 190.0], [49.2, 190.0], [49.3, 191.0], [49.4, 191.0], [49.5, 191.0], [49.6, 191.0], [49.7, 191.0], [49.8, 192.0], [49.9, 192.0], [50.0, 192.0], [50.1, 193.0], [50.2, 193.0], [50.3, 193.0], [50.4, 193.0], [50.5, 194.0], [50.6, 194.0], [50.7, 195.0], [50.8, 195.0], [50.9, 195.0], [51.0, 195.0], [51.1, 196.0], [51.2, 196.0], [51.3, 196.0], [51.4, 196.0], [51.5, 196.0], [51.6, 197.0], [51.7, 197.0], [51.8, 197.0], [51.9, 197.0], [52.0, 198.0], [52.1, 198.0], [52.2, 199.0], [52.3, 199.0], [52.4, 199.0], [52.5, 199.0], [52.6, 200.0], [52.7, 200.0], [52.8, 200.0], [52.9, 200.0], [53.0, 201.0], [53.1, 201.0], [53.2, 201.0], [53.3, 201.0], [53.4, 202.0], [53.5, 202.0], [53.6, 202.0], [53.7, 202.0], [53.8, 203.0], [53.9, 203.0], [54.0, 203.0], [54.1, 203.0], [54.2, 204.0], [54.3, 204.0], [54.4, 204.0], [54.5, 204.0], [54.6, 204.0], [54.7, 205.0], [54.8, 205.0], [54.9, 205.0], [55.0, 205.0], [55.1, 205.0], [55.2, 206.0], [55.3, 206.0], [55.4, 207.0], [55.5, 207.0], [55.6, 207.0], [55.7, 208.0], [55.8, 208.0], [55.9, 208.0], [56.0, 209.0], [56.1, 209.0], [56.2, 210.0], [56.3, 210.0], [56.4, 210.0], [56.5, 210.0], [56.6, 210.0], [56.7, 211.0], [56.8, 211.0], [56.9, 211.0], [57.0, 212.0], [57.1, 212.0], [57.2, 212.0], [57.3, 212.0], [57.4, 213.0], [57.5, 213.0], [57.6, 213.0], [57.7, 214.0], [57.8, 214.0], [57.9, 214.0], [58.0, 214.0], [58.1, 214.0], [58.2, 215.0], [58.3, 215.0], [58.4, 215.0], [58.5, 216.0], [58.6, 216.0], [58.7, 216.0], [58.8, 216.0], [58.9, 217.0], [59.0, 217.0], [59.1, 217.0], [59.2, 217.0], [59.3, 218.0], [59.4, 218.0], [59.5, 219.0], [59.6, 219.0], [59.7, 219.0], [59.8, 220.0], [59.9, 220.0], [60.0, 220.0], [60.1, 220.0], [60.2, 221.0], [60.3, 221.0], [60.4, 221.0], [60.5, 221.0], [60.6, 222.0], [60.7, 222.0], [60.8, 222.0], [60.9, 223.0], [61.0, 223.0], [61.1, 223.0], [61.2, 224.0], [61.3, 224.0], [61.4, 224.0], [61.5, 225.0], [61.6, 225.0], [61.7, 225.0], [61.8, 226.0], [61.9, 226.0], [62.0, 226.0], [62.1, 226.0], [62.2, 227.0], [62.3, 227.0], [62.4, 227.0], [62.5, 227.0], [62.6, 228.0], [62.7, 228.0], [62.8, 228.0], [62.9, 228.0], [63.0, 229.0], [63.1, 230.0], [63.2, 230.0], [63.3, 230.0], [63.4, 231.0], [63.5, 231.0], [63.6, 232.0], [63.7, 232.0], [63.8, 232.0], [63.9, 233.0], [64.0, 233.0], [64.1, 234.0], [64.2, 234.0], [64.3, 234.0], [64.4, 234.0], [64.5, 235.0], [64.6, 235.0], [64.7, 235.0], [64.8, 236.0], [64.9, 236.0], [65.0, 236.0], [65.1, 236.0], [65.2, 237.0], [65.3, 237.0], [65.4, 237.0], [65.5, 237.0], [65.6, 238.0], [65.7, 238.0], [65.8, 238.0], [65.9, 238.0], [66.0, 239.0], [66.1, 239.0], [66.2, 239.0], [66.3, 240.0], [66.4, 240.0], [66.5, 240.0], [66.6, 241.0], [66.7, 241.0], [66.8, 241.0], [66.9, 242.0], [67.0, 242.0], [67.1, 242.0], [67.2, 242.0], [67.3, 243.0], [67.4, 243.0], [67.5, 244.0], [67.6, 244.0], [67.7, 244.0], [67.8, 245.0], [67.9, 245.0], [68.0, 246.0], [68.1, 246.0], [68.2, 246.0], [68.3, 247.0], [68.4, 247.0], [68.5, 247.0], [68.6, 248.0], [68.7, 248.0], [68.8, 248.0], [68.9, 249.0], [69.0, 249.0], [69.1, 249.0], [69.2, 249.0], [69.3, 250.0], [69.4, 250.0], [69.5, 251.0], [69.6, 251.0], [69.7, 251.0], [69.8, 252.0], [69.9, 252.0], [70.0, 252.0], [70.1, 253.0], [70.2, 253.0], [70.3, 254.0], [70.4, 254.0], [70.5, 254.0], [70.6, 254.0], [70.7, 255.0], [70.8, 255.0], [70.9, 255.0], [71.0, 255.0], [71.1, 256.0], [71.2, 256.0], [71.3, 256.0], [71.4, 257.0], [71.5, 257.0], [71.6, 258.0], [71.7, 258.0], [71.8, 259.0], [71.9, 259.0], [72.0, 259.0], [72.1, 260.0], [72.2, 260.0], [72.3, 261.0], [72.4, 261.0], [72.5, 262.0], [72.6, 262.0], [72.7, 262.0], [72.8, 262.0], [72.9, 263.0], [73.0, 263.0], [73.1, 264.0], [73.2, 264.0], [73.3, 264.0], [73.4, 265.0], [73.5, 265.0], [73.6, 265.0], [73.7, 266.0], [73.8, 266.0], [73.9, 267.0], [74.0, 267.0], [74.1, 268.0], [74.2, 268.0], [74.3, 268.0], [74.4, 269.0], [74.5, 270.0], [74.6, 270.0], [74.7, 270.0], [74.8, 271.0], [74.9, 272.0], [75.0, 272.0], [75.1, 273.0], [75.2, 273.0], [75.3, 274.0], [75.4, 274.0], [75.5, 274.0], [75.6, 275.0], [75.7, 276.0], [75.8, 276.0], [75.9, 277.0], [76.0, 277.0], [76.1, 278.0], [76.2, 278.0], [76.3, 279.0], [76.4, 279.0], [76.5, 280.0], [76.6, 280.0], [76.7, 281.0], [76.8, 281.0], [76.9, 282.0], [77.0, 282.0], [77.1, 283.0], [77.2, 283.0], [77.3, 283.0], [77.4, 283.0], [77.5, 284.0], [77.6, 284.0], [77.7, 285.0], [77.8, 285.0], [77.9, 285.0], [78.0, 286.0], [78.1, 286.0], [78.2, 287.0], [78.3, 287.0], [78.4, 288.0], [78.5, 288.0], [78.6, 289.0], [78.7, 290.0], [78.8, 290.0], [78.9, 291.0], [79.0, 292.0], [79.1, 292.0], [79.2, 292.0], [79.3, 293.0], [79.4, 293.0], [79.5, 293.0], [79.6, 294.0], [79.7, 295.0], [79.8, 295.0], [79.9, 296.0], [80.0, 296.0], [80.1, 296.0], [80.2, 298.0], [80.3, 299.0], [80.4, 299.0], [80.5, 300.0], [80.6, 300.0], [80.7, 301.0], [80.8, 301.0], [80.9, 301.0], [81.0, 302.0], [81.1, 303.0], [81.2, 303.0], [81.3, 303.0], [81.4, 304.0], [81.5, 305.0], [81.6, 305.0], [81.7, 306.0], [81.8, 306.0], [81.9, 307.0], [82.0, 307.0], [82.1, 308.0], [82.2, 309.0], [82.3, 309.0], [82.4, 310.0], [82.5, 311.0], [82.6, 312.0], [82.7, 312.0], [82.8, 313.0], [82.9, 314.0], [83.0, 314.0], [83.1, 315.0], [83.2, 316.0], [83.3, 316.0], [83.4, 317.0], [83.5, 318.0], [83.6, 319.0], [83.7, 320.0], [83.8, 320.0], [83.9, 321.0], [84.0, 321.0], [84.1, 322.0], [84.2, 323.0], [84.3, 323.0], [84.4, 324.0], [84.5, 325.0], [84.6, 326.0], [84.7, 326.0], [84.8, 326.0], [84.9, 327.0], [85.0, 328.0], [85.1, 329.0], [85.2, 330.0], [85.3, 331.0], [85.4, 332.0], [85.5, 333.0], [85.6, 333.0], [85.7, 335.0], [85.8, 335.0], [85.9, 336.0], [86.0, 337.0], [86.1, 337.0], [86.2, 338.0], [86.3, 339.0], [86.4, 339.0], [86.5, 340.0], [86.6, 341.0], [86.7, 342.0], [86.8, 343.0], [86.9, 344.0], [87.0, 345.0], [87.1, 345.0], [87.2, 346.0], [87.3, 347.0], [87.4, 348.0], [87.5, 349.0], [87.6, 349.0], [87.7, 351.0], [87.8, 352.0], [87.9, 352.0], [88.0, 355.0], [88.1, 356.0], [88.2, 357.0], [88.3, 358.0], [88.4, 360.0], [88.5, 361.0], [88.6, 362.0], [88.7, 362.0], [88.8, 363.0], [88.9, 364.0], [89.0, 366.0], [89.1, 367.0], [89.2, 368.0], [89.3, 369.0], [89.4, 370.0], [89.5, 372.0], [89.6, 373.0], [89.7, 373.0], [89.8, 375.0], [89.9, 376.0], [90.0, 377.0], [90.1, 378.0], [90.2, 379.0], [90.3, 380.0], [90.4, 382.0], [90.5, 383.0], [90.6, 385.0], [90.7, 388.0], [90.8, 389.0], [90.9, 390.0], [91.0, 393.0], [91.1, 395.0], [91.2, 397.0], [91.3, 398.0], [91.4, 400.0], [91.5, 403.0], [91.6, 405.0], [91.7, 406.0], [91.8, 408.0], [91.9, 409.0], [92.0, 412.0], [92.1, 415.0], [92.2, 416.0], [92.3, 417.0], [92.4, 420.0], [92.5, 422.0], [92.6, 423.0], [92.7, 425.0], [92.8, 427.0], [92.9, 429.0], [93.0, 433.0], [93.1, 435.0], [93.2, 440.0], [93.3, 442.0], [93.4, 444.0], [93.5, 447.0], [93.6, 450.0], [93.7, 453.0], [93.8, 456.0], [93.9, 459.0], [94.0, 461.0], [94.1, 464.0], [94.2, 467.0], [94.3, 469.0], [94.4, 473.0], [94.5, 475.0], [94.6, 477.0], [94.7, 482.0], [94.8, 485.0], [94.9, 489.0], [95.0, 497.0], [95.1, 500.0], [95.2, 506.0], [95.3, 510.0], [95.4, 514.0], [95.5, 519.0], [95.6, 527.0], [95.7, 536.0], [95.8, 541.0], [95.9, 558.0], [96.0, 562.0], [96.1, 567.0], [96.2, 582.0], [96.3, 597.0], [96.4, 612.0], [96.5, 625.0], [96.6, 634.0], [96.7, 668.0], [96.8, 692.0], [96.9, 724.0], [97.0, 768.0], [97.1, 790.0], [97.2, 817.0], [97.3, 854.0], [97.4, 885.0], [97.5, 896.0], [97.6, 914.0], [97.7, 949.0], [97.8, 969.0], [97.9, 979.0], [98.0, 1000.0], [98.1, 1017.0], [98.2, 1035.0], [98.3, 1055.0], [98.4, 1075.0], [98.5, 1121.0], [98.6, 1144.0], [98.7, 1171.0], [98.8, 1177.0], [98.9, 1224.0], [99.0, 1256.0], [99.1, 1329.0], [99.2, 1402.0], [99.3, 1485.0], [99.4, 1618.0], [99.5, 1767.0], [99.6, 1859.0], [99.7, 1953.0], [99.8, 2072.0], [99.9, 2212.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 3.0, "minX": 0.0, "maxY": 2725.0, "series": [{"data": [[0.0, 850.0], [2100.0, 5.0], [2300.0, 3.0], [2200.0, 4.0], [600.0, 35.0], [700.0, 22.0], [200.0, 1894.0], [800.0, 25.0], [900.0, 33.0], [1000.0, 31.0], [1100.0, 27.0], [300.0, 744.0], [1200.0, 15.0], [1300.0, 8.0], [1400.0, 8.0], [1500.0, 6.0], [400.0, 252.0], [100.0, 2725.0], [1600.0, 5.0], [1700.0, 4.0], [1800.0, 7.0], [1900.0, 6.0], [500.0, 83.0], [2000.0, 7.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2300.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 47.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6466.0, "series": [{"data": [[0.0, 6466.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 286.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 47.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 55.494152046783576, "minX": 1.79838288E12, "maxY": 60.0, "series": [{"data": [[1.79838294E12, 60.0], [1.79838288E12, 55.494152046783576], [1.798383E12, 58.49445865302639]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.798383E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 61.8, "minX": 1.0, "maxY": 392.25, "series": [{"data": [[2.0, 292.0], [4.0, 314.0], [5.0, 361.0], [6.0, 392.25], [7.0, 293.0], [8.0, 265.5], [9.0, 101.33333333333333], [10.0, 212.0], [11.0, 182.5], [12.0, 213.5], [13.0, 230.83333333333334], [14.0, 138.4], [15.0, 125.0], [16.0, 73.4], [18.0, 267.30769230769226], [19.0, 133.16666666666666], [20.0, 111.2], [21.0, 108.125], [22.0, 62.99999999999999], [23.0, 154.4], [24.0, 240.75], [25.0, 149.75], [26.0, 61.8], [27.0, 145.25], [28.0, 155.82352941176467], [29.0, 95.71428571428572], [30.0, 94.57142857142857], [31.0, 144.0], [32.0, 148.16666666666666], [33.0, 73.57142857142857], [34.0, 137.57142857142858], [35.0, 113.57142857142857], [36.0, 174.78947368421052], [37.0, 75.5], [38.0, 78.22222222222223], [39.0, 96.16666666666667], [40.0, 198.75], [41.0, 232.5], [42.0, 185.72727272727272], [43.0, 129.92307692307693], [44.0, 146.0], [45.0, 173.55555555555554], [46.0, 134.7894736842105], [47.0, 76.55555555555556], [48.0, 108.42857142857143], [49.0, 141.421052631579], [50.0, 230.33333333333334], [51.0, 204.34782608695653], [52.0, 94.0], [53.0, 153.70588235294122], [54.0, 170.8], [55.0, 109.99999999999999], [56.0, 114.2], [57.0, 150.82352941176467], [58.0, 312.8235294117647], [59.0, 248.82352941176472], [60.0, 245.77703242293543], [1.0, 331.0]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[58.380350051478146, 239.32534196205296]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 60.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 2619.7, "minX": 1.79838288E12, "maxY": 1639743.5, "series": [{"data": [[1.79838294E12, 1639743.5], [1.79838288E12, 941438.5166666667], [1.798383E12, 538167.5]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79838294E12, 7981.933333333333], [1.79838288E12, 4582.8], [1.798383E12, 2619.7]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.798383E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 205.22506393861897, "minX": 1.79838288E12, "maxY": 254.70397313933987, "series": [{"data": [[1.79838294E12, 254.70397313933987], [1.79838288E12, 232.03313840155954], [1.798383E12, 205.22506393861897]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.798383E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 191.06564364876394, "minX": 1.79838288E12, "maxY": 240.68746502518206, "series": [{"data": [[1.79838294E12, 240.68746502518206], [1.79838288E12, 216.0818713450292], [1.798383E12, 191.06564364876394]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.798383E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79838288E12, "maxY": 2.363547758284596, "series": [{"data": [[1.79838294E12, 1.7120872971460586], [1.79838288E12, 2.363547758284596], [1.798383E12, 0.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.798383E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 35.0, "minX": 1.79838288E12, "maxY": 2377.0, "series": [{"data": [[1.79838294E12, 2377.0], [1.79838288E12, 1618.0], [1.798383E12, 634.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79838294E12, 35.0], [1.79838288E12, 39.0], [1.798383E12, 37.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79838294E12, 378.0], [1.79838288E12, 381.8000000000002], [1.798383E12, 369.60000000000014]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79838294E12, 1727.5], [1.79838288E12, 1242.2800000000007], [1.798383E12, 535.26]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79838294E12, 205.0], [1.79838288E12, 176.0], [1.798383E12, 179.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79838294E12, 524.5], [1.79838288E12, 548.1499999999992], [1.798383E12, 460.29999999999995]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.798383E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 71.0, "minX": 4.0, "maxY": 1553.5, "series": [{"data": [[33.0, 86.0], [34.0, 1175.0], [36.0, 304.0], [39.0, 122.0], [41.0, 155.0], [43.0, 98.0], [42.0, 280.5], [45.0, 185.0], [47.0, 428.0], [48.0, 270.5], [49.0, 286.0], [51.0, 214.0], [52.0, 133.5], [53.0, 150.0], [55.0, 225.5], [57.0, 304.5], [56.0, 218.0], [59.0, 190.0], [58.0, 202.0], [61.0, 177.0], [60.0, 211.5], [62.0, 189.5], [63.0, 190.5], [4.0, 392.0], [64.0, 155.5], [67.0, 178.0], [66.0, 214.0], [65.0, 165.0], [69.0, 196.0], [70.0, 190.5], [71.0, 184.0], [68.0, 234.0], [72.0, 164.0], [74.0, 160.0], [8.0, 110.0], [10.0, 1553.5], [11.0, 144.0], [14.0, 1172.0], [17.0, 115.0], [23.0, 71.0], [24.0, 1023.0], [25.0, 96.0], [26.0, 670.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 74.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 61.0, "minX": 4.0, "maxY": 1537.5, "series": [{"data": [[33.0, 83.0], [34.0, 1113.5], [36.0, 298.5], [39.0, 113.0], [41.0, 145.0], [43.0, 86.0], [42.0, 265.5], [45.0, 182.0], [47.0, 390.0], [48.0, 250.5], [49.0, 274.0], [51.0, 202.0], [52.0, 123.5], [53.0, 148.0], [55.0, 214.5], [57.0, 302.0], [56.0, 194.0], [59.0, 180.0], [58.0, 184.5], [61.0, 164.0], [60.0, 198.0], [62.0, 174.5], [63.0, 174.0], [4.0, 384.0], [64.0, 144.0], [67.0, 166.0], [66.0, 196.0], [65.0, 158.0], [69.0, 182.0], [70.0, 175.0], [71.0, 170.0], [68.0, 226.0], [72.0, 151.0], [74.0, 141.0], [8.0, 109.5], [10.0, 1537.5], [11.0, 135.0], [14.0, 1146.0], [17.0, 107.0], [23.0, 61.0], [24.0, 990.5], [25.0, 95.0], [26.0, 658.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 74.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 19.316666666666666, "minX": 1.79838288E12, "maxY": 59.56666666666667, "series": [{"data": [[1.79838294E12, 59.56666666666667], [1.79838288E12, 34.43333333333333], [1.798383E12, 19.316666666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.798383E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 19.55, "minX": 1.79838288E12, "maxY": 59.56666666666667, "series": [{"data": [[1.79838294E12, 59.56666666666667], [1.79838288E12, 34.2], [1.798383E12, 19.55]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.798383E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 19.55, "minX": 1.79838288E12, "maxY": 59.56666666666667, "series": [{"data": [[1.79838294E12, 59.56666666666667], [1.79838288E12, 34.2], [1.798383E12, 19.55]], "isOverall": false, "label": "GET Login Page-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.798383E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 19.55, "minX": 1.79838288E12, "maxY": 59.56666666666667, "series": [{"data": [[1.79838294E12, 59.56666666666667], [1.79838288E12, 34.2], [1.798383E12, 19.55]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.798383E12, "title": "Total Transactions Per Second"}},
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

