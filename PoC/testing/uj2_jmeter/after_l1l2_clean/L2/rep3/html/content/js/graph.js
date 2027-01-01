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
        data: {"result": {"minY": 34.0, "minX": 0.0, "maxY": 1813.0, "series": [{"data": [[0.0, 34.0], [0.1, 39.0], [0.2, 42.0], [0.3, 44.0], [0.4, 44.0], [0.5, 45.0], [0.6, 46.0], [0.7, 47.0], [0.8, 48.0], [0.9, 48.0], [1.0, 49.0], [1.1, 50.0], [1.2, 51.0], [1.3, 52.0], [1.4, 52.0], [1.5, 53.0], [1.6, 53.0], [1.7, 54.0], [1.8, 55.0], [1.9, 55.0], [2.0, 56.0], [2.1, 57.0], [2.2, 58.0], [2.3, 58.0], [2.4, 59.0], [2.5, 60.0], [2.6, 60.0], [2.7, 61.0], [2.8, 61.0], [2.9, 62.0], [3.0, 62.0], [3.1, 63.0], [3.2, 63.0], [3.3, 63.0], [3.4, 64.0], [3.5, 65.0], [3.6, 65.0], [3.7, 65.0], [3.8, 66.0], [3.9, 66.0], [4.0, 67.0], [4.1, 67.0], [4.2, 68.0], [4.3, 69.0], [4.4, 69.0], [4.5, 69.0], [4.6, 69.0], [4.7, 70.0], [4.8, 70.0], [4.9, 71.0], [5.0, 71.0], [5.1, 72.0], [5.2, 72.0], [5.3, 72.0], [5.4, 73.0], [5.5, 73.0], [5.6, 73.0], [5.7, 74.0], [5.8, 74.0], [5.9, 75.0], [6.0, 75.0], [6.1, 75.0], [6.2, 76.0], [6.3, 76.0], [6.4, 77.0], [6.5, 78.0], [6.6, 78.0], [6.7, 79.0], [6.8, 79.0], [6.9, 79.0], [7.0, 80.0], [7.1, 80.0], [7.2, 80.0], [7.3, 81.0], [7.4, 81.0], [7.5, 82.0], [7.6, 82.0], [7.7, 83.0], [7.8, 83.0], [7.9, 83.0], [8.0, 84.0], [8.1, 85.0], [8.2, 85.0], [8.3, 86.0], [8.4, 86.0], [8.5, 86.0], [8.6, 86.0], [8.7, 87.0], [8.8, 87.0], [8.9, 87.0], [9.0, 88.0], [9.1, 88.0], [9.2, 88.0], [9.3, 88.0], [9.4, 89.0], [9.5, 89.0], [9.6, 89.0], [9.7, 90.0], [9.8, 90.0], [9.9, 90.0], [10.0, 91.0], [10.1, 91.0], [10.2, 91.0], [10.3, 92.0], [10.4, 92.0], [10.5, 92.0], [10.6, 93.0], [10.7, 93.0], [10.8, 93.0], [10.9, 94.0], [11.0, 94.0], [11.1, 94.0], [11.2, 95.0], [11.3, 95.0], [11.4, 95.0], [11.5, 96.0], [11.6, 96.0], [11.7, 96.0], [11.8, 97.0], [11.9, 97.0], [12.0, 97.0], [12.1, 98.0], [12.2, 98.0], [12.3, 98.0], [12.4, 99.0], [12.5, 99.0], [12.6, 99.0], [12.7, 99.0], [12.8, 100.0], [12.9, 100.0], [13.0, 100.0], [13.1, 101.0], [13.2, 101.0], [13.3, 101.0], [13.4, 102.0], [13.5, 102.0], [13.6, 102.0], [13.7, 102.0], [13.8, 103.0], [13.9, 103.0], [14.0, 103.0], [14.1, 104.0], [14.2, 104.0], [14.3, 104.0], [14.4, 105.0], [14.5, 105.0], [14.6, 105.0], [14.7, 106.0], [14.8, 106.0], [14.9, 106.0], [15.0, 106.0], [15.1, 107.0], [15.2, 107.0], [15.3, 108.0], [15.4, 108.0], [15.5, 108.0], [15.6, 108.0], [15.7, 109.0], [15.8, 109.0], [15.9, 110.0], [16.0, 110.0], [16.1, 110.0], [16.2, 110.0], [16.3, 110.0], [16.4, 111.0], [16.5, 111.0], [16.6, 112.0], [16.7, 112.0], [16.8, 112.0], [16.9, 113.0], [17.0, 113.0], [17.1, 113.0], [17.2, 114.0], [17.3, 114.0], [17.4, 114.0], [17.5, 115.0], [17.6, 115.0], [17.7, 115.0], [17.8, 115.0], [17.9, 116.0], [18.0, 116.0], [18.1, 116.0], [18.2, 116.0], [18.3, 117.0], [18.4, 117.0], [18.5, 117.0], [18.6, 118.0], [18.7, 118.0], [18.8, 118.0], [18.9, 118.0], [19.0, 119.0], [19.1, 119.0], [19.2, 119.0], [19.3, 119.0], [19.4, 120.0], [19.5, 120.0], [19.6, 120.0], [19.7, 121.0], [19.8, 121.0], [19.9, 122.0], [20.0, 122.0], [20.1, 122.0], [20.2, 122.0], [20.3, 122.0], [20.4, 123.0], [20.5, 123.0], [20.6, 123.0], [20.7, 124.0], [20.8, 124.0], [20.9, 124.0], [21.0, 124.0], [21.1, 125.0], [21.2, 125.0], [21.3, 125.0], [21.4, 126.0], [21.5, 126.0], [21.6, 126.0], [21.7, 127.0], [21.8, 127.0], [21.9, 127.0], [22.0, 128.0], [22.1, 128.0], [22.2, 128.0], [22.3, 128.0], [22.4, 129.0], [22.5, 129.0], [22.6, 129.0], [22.7, 129.0], [22.8, 130.0], [22.9, 130.0], [23.0, 130.0], [23.1, 130.0], [23.2, 131.0], [23.3, 131.0], [23.4, 131.0], [23.5, 132.0], [23.6, 132.0], [23.7, 132.0], [23.8, 133.0], [23.9, 133.0], [24.0, 133.0], [24.1, 134.0], [24.2, 134.0], [24.3, 134.0], [24.4, 134.0], [24.5, 134.0], [24.6, 135.0], [24.7, 135.0], [24.8, 135.0], [24.9, 136.0], [25.0, 136.0], [25.1, 136.0], [25.2, 136.0], [25.3, 137.0], [25.4, 137.0], [25.5, 137.0], [25.6, 137.0], [25.7, 138.0], [25.8, 138.0], [25.9, 138.0], [26.0, 138.0], [26.1, 139.0], [26.2, 139.0], [26.3, 139.0], [26.4, 140.0], [26.5, 140.0], [26.6, 140.0], [26.7, 140.0], [26.8, 141.0], [26.9, 141.0], [27.0, 141.0], [27.1, 141.0], [27.2, 142.0], [27.3, 142.0], [27.4, 142.0], [27.5, 142.0], [27.6, 143.0], [27.7, 143.0], [27.8, 143.0], [27.9, 143.0], [28.0, 144.0], [28.1, 144.0], [28.2, 144.0], [28.3, 144.0], [28.4, 145.0], [28.5, 145.0], [28.6, 145.0], [28.7, 146.0], [28.8, 146.0], [28.9, 147.0], [29.0, 147.0], [29.1, 147.0], [29.2, 148.0], [29.3, 148.0], [29.4, 148.0], [29.5, 148.0], [29.6, 148.0], [29.7, 149.0], [29.8, 149.0], [29.9, 149.0], [30.0, 149.0], [30.1, 150.0], [30.2, 150.0], [30.3, 150.0], [30.4, 150.0], [30.5, 151.0], [30.6, 151.0], [30.7, 151.0], [30.8, 151.0], [30.9, 152.0], [31.0, 152.0], [31.1, 152.0], [31.2, 152.0], [31.3, 153.0], [31.4, 153.0], [31.5, 153.0], [31.6, 153.0], [31.7, 154.0], [31.8, 154.0], [31.9, 154.0], [32.0, 154.0], [32.1, 155.0], [32.2, 155.0], [32.3, 156.0], [32.4, 156.0], [32.5, 156.0], [32.6, 156.0], [32.7, 157.0], [32.8, 157.0], [32.9, 157.0], [33.0, 157.0], [33.1, 157.0], [33.2, 158.0], [33.3, 158.0], [33.4, 158.0], [33.5, 158.0], [33.6, 158.0], [33.7, 159.0], [33.8, 159.0], [33.9, 159.0], [34.0, 159.0], [34.1, 159.0], [34.2, 160.0], [34.3, 160.0], [34.4, 160.0], [34.5, 160.0], [34.6, 161.0], [34.7, 161.0], [34.8, 161.0], [34.9, 161.0], [35.0, 162.0], [35.1, 162.0], [35.2, 162.0], [35.3, 162.0], [35.4, 163.0], [35.5, 163.0], [35.6, 163.0], [35.7, 163.0], [35.8, 164.0], [35.9, 164.0], [36.0, 164.0], [36.1, 165.0], [36.2, 165.0], [36.3, 165.0], [36.4, 165.0], [36.5, 165.0], [36.6, 166.0], [36.7, 166.0], [36.8, 166.0], [36.9, 167.0], [37.0, 167.0], [37.1, 167.0], [37.2, 167.0], [37.3, 168.0], [37.4, 168.0], [37.5, 168.0], [37.6, 168.0], [37.7, 169.0], [37.8, 169.0], [37.9, 169.0], [38.0, 169.0], [38.1, 170.0], [38.2, 170.0], [38.3, 170.0], [38.4, 171.0], [38.5, 171.0], [38.6, 171.0], [38.7, 171.0], [38.8, 172.0], [38.9, 172.0], [39.0, 172.0], [39.1, 173.0], [39.2, 173.0], [39.3, 173.0], [39.4, 173.0], [39.5, 174.0], [39.6, 174.0], [39.7, 174.0], [39.8, 174.0], [39.9, 174.0], [40.0, 174.0], [40.1, 175.0], [40.2, 175.0], [40.3, 175.0], [40.4, 175.0], [40.5, 176.0], [40.6, 176.0], [40.7, 176.0], [40.8, 176.0], [40.9, 177.0], [41.0, 177.0], [41.1, 177.0], [41.2, 178.0], [41.3, 178.0], [41.4, 178.0], [41.5, 178.0], [41.6, 179.0], [41.7, 179.0], [41.8, 179.0], [41.9, 180.0], [42.0, 180.0], [42.1, 180.0], [42.2, 180.0], [42.3, 181.0], [42.4, 181.0], [42.5, 181.0], [42.6, 181.0], [42.7, 182.0], [42.8, 182.0], [42.9, 182.0], [43.0, 182.0], [43.1, 182.0], [43.2, 183.0], [43.3, 183.0], [43.4, 183.0], [43.5, 183.0], [43.6, 184.0], [43.7, 184.0], [43.8, 185.0], [43.9, 185.0], [44.0, 186.0], [44.1, 186.0], [44.2, 186.0], [44.3, 186.0], [44.4, 186.0], [44.5, 187.0], [44.6, 187.0], [44.7, 187.0], [44.8, 187.0], [44.9, 187.0], [45.0, 187.0], [45.1, 187.0], [45.2, 188.0], [45.3, 188.0], [45.4, 188.0], [45.5, 188.0], [45.6, 189.0], [45.7, 189.0], [45.8, 189.0], [45.9, 189.0], [46.0, 190.0], [46.1, 190.0], [46.2, 190.0], [46.3, 190.0], [46.4, 190.0], [46.5, 191.0], [46.6, 191.0], [46.7, 191.0], [46.8, 191.0], [46.9, 192.0], [47.0, 192.0], [47.1, 192.0], [47.2, 192.0], [47.3, 193.0], [47.4, 193.0], [47.5, 193.0], [47.6, 194.0], [47.7, 194.0], [47.8, 194.0], [47.9, 194.0], [48.0, 195.0], [48.1, 195.0], [48.2, 196.0], [48.3, 196.0], [48.4, 196.0], [48.5, 196.0], [48.6, 197.0], [48.7, 197.0], [48.8, 197.0], [48.9, 197.0], [49.0, 198.0], [49.1, 198.0], [49.2, 198.0], [49.3, 199.0], [49.4, 199.0], [49.5, 199.0], [49.6, 200.0], [49.7, 200.0], [49.8, 200.0], [49.9, 201.0], [50.0, 201.0], [50.1, 201.0], [50.2, 201.0], [50.3, 202.0], [50.4, 202.0], [50.5, 202.0], [50.6, 202.0], [50.7, 203.0], [50.8, 203.0], [50.9, 203.0], [51.0, 204.0], [51.1, 204.0], [51.2, 204.0], [51.3, 204.0], [51.4, 205.0], [51.5, 205.0], [51.6, 205.0], [51.7, 205.0], [51.8, 206.0], [51.9, 206.0], [52.0, 206.0], [52.1, 206.0], [52.2, 207.0], [52.3, 207.0], [52.4, 207.0], [52.5, 208.0], [52.6, 208.0], [52.7, 208.0], [52.8, 209.0], [52.9, 209.0], [53.0, 209.0], [53.1, 209.0], [53.2, 210.0], [53.3, 210.0], [53.4, 210.0], [53.5, 211.0], [53.6, 211.0], [53.7, 211.0], [53.8, 211.0], [53.9, 212.0], [54.0, 212.0], [54.1, 212.0], [54.2, 213.0], [54.3, 213.0], [54.4, 213.0], [54.5, 213.0], [54.6, 213.0], [54.7, 214.0], [54.8, 214.0], [54.9, 215.0], [55.0, 215.0], [55.1, 215.0], [55.2, 215.0], [55.3, 215.0], [55.4, 216.0], [55.5, 216.0], [55.6, 216.0], [55.7, 216.0], [55.8, 217.0], [55.9, 217.0], [56.0, 217.0], [56.1, 217.0], [56.2, 217.0], [56.3, 218.0], [56.4, 218.0], [56.5, 218.0], [56.6, 218.0], [56.7, 219.0], [56.8, 219.0], [56.9, 219.0], [57.0, 220.0], [57.1, 220.0], [57.2, 220.0], [57.3, 220.0], [57.4, 221.0], [57.5, 221.0], [57.6, 221.0], [57.7, 222.0], [57.8, 222.0], [57.9, 222.0], [58.0, 222.0], [58.1, 223.0], [58.2, 223.0], [58.3, 223.0], [58.4, 224.0], [58.5, 224.0], [58.6, 224.0], [58.7, 224.0], [58.8, 225.0], [58.9, 225.0], [59.0, 225.0], [59.1, 225.0], [59.2, 226.0], [59.3, 226.0], [59.4, 226.0], [59.5, 227.0], [59.6, 227.0], [59.7, 227.0], [59.8, 227.0], [59.9, 228.0], [60.0, 228.0], [60.1, 228.0], [60.2, 229.0], [60.3, 229.0], [60.4, 229.0], [60.5, 230.0], [60.6, 230.0], [60.7, 230.0], [60.8, 231.0], [60.9, 231.0], [61.0, 231.0], [61.1, 232.0], [61.2, 232.0], [61.3, 232.0], [61.4, 233.0], [61.5, 233.0], [61.6, 233.0], [61.7, 234.0], [61.8, 234.0], [61.9, 234.0], [62.0, 235.0], [62.1, 235.0], [62.2, 235.0], [62.3, 235.0], [62.4, 235.0], [62.5, 236.0], [62.6, 236.0], [62.7, 237.0], [62.8, 237.0], [62.9, 237.0], [63.0, 237.0], [63.1, 238.0], [63.2, 238.0], [63.3, 238.0], [63.4, 239.0], [63.5, 239.0], [63.6, 239.0], [63.7, 239.0], [63.8, 239.0], [63.9, 240.0], [64.0, 240.0], [64.1, 240.0], [64.2, 240.0], [64.3, 241.0], [64.4, 241.0], [64.5, 241.0], [64.6, 242.0], [64.7, 242.0], [64.8, 243.0], [64.9, 243.0], [65.0, 243.0], [65.1, 243.0], [65.2, 244.0], [65.3, 244.0], [65.4, 244.0], [65.5, 244.0], [65.6, 245.0], [65.7, 245.0], [65.8, 245.0], [65.9, 246.0], [66.0, 246.0], [66.1, 246.0], [66.2, 247.0], [66.3, 247.0], [66.4, 247.0], [66.5, 248.0], [66.6, 248.0], [66.7, 248.0], [66.8, 248.0], [66.9, 248.0], [67.0, 249.0], [67.1, 249.0], [67.2, 249.0], [67.3, 249.0], [67.4, 250.0], [67.5, 250.0], [67.6, 250.0], [67.7, 250.0], [67.8, 250.0], [67.9, 251.0], [68.0, 251.0], [68.1, 251.0], [68.2, 251.0], [68.3, 252.0], [68.4, 252.0], [68.5, 253.0], [68.6, 253.0], [68.7, 253.0], [68.8, 253.0], [68.9, 254.0], [69.0, 254.0], [69.1, 254.0], [69.2, 254.0], [69.3, 255.0], [69.4, 255.0], [69.5, 255.0], [69.6, 256.0], [69.7, 256.0], [69.8, 256.0], [69.9, 257.0], [70.0, 257.0], [70.1, 258.0], [70.2, 258.0], [70.3, 258.0], [70.4, 258.0], [70.5, 259.0], [70.6, 259.0], [70.7, 259.0], [70.8, 259.0], [70.9, 259.0], [71.0, 260.0], [71.1, 260.0], [71.2, 260.0], [71.3, 261.0], [71.4, 261.0], [71.5, 261.0], [71.6, 262.0], [71.7, 262.0], [71.8, 262.0], [71.9, 263.0], [72.0, 263.0], [72.1, 263.0], [72.2, 264.0], [72.3, 264.0], [72.4, 264.0], [72.5, 265.0], [72.6, 265.0], [72.7, 265.0], [72.8, 265.0], [72.9, 266.0], [73.0, 266.0], [73.1, 267.0], [73.2, 267.0], [73.3, 267.0], [73.4, 268.0], [73.5, 268.0], [73.6, 268.0], [73.7, 269.0], [73.8, 270.0], [73.9, 270.0], [74.0, 270.0], [74.1, 271.0], [74.2, 271.0], [74.3, 271.0], [74.4, 271.0], [74.5, 272.0], [74.6, 272.0], [74.7, 272.0], [74.8, 273.0], [74.9, 273.0], [75.0, 273.0], [75.1, 274.0], [75.2, 274.0], [75.3, 275.0], [75.4, 275.0], [75.5, 275.0], [75.6, 276.0], [75.7, 276.0], [75.8, 276.0], [75.9, 277.0], [76.0, 277.0], [76.1, 278.0], [76.2, 278.0], [76.3, 278.0], [76.4, 278.0], [76.5, 279.0], [76.6, 279.0], [76.7, 279.0], [76.8, 280.0], [76.9, 280.0], [77.0, 280.0], [77.1, 281.0], [77.2, 281.0], [77.3, 281.0], [77.4, 282.0], [77.5, 282.0], [77.6, 283.0], [77.7, 283.0], [77.8, 284.0], [77.9, 284.0], [78.0, 284.0], [78.1, 285.0], [78.2, 286.0], [78.3, 287.0], [78.4, 287.0], [78.5, 287.0], [78.6, 288.0], [78.7, 288.0], [78.8, 289.0], [78.9, 289.0], [79.0, 289.0], [79.1, 290.0], [79.2, 290.0], [79.3, 290.0], [79.4, 291.0], [79.5, 292.0], [79.6, 292.0], [79.7, 292.0], [79.8, 293.0], [79.9, 294.0], [80.0, 294.0], [80.1, 295.0], [80.2, 295.0], [80.3, 296.0], [80.4, 296.0], [80.5, 297.0], [80.6, 297.0], [80.7, 298.0], [80.8, 299.0], [80.9, 299.0], [81.0, 299.0], [81.1, 300.0], [81.2, 300.0], [81.3, 301.0], [81.4, 302.0], [81.5, 302.0], [81.6, 302.0], [81.7, 303.0], [81.8, 303.0], [81.9, 304.0], [82.0, 305.0], [82.1, 305.0], [82.2, 306.0], [82.3, 307.0], [82.4, 307.0], [82.5, 308.0], [82.6, 308.0], [82.7, 309.0], [82.8, 310.0], [82.9, 310.0], [83.0, 311.0], [83.1, 312.0], [83.2, 312.0], [83.3, 313.0], [83.4, 313.0], [83.5, 314.0], [83.6, 315.0], [83.7, 316.0], [83.8, 317.0], [83.9, 318.0], [84.0, 319.0], [84.1, 319.0], [84.2, 320.0], [84.3, 321.0], [84.4, 321.0], [84.5, 322.0], [84.6, 322.0], [84.7, 323.0], [84.8, 323.0], [84.9, 324.0], [85.0, 325.0], [85.1, 325.0], [85.2, 326.0], [85.3, 327.0], [85.4, 328.0], [85.5, 329.0], [85.6, 329.0], [85.7, 330.0], [85.8, 331.0], [85.9, 331.0], [86.0, 332.0], [86.1, 333.0], [86.2, 334.0], [86.3, 334.0], [86.4, 335.0], [86.5, 336.0], [86.6, 337.0], [86.7, 338.0], [86.8, 340.0], [86.9, 341.0], [87.0, 342.0], [87.1, 343.0], [87.2, 345.0], [87.3, 346.0], [87.4, 347.0], [87.5, 348.0], [87.6, 349.0], [87.7, 351.0], [87.8, 351.0], [87.9, 352.0], [88.0, 352.0], [88.1, 354.0], [88.2, 355.0], [88.3, 356.0], [88.4, 357.0], [88.5, 358.0], [88.6, 359.0], [88.7, 359.0], [88.8, 360.0], [88.9, 361.0], [89.0, 361.0], [89.1, 362.0], [89.2, 365.0], [89.3, 366.0], [89.4, 367.0], [89.5, 368.0], [89.6, 369.0], [89.7, 370.0], [89.8, 371.0], [89.9, 372.0], [90.0, 373.0], [90.1, 375.0], [90.2, 375.0], [90.3, 377.0], [90.4, 378.0], [90.5, 379.0], [90.6, 381.0], [90.7, 382.0], [90.8, 383.0], [90.9, 385.0], [91.0, 387.0], [91.1, 388.0], [91.2, 390.0], [91.3, 391.0], [91.4, 394.0], [91.5, 395.0], [91.6, 399.0], [91.7, 400.0], [91.8, 404.0], [91.9, 405.0], [92.0, 408.0], [92.1, 410.0], [92.2, 412.0], [92.3, 415.0], [92.4, 419.0], [92.5, 422.0], [92.6, 425.0], [92.7, 430.0], [92.8, 432.0], [92.9, 435.0], [93.0, 438.0], [93.1, 440.0], [93.2, 446.0], [93.3, 450.0], [93.4, 453.0], [93.5, 455.0], [93.6, 459.0], [93.7, 462.0], [93.8, 468.0], [93.9, 469.0], [94.0, 477.0], [94.1, 485.0], [94.2, 490.0], [94.3, 494.0], [94.4, 504.0], [94.5, 512.0], [94.6, 516.0], [94.7, 523.0], [94.8, 534.0], [94.9, 543.0], [95.0, 553.0], [95.1, 559.0], [95.2, 570.0], [95.3, 575.0], [95.4, 584.0], [95.5, 594.0], [95.6, 603.0], [95.7, 610.0], [95.8, 623.0], [95.9, 635.0], [96.0, 642.0], [96.1, 661.0], [96.2, 669.0], [96.3, 678.0], [96.4, 681.0], [96.5, 690.0], [96.6, 699.0], [96.7, 705.0], [96.8, 709.0], [96.9, 716.0], [97.0, 722.0], [97.1, 732.0], [97.2, 735.0], [97.3, 742.0], [97.4, 749.0], [97.5, 763.0], [97.6, 780.0], [97.7, 794.0], [97.8, 818.0], [97.9, 837.0], [98.0, 853.0], [98.1, 869.0], [98.2, 886.0], [98.3, 907.0], [98.4, 924.0], [98.5, 972.0], [98.6, 1013.0], [98.7, 1037.0], [98.8, 1058.0], [98.9, 1071.0], [99.0, 1081.0], [99.1, 1116.0], [99.2, 1149.0], [99.3, 1371.0], [99.4, 1504.0], [99.5, 1543.0], [99.6, 1579.0], [99.7, 1663.0], [99.8, 1684.0], [99.9, 1704.0], [100.0, 1813.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2491.0, "series": [{"data": [[0.0, 858.0], [600.0, 71.0], [700.0, 79.0], [200.0, 2123.0], [800.0, 32.0], [900.0, 20.0], [1000.0, 37.0], [1100.0, 9.0], [300.0, 720.0], [1200.0, 2.0], [1300.0, 4.0], [1400.0, 5.0], [1500.0, 17.0], [100.0, 2491.0], [400.0, 181.0], [1600.0, 16.0], [1700.0, 7.0], [1800.0, 1.0], [500.0, 82.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1800.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 41.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6373.0, "series": [{"data": [[0.0, 6373.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 341.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 41.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 25.329608938547487, "minX": 1.79846256E12, "maxY": 59.43252139565505, "series": [{"data": [[1.79846256E12, 25.329608938547487], [1.79846262E12, 59.17524024872809], [1.79846268E12, 59.43252139565505]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846268E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 60.0, "minX": 2.0, "maxY": 1003.0, "series": [{"data": [[2.0, 252.5], [4.0, 275.3333333333333], [5.0, 680.0], [7.0, 275.5], [8.0, 661.0], [9.0, 112.33333333333333], [10.0, 267.0], [12.0, 204.6], [13.0, 83.25], [14.0, 634.5], [15.0, 86.5], [16.0, 85.33333333333333], [17.0, 84.99999999999999], [18.0, 62.333333333333336], [19.0, 353.0], [20.0, 742.7777777777778], [21.0, 228.10000000000002], [22.0, 92.0], [23.0, 491.42857142857144], [24.0, 284.25], [25.0, 220.33333333333334], [26.0, 281.0], [27.0, 307.1666666666667], [28.0, 245.72727272727275], [29.0, 219.9090909090909], [30.0, 258.375], [31.0, 66.16666666666666], [32.0, 489.125], [33.0, 249.6], [34.0, 173.53333333333333], [35.0, 601.8888888888889], [36.0, 428.4], [37.0, 209.73684210526318], [38.0, 301.3], [39.0, 303.57142857142856], [40.0, 96.4], [41.0, 397.8125], [42.0, 284.52631578947364], [43.0, 328.0], [44.0, 289.125], [45.0, 233.95454545454544], [46.0, 74.6153846153846], [47.0, 71.875], [48.0, 246.22222222222223], [49.0, 318.0], [50.0, 737.0], [51.0, 511.9642857142857], [52.0, 218.33333333333331], [53.0, 1003.0], [54.0, 402.91666666666663], [55.0, 329.50000000000006], [56.0, 404.71875000000006], [57.0, 60.0], [58.0, 348.66666666666663], [59.0, 197.3125], [60.0, 232.63089716935838]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[58.393930421909765, 238.74626202812738]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 60.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 399.76666666666665, "minX": 1.79846256E12, "maxY": 1623210.7333333334, "series": [{"data": [[1.79846256E12, 82120.65], [1.79846262E12, 1623210.7333333334], [1.79846268E12, 1393814.2]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79846256E12, 399.76666666666665], [1.79846262E12, 7901.533333333334], [1.79846268E12, 6784.866666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846268E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 109.22346368715088, "minX": 1.79846256E12, "maxY": 245.54048716260704, "series": [{"data": [[1.79846256E12, 109.22346368715088], [1.79846262E12, 239.46523459581695], [1.79846268E12, 245.54048716260704]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846268E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 103.29050279329603, "minX": 1.79846256E12, "maxY": 230.79986833443084, "series": [{"data": [[1.79846256E12, 103.29050279329603], [1.79846262E12, 225.64273600904465], [1.79846268E12, 230.79986833443084]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846268E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 1.140223831468071, "minX": 1.79846256E12, "maxY": 10.318435754189945, "series": [{"data": [[1.79846256E12, 10.318435754189945], [1.79846262E12, 1.7354437535330713], [1.79846268E12, 1.140223831468071]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846268E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 34.0, "minX": 1.79846256E12, "maxY": 1813.0, "series": [{"data": [[1.79846256E12, 418.0], [1.79846262E12, 1197.0], [1.79846268E12, 1813.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79846256E12, 38.0], [1.79846262E12, 37.0], [1.79846268E12, 34.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79846256E12, 208.0], [1.79846262E12, 404.0], [1.79846268E12, 354.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79846256E12, 363.5999999999992], [1.79846262E12, 1023.9800000000023], [1.79846268E12, 1568.1000000000013]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79846256E12, 89.0], [1.79846262E12, 201.0], [1.79846268E12, 207.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79846256E12, 259.0], [1.79846262E12, 594.0999999999995], [1.79846268E12, 473.0499999999997]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846268E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 71.0, "minX": 2.0, "maxY": 1058.5, "series": [{"data": [[2.0, 200.5], [37.0, 141.0], [36.0, 1058.5], [39.0, 238.0], [41.0, 381.0], [42.0, 117.5], [43.0, 367.0], [45.0, 211.0], [46.0, 374.0], [47.0, 190.0], [49.0, 226.0], [51.0, 164.0], [53.0, 277.5], [52.0, 119.5], [55.0, 227.5], [54.0, 255.0], [57.0, 152.0], [56.0, 322.0], [58.0, 249.5], [59.0, 194.5], [61.0, 237.0], [60.0, 167.0], [63.0, 173.0], [62.0, 220.0], [64.0, 205.5], [65.0, 167.5], [66.0, 191.0], [67.0, 246.0], [70.0, 210.0], [69.0, 175.0], [68.0, 217.0], [72.0, 179.0], [74.0, 175.5], [6.0, 147.0], [7.0, 354.0], [12.0, 85.0], [14.0, 90.0], [15.0, 1037.0], [22.0, 71.0], [23.0, 88.0], [25.0, 263.5], [26.0, 212.5], [29.0, 84.0], [30.0, 85.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 74.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 61.0, "minX": 2.0, "maxY": 1037.5, "series": [{"data": [[2.0, 198.0], [37.0, 125.0], [36.0, 1037.5], [39.0, 224.0], [41.0, 370.0], [42.0, 115.5], [43.0, 358.0], [45.0, 183.5], [46.0, 371.0], [47.0, 172.0], [49.0, 217.0], [51.0, 163.0], [53.0, 257.0], [52.0, 111.0], [55.0, 211.5], [54.0, 238.5], [57.0, 143.5], [56.0, 302.0], [58.0, 228.5], [59.0, 180.0], [61.0, 227.5], [60.0, 157.0], [63.0, 160.0], [62.0, 205.5], [64.0, 194.5], [65.0, 148.0], [66.0, 181.0], [67.0, 230.0], [70.0, 192.5], [69.0, 159.0], [68.0, 202.5], [72.0, 178.0], [74.0, 160.0], [6.0, 141.0], [7.0, 349.0], [12.0, 61.0], [14.0, 85.5], [15.0, 1029.0], [22.0, 64.5], [23.0, 80.0], [25.0, 251.0], [26.0, 199.0], [29.0, 78.0], [30.0, 84.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 74.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 3.1666666666666665, "minX": 1.79846256E12, "maxY": 58.95, "series": [{"data": [[1.79846256E12, 3.1666666666666665], [1.79846262E12, 58.95], [1.79846268E12, 50.46666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846268E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 2.9833333333333334, "minX": 1.79846256E12, "maxY": 58.96666666666667, "series": [{"data": [[1.79846256E12, 2.9833333333333334], [1.79846262E12, 58.96666666666667], [1.79846268E12, 50.63333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79846268E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 2.9833333333333334, "minX": 1.79846256E12, "maxY": 58.96666666666667, "series": [{"data": [[1.79846256E12, 2.9833333333333334], [1.79846262E12, 58.96666666666667], [1.79846268E12, 50.63333333333333]], "isOverall": false, "label": "GET Login Page-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846268E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 2.9833333333333334, "minX": 1.79846256E12, "maxY": 58.96666666666667, "series": [{"data": [[1.79846256E12, 2.9833333333333334], [1.79846262E12, 58.96666666666667], [1.79846268E12, 50.63333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79846268E12, "title": "Total Transactions Per Second"}},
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

