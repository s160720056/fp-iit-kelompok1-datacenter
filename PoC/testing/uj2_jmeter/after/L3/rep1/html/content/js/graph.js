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
        data: {"result": {"minY": 37.0, "minX": 0.0, "maxY": 2984.0, "series": [{"data": [[0.0, 37.0], [0.1, 48.0], [0.2, 56.0], [0.3, 60.0], [0.4, 65.0], [0.5, 70.0], [0.6, 73.0], [0.7, 76.0], [0.8, 79.0], [0.9, 87.0], [1.0, 90.0], [1.1, 94.0], [1.2, 96.0], [1.3, 99.0], [1.4, 101.0], [1.5, 103.0], [1.6, 105.0], [1.7, 110.0], [1.8, 112.0], [1.9, 115.0], [2.0, 117.0], [2.1, 120.0], [2.2, 123.0], [2.3, 126.0], [2.4, 128.0], [2.5, 131.0], [2.6, 135.0], [2.7, 139.0], [2.8, 141.0], [2.9, 143.0], [3.0, 146.0], [3.1, 147.0], [3.2, 149.0], [3.3, 151.0], [3.4, 153.0], [3.5, 155.0], [3.6, 158.0], [3.7, 160.0], [3.8, 162.0], [3.9, 165.0], [4.0, 166.0], [4.1, 169.0], [4.2, 173.0], [4.3, 176.0], [4.4, 179.0], [4.5, 180.0], [4.6, 182.0], [4.7, 185.0], [4.8, 188.0], [4.9, 193.0], [5.0, 196.0], [5.1, 199.0], [5.2, 201.0], [5.3, 204.0], [5.4, 207.0], [5.5, 209.0], [5.6, 211.0], [5.7, 214.0], [5.8, 215.0], [5.9, 217.0], [6.0, 219.0], [6.1, 221.0], [6.2, 222.0], [6.3, 224.0], [6.4, 225.0], [6.5, 227.0], [6.6, 229.0], [6.7, 231.0], [6.8, 232.0], [6.9, 233.0], [7.0, 235.0], [7.1, 236.0], [7.2, 238.0], [7.3, 239.0], [7.4, 240.0], [7.5, 241.0], [7.6, 242.0], [7.7, 243.0], [7.8, 244.0], [7.9, 246.0], [8.0, 247.0], [8.1, 248.0], [8.2, 249.0], [8.3, 250.0], [8.4, 251.0], [8.5, 253.0], [8.6, 254.0], [8.7, 256.0], [8.8, 257.0], [8.9, 258.0], [9.0, 259.0], [9.1, 260.0], [9.2, 261.0], [9.3, 262.0], [9.4, 262.0], [9.5, 263.0], [9.6, 264.0], [9.7, 265.0], [9.8, 266.0], [9.9, 267.0], [10.0, 268.0], [10.1, 268.0], [10.2, 269.0], [10.3, 271.0], [10.4, 271.0], [10.5, 272.0], [10.6, 273.0], [10.7, 274.0], [10.8, 275.0], [10.9, 276.0], [11.0, 277.0], [11.1, 279.0], [11.2, 280.0], [11.3, 280.0], [11.4, 282.0], [11.5, 283.0], [11.6, 284.0], [11.7, 285.0], [11.8, 286.0], [11.9, 287.0], [12.0, 288.0], [12.1, 289.0], [12.2, 289.0], [12.3, 290.0], [12.4, 291.0], [12.5, 292.0], [12.6, 294.0], [12.7, 295.0], [12.8, 296.0], [12.9, 298.0], [13.0, 298.0], [13.1, 299.0], [13.2, 300.0], [13.3, 301.0], [13.4, 302.0], [13.5, 304.0], [13.6, 304.0], [13.7, 306.0], [13.8, 307.0], [13.9, 307.0], [14.0, 308.0], [14.1, 310.0], [14.2, 311.0], [14.3, 312.0], [14.4, 314.0], [14.5, 315.0], [14.6, 316.0], [14.7, 317.0], [14.8, 318.0], [14.9, 319.0], [15.0, 320.0], [15.1, 321.0], [15.2, 322.0], [15.3, 323.0], [15.4, 324.0], [15.5, 324.0], [15.6, 325.0], [15.7, 326.0], [15.8, 327.0], [15.9, 327.0], [16.0, 328.0], [16.1, 330.0], [16.2, 330.0], [16.3, 331.0], [16.4, 332.0], [16.5, 333.0], [16.6, 333.0], [16.7, 335.0], [16.8, 335.0], [16.9, 336.0], [17.0, 337.0], [17.1, 338.0], [17.2, 339.0], [17.3, 339.0], [17.4, 340.0], [17.5, 341.0], [17.6, 342.0], [17.7, 343.0], [17.8, 343.0], [17.9, 344.0], [18.0, 345.0], [18.1, 345.0], [18.2, 346.0], [18.3, 347.0], [18.4, 347.0], [18.5, 348.0], [18.6, 349.0], [18.7, 349.0], [18.8, 350.0], [18.9, 351.0], [19.0, 352.0], [19.1, 353.0], [19.2, 354.0], [19.3, 354.0], [19.4, 355.0], [19.5, 356.0], [19.6, 356.0], [19.7, 357.0], [19.8, 358.0], [19.9, 358.0], [20.0, 359.0], [20.1, 360.0], [20.2, 361.0], [20.3, 361.0], [20.4, 362.0], [20.5, 362.0], [20.6, 363.0], [20.7, 364.0], [20.8, 365.0], [20.9, 365.0], [21.0, 366.0], [21.1, 367.0], [21.2, 367.0], [21.3, 367.0], [21.4, 368.0], [21.5, 368.0], [21.6, 369.0], [21.7, 370.0], [21.8, 370.0], [21.9, 371.0], [22.0, 372.0], [22.1, 373.0], [22.2, 373.0], [22.3, 374.0], [22.4, 374.0], [22.5, 375.0], [22.6, 376.0], [22.7, 376.0], [22.8, 376.0], [22.9, 377.0], [23.0, 378.0], [23.1, 379.0], [23.2, 379.0], [23.3, 380.0], [23.4, 381.0], [23.5, 382.0], [23.6, 382.0], [23.7, 383.0], [23.8, 383.0], [23.9, 384.0], [24.0, 384.0], [24.1, 385.0], [24.2, 386.0], [24.3, 387.0], [24.4, 388.0], [24.5, 388.0], [24.6, 389.0], [24.7, 389.0], [24.8, 390.0], [24.9, 391.0], [25.0, 391.0], [25.1, 392.0], [25.2, 393.0], [25.3, 393.0], [25.4, 394.0], [25.5, 394.0], [25.6, 395.0], [25.7, 396.0], [25.8, 397.0], [25.9, 397.0], [26.0, 398.0], [26.1, 399.0], [26.2, 399.0], [26.3, 400.0], [26.4, 400.0], [26.5, 401.0], [26.6, 402.0], [26.7, 403.0], [26.8, 403.0], [26.9, 404.0], [27.0, 404.0], [27.1, 405.0], [27.2, 406.0], [27.3, 406.0], [27.4, 407.0], [27.5, 407.0], [27.6, 408.0], [27.7, 409.0], [27.8, 409.0], [27.9, 410.0], [28.0, 410.0], [28.1, 411.0], [28.2, 411.0], [28.3, 412.0], [28.4, 412.0], [28.5, 413.0], [28.6, 414.0], [28.7, 415.0], [28.8, 415.0], [28.9, 416.0], [29.0, 417.0], [29.1, 417.0], [29.2, 418.0], [29.3, 418.0], [29.4, 419.0], [29.5, 420.0], [29.6, 420.0], [29.7, 421.0], [29.8, 422.0], [29.9, 423.0], [30.0, 423.0], [30.1, 424.0], [30.2, 424.0], [30.3, 425.0], [30.4, 425.0], [30.5, 426.0], [30.6, 426.0], [30.7, 427.0], [30.8, 427.0], [30.9, 428.0], [31.0, 429.0], [31.1, 430.0], [31.2, 431.0], [31.3, 432.0], [31.4, 432.0], [31.5, 433.0], [31.6, 434.0], [31.7, 435.0], [31.8, 435.0], [31.9, 436.0], [32.0, 436.0], [32.1, 437.0], [32.2, 438.0], [32.3, 439.0], [32.4, 439.0], [32.5, 440.0], [32.6, 441.0], [32.7, 442.0], [32.8, 443.0], [32.9, 443.0], [33.0, 443.0], [33.1, 444.0], [33.2, 445.0], [33.3, 445.0], [33.4, 446.0], [33.5, 447.0], [33.6, 447.0], [33.7, 448.0], [33.8, 449.0], [33.9, 449.0], [34.0, 450.0], [34.1, 450.0], [34.2, 451.0], [34.3, 452.0], [34.4, 452.0], [34.5, 453.0], [34.6, 453.0], [34.7, 454.0], [34.8, 455.0], [34.9, 455.0], [35.0, 456.0], [35.1, 457.0], [35.2, 457.0], [35.3, 458.0], [35.4, 459.0], [35.5, 459.0], [35.6, 460.0], [35.7, 460.0], [35.8, 461.0], [35.9, 462.0], [36.0, 462.0], [36.1, 463.0], [36.2, 463.0], [36.3, 464.0], [36.4, 465.0], [36.5, 466.0], [36.6, 467.0], [36.7, 467.0], [36.8, 468.0], [36.9, 469.0], [37.0, 469.0], [37.1, 470.0], [37.2, 470.0], [37.3, 471.0], [37.4, 471.0], [37.5, 472.0], [37.6, 473.0], [37.7, 474.0], [37.8, 474.0], [37.9, 475.0], [38.0, 476.0], [38.1, 477.0], [38.2, 477.0], [38.3, 478.0], [38.4, 479.0], [38.5, 479.0], [38.6, 480.0], [38.7, 481.0], [38.8, 481.0], [38.9, 482.0], [39.0, 482.0], [39.1, 483.0], [39.2, 483.0], [39.3, 484.0], [39.4, 484.0], [39.5, 485.0], [39.6, 485.0], [39.7, 486.0], [39.8, 487.0], [39.9, 488.0], [40.0, 488.0], [40.1, 489.0], [40.2, 490.0], [40.3, 490.0], [40.4, 491.0], [40.5, 491.0], [40.6, 492.0], [40.7, 493.0], [40.8, 493.0], [40.9, 494.0], [41.0, 494.0], [41.1, 495.0], [41.2, 496.0], [41.3, 496.0], [41.4, 497.0], [41.5, 498.0], [41.6, 498.0], [41.7, 499.0], [41.8, 500.0], [41.9, 501.0], [42.0, 501.0], [42.1, 502.0], [42.2, 503.0], [42.3, 503.0], [42.4, 504.0], [42.5, 504.0], [42.6, 505.0], [42.7, 505.0], [42.8, 506.0], [42.9, 508.0], [43.0, 509.0], [43.1, 510.0], [43.2, 511.0], [43.3, 511.0], [43.4, 512.0], [43.5, 512.0], [43.6, 513.0], [43.7, 514.0], [43.8, 515.0], [43.9, 516.0], [44.0, 517.0], [44.1, 518.0], [44.2, 519.0], [44.3, 519.0], [44.4, 520.0], [44.5, 521.0], [44.6, 521.0], [44.7, 522.0], [44.8, 522.0], [44.9, 523.0], [45.0, 524.0], [45.1, 525.0], [45.2, 526.0], [45.3, 526.0], [45.4, 527.0], [45.5, 528.0], [45.6, 528.0], [45.7, 529.0], [45.8, 530.0], [45.9, 530.0], [46.0, 531.0], [46.1, 532.0], [46.2, 533.0], [46.3, 533.0], [46.4, 534.0], [46.5, 535.0], [46.6, 536.0], [46.7, 536.0], [46.8, 538.0], [46.9, 538.0], [47.0, 539.0], [47.1, 539.0], [47.2, 540.0], [47.3, 541.0], [47.4, 541.0], [47.5, 542.0], [47.6, 543.0], [47.7, 543.0], [47.8, 544.0], [47.9, 545.0], [48.0, 546.0], [48.1, 546.0], [48.2, 547.0], [48.3, 548.0], [48.4, 549.0], [48.5, 550.0], [48.6, 551.0], [48.7, 551.0], [48.8, 552.0], [48.9, 553.0], [49.0, 553.0], [49.1, 554.0], [49.2, 555.0], [49.3, 555.0], [49.4, 556.0], [49.5, 557.0], [49.6, 558.0], [49.7, 559.0], [49.8, 560.0], [49.9, 561.0], [50.0, 562.0], [50.1, 563.0], [50.2, 564.0], [50.3, 565.0], [50.4, 566.0], [50.5, 566.0], [50.6, 567.0], [50.7, 568.0], [50.8, 569.0], [50.9, 570.0], [51.0, 570.0], [51.1, 571.0], [51.2, 571.0], [51.3, 572.0], [51.4, 573.0], [51.5, 574.0], [51.6, 575.0], [51.7, 576.0], [51.8, 577.0], [51.9, 578.0], [52.0, 578.0], [52.1, 579.0], [52.2, 580.0], [52.3, 581.0], [52.4, 582.0], [52.5, 584.0], [52.6, 584.0], [52.7, 585.0], [52.8, 586.0], [52.9, 587.0], [53.0, 588.0], [53.1, 589.0], [53.2, 590.0], [53.3, 592.0], [53.4, 593.0], [53.5, 594.0], [53.6, 596.0], [53.7, 597.0], [53.8, 598.0], [53.9, 599.0], [54.0, 599.0], [54.1, 600.0], [54.2, 601.0], [54.3, 602.0], [54.4, 603.0], [54.5, 604.0], [54.6, 605.0], [54.7, 606.0], [54.8, 608.0], [54.9, 609.0], [55.0, 610.0], [55.1, 611.0], [55.2, 612.0], [55.3, 613.0], [55.4, 614.0], [55.5, 616.0], [55.6, 617.0], [55.7, 619.0], [55.8, 620.0], [55.9, 621.0], [56.0, 622.0], [56.1, 623.0], [56.2, 624.0], [56.3, 625.0], [56.4, 626.0], [56.5, 627.0], [56.6, 628.0], [56.7, 629.0], [56.8, 630.0], [56.9, 630.0], [57.0, 631.0], [57.1, 632.0], [57.2, 633.0], [57.3, 634.0], [57.4, 635.0], [57.5, 637.0], [57.6, 637.0], [57.7, 639.0], [57.8, 640.0], [57.9, 641.0], [58.0, 642.0], [58.1, 643.0], [58.2, 644.0], [58.3, 645.0], [58.4, 646.0], [58.5, 647.0], [58.6, 648.0], [58.7, 648.0], [58.8, 650.0], [58.9, 651.0], [59.0, 652.0], [59.1, 653.0], [59.2, 654.0], [59.3, 655.0], [59.4, 656.0], [59.5, 657.0], [59.6, 659.0], [59.7, 660.0], [59.8, 661.0], [59.9, 662.0], [60.0, 663.0], [60.1, 664.0], [60.2, 665.0], [60.3, 666.0], [60.4, 667.0], [60.5, 668.0], [60.6, 669.0], [60.7, 670.0], [60.8, 672.0], [60.9, 673.0], [61.0, 674.0], [61.1, 675.0], [61.2, 676.0], [61.3, 677.0], [61.4, 678.0], [61.5, 679.0], [61.6, 680.0], [61.7, 681.0], [61.8, 682.0], [61.9, 684.0], [62.0, 684.0], [62.1, 685.0], [62.2, 686.0], [62.3, 687.0], [62.4, 688.0], [62.5, 688.0], [62.6, 691.0], [62.7, 691.0], [62.8, 693.0], [62.9, 694.0], [63.0, 694.0], [63.1, 696.0], [63.2, 698.0], [63.3, 699.0], [63.4, 700.0], [63.5, 701.0], [63.6, 702.0], [63.7, 703.0], [63.8, 704.0], [63.9, 706.0], [64.0, 707.0], [64.1, 708.0], [64.2, 709.0], [64.3, 710.0], [64.4, 711.0], [64.5, 712.0], [64.6, 713.0], [64.7, 715.0], [64.8, 717.0], [64.9, 718.0], [65.0, 718.0], [65.1, 719.0], [65.2, 720.0], [65.3, 722.0], [65.4, 723.0], [65.5, 724.0], [65.6, 726.0], [65.7, 726.0], [65.8, 728.0], [65.9, 728.0], [66.0, 730.0], [66.1, 731.0], [66.2, 732.0], [66.3, 734.0], [66.4, 735.0], [66.5, 737.0], [66.6, 738.0], [66.7, 740.0], [66.8, 741.0], [66.9, 742.0], [67.0, 744.0], [67.1, 745.0], [67.2, 746.0], [67.3, 748.0], [67.4, 748.0], [67.5, 749.0], [67.6, 750.0], [67.7, 751.0], [67.8, 752.0], [67.9, 754.0], [68.0, 755.0], [68.1, 756.0], [68.2, 758.0], [68.3, 758.0], [68.4, 760.0], [68.5, 761.0], [68.6, 763.0], [68.7, 764.0], [68.8, 766.0], [68.9, 768.0], [69.0, 769.0], [69.1, 771.0], [69.2, 772.0], [69.3, 774.0], [69.4, 775.0], [69.5, 777.0], [69.6, 780.0], [69.7, 781.0], [69.8, 783.0], [69.9, 785.0], [70.0, 787.0], [70.1, 788.0], [70.2, 790.0], [70.3, 792.0], [70.4, 794.0], [70.5, 796.0], [70.6, 797.0], [70.7, 799.0], [70.8, 801.0], [70.9, 803.0], [71.0, 805.0], [71.1, 807.0], [71.2, 809.0], [71.3, 811.0], [71.4, 812.0], [71.5, 814.0], [71.6, 815.0], [71.7, 817.0], [71.8, 819.0], [71.9, 820.0], [72.0, 821.0], [72.1, 823.0], [72.2, 825.0], [72.3, 827.0], [72.4, 829.0], [72.5, 830.0], [72.6, 833.0], [72.7, 834.0], [72.8, 835.0], [72.9, 836.0], [73.0, 838.0], [73.1, 840.0], [73.2, 841.0], [73.3, 844.0], [73.4, 846.0], [73.5, 848.0], [73.6, 850.0], [73.7, 853.0], [73.8, 855.0], [73.9, 857.0], [74.0, 858.0], [74.1, 861.0], [74.2, 864.0], [74.3, 865.0], [74.4, 868.0], [74.5, 870.0], [74.6, 871.0], [74.7, 874.0], [74.8, 876.0], [74.9, 878.0], [75.0, 881.0], [75.1, 883.0], [75.2, 886.0], [75.3, 887.0], [75.4, 889.0], [75.5, 892.0], [75.6, 894.0], [75.7, 896.0], [75.8, 898.0], [75.9, 900.0], [76.0, 904.0], [76.1, 906.0], [76.2, 909.0], [76.3, 913.0], [76.4, 916.0], [76.5, 917.0], [76.6, 920.0], [76.7, 923.0], [76.8, 925.0], [76.9, 927.0], [77.0, 930.0], [77.1, 932.0], [77.2, 935.0], [77.3, 939.0], [77.4, 940.0], [77.5, 942.0], [77.6, 943.0], [77.7, 946.0], [77.8, 949.0], [77.9, 951.0], [78.0, 953.0], [78.1, 955.0], [78.2, 957.0], [78.3, 959.0], [78.4, 961.0], [78.5, 964.0], [78.6, 966.0], [78.7, 968.0], [78.8, 971.0], [78.9, 973.0], [79.0, 976.0], [79.1, 977.0], [79.2, 980.0], [79.3, 985.0], [79.4, 988.0], [79.5, 991.0], [79.6, 993.0], [79.7, 997.0], [79.8, 1000.0], [79.9, 1002.0], [80.0, 1005.0], [80.1, 1007.0], [80.2, 1009.0], [80.3, 1013.0], [80.4, 1018.0], [80.5, 1021.0], [80.6, 1024.0], [80.7, 1026.0], [80.8, 1028.0], [80.9, 1032.0], [81.0, 1035.0], [81.1, 1037.0], [81.2, 1039.0], [81.3, 1045.0], [81.4, 1049.0], [81.5, 1052.0], [81.6, 1056.0], [81.7, 1062.0], [81.8, 1066.0], [81.9, 1070.0], [82.0, 1073.0], [82.1, 1075.0], [82.2, 1078.0], [82.3, 1084.0], [82.4, 1086.0], [82.5, 1089.0], [82.6, 1094.0], [82.7, 1098.0], [82.8, 1102.0], [82.9, 1107.0], [83.0, 1110.0], [83.1, 1113.0], [83.2, 1115.0], [83.3, 1120.0], [83.4, 1124.0], [83.5, 1129.0], [83.6, 1132.0], [83.7, 1136.0], [83.8, 1141.0], [83.9, 1146.0], [84.0, 1150.0], [84.1, 1155.0], [84.2, 1157.0], [84.3, 1160.0], [84.4, 1165.0], [84.5, 1169.0], [84.6, 1172.0], [84.7, 1177.0], [84.8, 1183.0], [84.9, 1189.0], [85.0, 1191.0], [85.1, 1200.0], [85.2, 1206.0], [85.3, 1210.0], [85.4, 1215.0], [85.5, 1219.0], [85.6, 1222.0], [85.7, 1225.0], [85.8, 1229.0], [85.9, 1230.0], [86.0, 1237.0], [86.1, 1240.0], [86.2, 1244.0], [86.3, 1247.0], [86.4, 1252.0], [86.5, 1255.0], [86.6, 1263.0], [86.7, 1268.0], [86.8, 1271.0], [86.9, 1276.0], [87.0, 1279.0], [87.1, 1285.0], [87.2, 1290.0], [87.3, 1295.0], [87.4, 1297.0], [87.5, 1300.0], [87.6, 1302.0], [87.7, 1307.0], [87.8, 1311.0], [87.9, 1317.0], [88.0, 1322.0], [88.1, 1326.0], [88.2, 1331.0], [88.3, 1335.0], [88.4, 1339.0], [88.5, 1343.0], [88.6, 1346.0], [88.7, 1351.0], [88.8, 1354.0], [88.9, 1360.0], [89.0, 1363.0], [89.1, 1368.0], [89.2, 1374.0], [89.3, 1378.0], [89.4, 1384.0], [89.5, 1390.0], [89.6, 1395.0], [89.7, 1401.0], [89.8, 1406.0], [89.9, 1409.0], [90.0, 1414.0], [90.1, 1420.0], [90.2, 1425.0], [90.3, 1431.0], [90.4, 1439.0], [90.5, 1445.0], [90.6, 1451.0], [90.7, 1461.0], [90.8, 1470.0], [90.9, 1480.0], [91.0, 1488.0], [91.1, 1499.0], [91.2, 1506.0], [91.3, 1516.0], [91.4, 1525.0], [91.5, 1537.0], [91.6, 1543.0], [91.7, 1552.0], [91.8, 1561.0], [91.9, 1567.0], [92.0, 1580.0], [92.1, 1589.0], [92.2, 1596.0], [92.3, 1604.0], [92.4, 1618.0], [92.5, 1625.0], [92.6, 1635.0], [92.7, 1642.0], [92.8, 1652.0], [92.9, 1663.0], [93.0, 1671.0], [93.1, 1680.0], [93.2, 1686.0], [93.3, 1696.0], [93.4, 1702.0], [93.5, 1708.0], [93.6, 1721.0], [93.7, 1727.0], [93.8, 1733.0], [93.9, 1747.0], [94.0, 1760.0], [94.1, 1773.0], [94.2, 1789.0], [94.3, 1796.0], [94.4, 1803.0], [94.5, 1813.0], [94.6, 1819.0], [94.7, 1829.0], [94.8, 1838.0], [94.9, 1844.0], [95.0, 1849.0], [95.1, 1859.0], [95.2, 1865.0], [95.3, 1873.0], [95.4, 1878.0], [95.5, 1884.0], [95.6, 1893.0], [95.7, 1901.0], [95.8, 1907.0], [95.9, 1911.0], [96.0, 1920.0], [96.1, 1928.0], [96.2, 1935.0], [96.3, 1941.0], [96.4, 1948.0], [96.5, 1956.0], [96.6, 1969.0], [96.7, 1978.0], [96.8, 1990.0], [96.9, 2006.0], [97.0, 2015.0], [97.1, 2019.0], [97.2, 2029.0], [97.3, 2045.0], [97.4, 2055.0], [97.5, 2083.0], [97.6, 2097.0], [97.7, 2114.0], [97.8, 2134.0], [97.9, 2154.0], [98.0, 2210.0], [98.1, 2285.0], [98.2, 2336.0], [98.3, 2391.0], [98.4, 2456.0], [98.5, 2489.0], [98.6, 2517.0], [98.7, 2621.0], [98.8, 2720.0], [98.9, 2749.0], [99.0, 2787.0], [99.1, 2815.0], [99.2, 2830.0], [99.3, 2855.0], [99.4, 2876.0], [99.5, 2894.0], [99.6, 2900.0], [99.7, 2912.0], [99.8, 2923.0], [99.9, 2950.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 8.0, "minX": 0.0, "maxY": 1647.0, "series": [{"data": [[0.0, 140.0], [600.0, 992.0], [700.0, 789.0], [800.0, 549.0], [900.0, 415.0], [1000.0, 314.0], [1100.0, 251.0], [1200.0, 256.0], [1300.0, 234.0], [1400.0, 150.0], [1500.0, 122.0], [100.0, 409.0], [1600.0, 119.0], [1700.0, 104.0], [1800.0, 142.0], [1900.0, 126.0], [2000.0, 79.0], [2100.0, 41.0], [2200.0, 15.0], [2300.0, 19.0], [2400.0, 26.0], [2500.0, 14.0], [2600.0, 8.0], [2700.0, 29.0], [2800.0, 60.0], [2900.0, 43.0], [200.0, 850.0], [300.0, 1396.0], [400.0, 1647.0], [500.0, 1308.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2900.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 944.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5247.0, "series": [{"data": [[0.0, 4456.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5247.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 944.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 116.07751091703048, "minX": 1.79838396E12, "maxY": 140.0, "series": [{"data": [[1.79838408E12, 137.4813300626873], [1.79838396E12, 116.07751091703048], [1.79838402E12, 140.0]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838408E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 56.25, "minX": 1.0, "maxY": 1640.6666666666667, "series": [{"data": [[2.0, 1544.0], [11.0, 291.0], [12.0, 191.0], [16.0, 182.0], [17.0, 148.5], [18.0, 80.0], [19.0, 126.0], [20.0, 863.0], [21.0, 88.0], [22.0, 1291.25], [23.0, 905.25], [24.0, 93.33333333333333], [25.0, 1082.25], [26.0, 627.75], [28.0, 56.25], [29.0, 1563.2857142857142], [30.0, 1148.125], [31.0, 79.75], [32.0, 1312.0], [33.0, 188.0], [34.0, 1284.3333333333333], [35.0, 152.0], [36.0, 124.0909090909091], [37.0, 409.4], [38.0, 864.5], [39.0, 1320.75], [40.0, 112.2], [41.0, 499.75], [42.0, 127.33333333333333], [43.0, 157.4], [44.0, 159.66666666666666], [45.0, 579.7857142857142], [46.0, 217.0], [47.0, 514.0], [48.0, 594.5], [49.0, 344.0], [50.0, 356.0], [51.0, 526.6923076923077], [53.0, 396.00000000000006], [52.0, 1522.0], [54.0, 858.5], [55.0, 254.6], [56.0, 262.0], [57.0, 477.8], [58.0, 782.1666666666667], [59.0, 360.8333333333333], [60.0, 1097.0], [63.0, 633.0], [62.0, 472.0], [64.0, 701.8], [65.0, 712.4166666666667], [66.0, 423.55555555555554], [67.0, 811.0833333333334], [68.0, 597.8], [69.0, 476.4285714285714], [70.0, 467.5], [71.0, 78.5], [72.0, 157.5], [73.0, 152.90909090909088], [74.0, 122.07692307692305], [75.0, 91.2], [76.0, 219.36363636363635], [77.0, 171.61538461538464], [78.0, 115.3], [79.0, 723.2307692307692], [80.0, 160.83333333333331], [81.0, 462.7142857142857], [82.0, 213.2], [83.0, 854.3571428571429], [84.0, 551.8333333333334], [85.0, 229.0], [86.0, 194.6], [87.0, 627.1428571428572], [88.0, 318.4545454545455], [89.0, 261.3333333333333], [90.0, 392.25], [91.0, 521.1], [92.0, 305.1666666666667], [93.0, 513.6470588235294], [94.0, 346.44444444444446], [95.0, 318.94117647058823], [96.0, 206.7857142857143], [97.0, 166.53846153846155], [98.0, 110.99999999999999], [99.0, 126.0], [100.0, 307.0769230769231], [101.0, 1124.6], [102.0, 226.5625], [103.0, 252.66666666666666], [104.0, 279.33333333333337], [105.0, 296.33333333333337], [106.0, 262.53333333333336], [107.0, 268.77777777777777], [108.0, 650.9999999999999], [109.0, 237.53846153846155], [110.0, 211.09090909090912], [111.0, 257.0], [112.0, 515.9499999999999], [113.0, 353.0], [114.0, 228.55555555555557], [115.0, 160.9230769230769], [116.0, 591.3000000000001], [117.0, 382.1818181818182], [118.0, 295.7], [119.0, 302.1428571428571], [121.0, 651.1666666666666], [122.0, 537.1], [123.0, 515.3000000000001], [120.0, 1640.6666666666667], [124.0, 458.2941176470589], [125.0, 426.99999999999994], [126.0, 371.99999999999994], [127.0, 559.3846153846154], [128.0, 484.75], [129.0, 446.29166666666663], [130.0, 871.0], [131.0, 359.1333333333333], [132.0, 313.99999999999994], [133.0, 273.17647058823525], [134.0, 308.00000000000006], [135.0, 307.16], [136.0, 1215.142857142857], [137.0, 407.0], [138.0, 561.5833333333334], [139.0, 427.1], [140.0, 754.4892018779348], [1.0, 1573.0]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[135.01577909270137, 722.9483422560338]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 140.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 4091.4666666666667, "minX": 1.79838396E12, "maxY": 2360976.5833333335, "series": [{"data": [[1.79838408E12, 1683323.3333333333], [1.79838396E12, 840522.4333333333], [1.79838402E12, 2360976.5833333335]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79838408E12, 8194.1], [1.79838396E12, 4091.4666666666667], [1.79838402E12, 11492.733333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838408E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 447.06222707423535, "minX": 1.79838396E12, "maxY": 870.8579479207181, "series": [{"data": [[1.79838408E12, 653.2510220768614], [1.79838396E12, 447.06222707423535], [1.79838402E12, 870.8579479207181]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838408E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 416.96342794759806, "minX": 1.79838396E12, "maxY": 820.7718616401081, "series": [{"data": [[1.79838408E12, 602.623058053966], [1.79838396E12, 416.96342794759806], [1.79838402E12, 820.7718616401081]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838408E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79838396E12, "maxY": 11.200327510917017, "series": [{"data": [[1.79838408E12, 0.0], [1.79838396E12, 11.200327510917017], [1.79838402E12, 9.858530897784668]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838408E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 37.0, "minX": 1.79838396E12, "maxY": 2984.0, "series": [{"data": [[1.79838408E12, 2526.0], [1.79838396E12, 1750.0], [1.79838402E12, 2984.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79838408E12, 45.0], [1.79838396E12, 37.0], [1.79838402E12, 42.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79838408E12, 1302.0], [1.79838396E12, 765.0], [1.79838402E12, 1817.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79838408E12, 2078.3], [1.79838396E12, 1420.3400000000001], [1.79838402E12, 2895.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79838408E12, 538.0], [1.79838396E12, 406.5], [1.79838402E12, 709.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79838408E12, 1596.0], [1.79838396E12, 1163.4499999999994], [1.79838402E12, 2031.5999999999985]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838408E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 79.0, "minX": 9.0, "maxY": 1956.5, "series": [{"data": [[9.0, 219.0], [10.0, 1769.0], [21.0, 1367.0], [23.0, 79.0], [25.0, 1255.0], [26.0, 309.5], [27.0, 1153.0], [30.0, 82.0], [35.0, 930.0], [36.0, 1183.0], [39.0, 134.0], [38.0, 1956.5], [40.0, 1064.5], [42.0, 267.5], [46.0, 974.0], [49.0, 1076.0], [48.0, 860.5], [50.0, 1858.5], [53.0, 423.0], [52.0, 1308.5], [54.0, 932.5], [57.0, 1433.5], [56.0, 1947.5], [58.0, 1333.5], [63.0, 817.5], [62.0, 393.0], [64.0, 1820.5], [69.0, 567.0], [74.0, 760.5], [72.0, 1916.5], [78.0, 421.5], [82.0, 879.0], [80.0, 1167.0], [81.0, 700.0], [86.0, 650.5], [85.0, 978.5], [84.0, 572.5], [87.0, 626.0], [90.0, 515.5], [89.0, 516.0], [88.0, 423.0], [94.0, 178.5], [95.0, 729.0], [92.0, 1632.0], [97.0, 435.0], [99.0, 545.5], [96.0, 489.5], [103.0, 504.0], [102.0, 691.5], [101.0, 740.5], [100.0, 440.5], [106.0, 323.5], [107.0, 463.5], [104.0, 1375.0], [105.0, 352.0], [110.0, 665.0], [111.0, 451.0], [108.0, 493.0], [109.0, 380.0], [115.0, 475.0], [113.0, 553.0], [112.0, 1000.5], [116.0, 408.5], [119.0, 589.0], [118.0, 459.5], [122.0, 796.5], [123.0, 504.0], [125.0, 492.5], [127.0, 354.0], [124.0, 411.5], [130.0, 355.5], [134.0, 430.5], [131.0, 352.0], [138.0, 488.5], [139.0, 1621.0], [142.0, 967.5], [136.0, 1418.0], [145.0, 765.0], [148.0, 830.0], [154.0, 581.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 154.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 78.0, "minX": 9.0, "maxY": 1933.5, "series": [{"data": [[9.0, 213.0], [10.0, 1767.0], [21.0, 1367.0], [23.0, 79.0], [25.0, 1238.0], [26.0, 290.0], [27.0, 1054.0], [30.0, 78.0], [35.0, 920.0], [36.0, 1126.5], [39.0, 116.0], [38.0, 1933.5], [40.0, 1042.0], [42.0, 263.0], [46.0, 880.5], [49.0, 1064.0], [48.0, 857.5], [50.0, 1857.0], [53.0, 410.0], [52.0, 1151.0], [54.0, 777.0], [57.0, 1352.0], [56.0, 1769.0], [58.0, 1299.0], [63.0, 815.0], [62.0, 376.5], [64.0, 1811.5], [69.0, 528.0], [74.0, 758.5], [72.0, 1904.5], [78.0, 399.0], [82.0, 859.0], [80.0, 1160.0], [81.0, 677.0], [86.0, 529.5], [85.0, 970.0], [84.0, 566.0], [87.0, 600.0], [90.0, 429.0], [89.0, 479.0], [88.0, 397.5], [94.0, 167.5], [95.0, 696.0], [92.0, 1577.0], [97.0, 421.5], [99.0, 499.0], [96.0, 421.0], [103.0, 477.5], [102.0, 674.0], [101.0, 717.5], [100.0, 395.5], [106.0, 315.0], [107.0, 434.5], [104.0, 1356.5], [105.0, 334.0], [110.0, 594.5], [111.0, 407.0], [108.0, 455.5], [109.0, 373.0], [115.0, 442.5], [113.0, 511.0], [112.0, 992.0], [116.0, 389.0], [119.0, 557.0], [118.0, 415.5], [122.0, 666.0], [123.0, 443.0], [125.0, 467.0], [127.0, 346.0], [124.0, 399.0], [130.0, 322.0], [134.0, 400.0], [131.0, 346.0], [138.0, 448.5], [139.0, 1524.0], [142.0, 850.0], [136.0, 1098.0], [145.0, 665.0], [148.0, 651.5], [154.0, 531.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 154.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 31.183333333333334, "minX": 1.79838396E12, "maxY": 86.0, "series": [{"data": [[1.79838408E12, 60.266666666666666], [1.79838396E12, 31.183333333333334], [1.79838402E12, 86.0]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838408E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 30.533333333333335, "minX": 1.79838396E12, "maxY": 85.76666666666667, "series": [{"data": [[1.79838408E12, 61.15], [1.79838396E12, 30.533333333333335], [1.79838402E12, 85.76666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838408E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 30.533333333333335, "minX": 1.79838396E12, "maxY": 85.76666666666667, "series": [{"data": [[1.79838408E12, 61.15], [1.79838396E12, 30.533333333333335], [1.79838402E12, 85.76666666666667]], "isOverall": false, "label": "GET Login Page-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838408E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 30.533333333333335, "minX": 1.79838396E12, "maxY": 85.76666666666667, "series": [{"data": [[1.79838408E12, 61.15], [1.79838396E12, 30.533333333333335], [1.79838402E12, 85.76666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838408E12, "title": "Total Transactions Per Second"}},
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

