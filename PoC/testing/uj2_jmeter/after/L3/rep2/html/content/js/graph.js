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
        data: {"result": {"minY": 32.0, "minX": 0.0, "maxY": 3692.0, "series": [{"data": [[0.0, 32.0], [0.1, 45.0], [0.2, 50.0], [0.3, 53.0], [0.4, 56.0], [0.5, 61.0], [0.6, 64.0], [0.7, 68.0], [0.8, 72.0], [0.9, 76.0], [1.0, 82.0], [1.1, 86.0], [1.2, 89.0], [1.3, 95.0], [1.4, 99.0], [1.5, 105.0], [1.6, 108.0], [1.7, 113.0], [1.8, 116.0], [1.9, 120.0], [2.0, 122.0], [2.1, 126.0], [2.2, 129.0], [2.3, 132.0], [2.4, 136.0], [2.5, 141.0], [2.6, 147.0], [2.7, 149.0], [2.8, 153.0], [2.9, 159.0], [3.0, 164.0], [3.1, 168.0], [3.2, 173.0], [3.3, 177.0], [3.4, 181.0], [3.5, 184.0], [3.6, 189.0], [3.7, 193.0], [3.8, 195.0], [3.9, 199.0], [4.0, 201.0], [4.1, 205.0], [4.2, 209.0], [4.3, 211.0], [4.4, 214.0], [4.5, 217.0], [4.6, 220.0], [4.7, 222.0], [4.8, 225.0], [4.9, 227.0], [5.0, 229.0], [5.1, 232.0], [5.2, 233.0], [5.3, 236.0], [5.4, 237.0], [5.5, 240.0], [5.6, 242.0], [5.7, 244.0], [5.8, 246.0], [5.9, 247.0], [6.0, 248.0], [6.1, 250.0], [6.2, 251.0], [6.3, 252.0], [6.4, 253.0], [6.5, 255.0], [6.6, 257.0], [6.7, 259.0], [6.8, 260.0], [6.9, 262.0], [7.0, 263.0], [7.1, 264.0], [7.2, 265.0], [7.3, 268.0], [7.4, 269.0], [7.5, 270.0], [7.6, 272.0], [7.7, 273.0], [7.8, 274.0], [7.9, 276.0], [8.0, 277.0], [8.1, 279.0], [8.2, 281.0], [8.3, 282.0], [8.4, 283.0], [8.5, 284.0], [8.6, 286.0], [8.7, 286.0], [8.8, 288.0], [8.9, 288.0], [9.0, 289.0], [9.1, 290.0], [9.2, 291.0], [9.3, 292.0], [9.4, 292.0], [9.5, 293.0], [9.6, 294.0], [9.7, 295.0], [9.8, 297.0], [9.9, 297.0], [10.0, 299.0], [10.1, 300.0], [10.2, 301.0], [10.3, 302.0], [10.4, 302.0], [10.5, 303.0], [10.6, 304.0], [10.7, 305.0], [10.8, 307.0], [10.9, 308.0], [11.0, 308.0], [11.1, 309.0], [11.2, 310.0], [11.3, 311.0], [11.4, 312.0], [11.5, 313.0], [11.6, 314.0], [11.7, 315.0], [11.8, 316.0], [11.9, 317.0], [12.0, 318.0], [12.1, 319.0], [12.2, 319.0], [12.3, 321.0], [12.4, 323.0], [12.5, 324.0], [12.6, 324.0], [12.7, 325.0], [12.8, 326.0], [12.9, 326.0], [13.0, 327.0], [13.1, 329.0], [13.2, 330.0], [13.3, 331.0], [13.4, 332.0], [13.5, 333.0], [13.6, 334.0], [13.7, 334.0], [13.8, 335.0], [13.9, 336.0], [14.0, 336.0], [14.1, 337.0], [14.2, 338.0], [14.3, 338.0], [14.4, 339.0], [14.5, 339.0], [14.6, 340.0], [14.7, 341.0], [14.8, 342.0], [14.9, 343.0], [15.0, 344.0], [15.1, 344.0], [15.2, 345.0], [15.3, 346.0], [15.4, 347.0], [15.5, 348.0], [15.6, 349.0], [15.7, 350.0], [15.8, 350.0], [15.9, 352.0], [16.0, 353.0], [16.1, 353.0], [16.2, 354.0], [16.3, 355.0], [16.4, 355.0], [16.5, 356.0], [16.6, 356.0], [16.7, 357.0], [16.8, 358.0], [16.9, 358.0], [17.0, 359.0], [17.1, 360.0], [17.2, 361.0], [17.3, 361.0], [17.4, 362.0], [17.5, 363.0], [17.6, 364.0], [17.7, 364.0], [17.8, 365.0], [17.9, 365.0], [18.0, 366.0], [18.1, 367.0], [18.2, 368.0], [18.3, 368.0], [18.4, 369.0], [18.5, 370.0], [18.6, 371.0], [18.7, 371.0], [18.8, 372.0], [18.9, 372.0], [19.0, 373.0], [19.1, 374.0], [19.2, 375.0], [19.3, 376.0], [19.4, 376.0], [19.5, 377.0], [19.6, 377.0], [19.7, 378.0], [19.8, 379.0], [19.9, 379.0], [20.0, 380.0], [20.1, 380.0], [20.2, 381.0], [20.3, 382.0], [20.4, 382.0], [20.5, 383.0], [20.6, 384.0], [20.7, 385.0], [20.8, 385.0], [20.9, 386.0], [21.0, 386.0], [21.1, 387.0], [21.2, 387.0], [21.3, 388.0], [21.4, 388.0], [21.5, 389.0], [21.6, 389.0], [21.7, 390.0], [21.8, 391.0], [21.9, 391.0], [22.0, 392.0], [22.1, 392.0], [22.2, 393.0], [22.3, 393.0], [22.4, 394.0], [22.5, 394.0], [22.6, 395.0], [22.7, 396.0], [22.8, 397.0], [22.9, 397.0], [23.0, 398.0], [23.1, 399.0], [23.2, 399.0], [23.3, 400.0], [23.4, 400.0], [23.5, 401.0], [23.6, 402.0], [23.7, 402.0], [23.8, 403.0], [23.9, 403.0], [24.0, 404.0], [24.1, 405.0], [24.2, 405.0], [24.3, 406.0], [24.4, 407.0], [24.5, 408.0], [24.6, 408.0], [24.7, 409.0], [24.8, 410.0], [24.9, 410.0], [25.0, 411.0], [25.1, 412.0], [25.2, 412.0], [25.3, 413.0], [25.4, 414.0], [25.5, 414.0], [25.6, 415.0], [25.7, 415.0], [25.8, 416.0], [25.9, 416.0], [26.0, 417.0], [26.1, 417.0], [26.2, 418.0], [26.3, 418.0], [26.4, 419.0], [26.5, 419.0], [26.6, 420.0], [26.7, 420.0], [26.8, 421.0], [26.9, 421.0], [27.0, 422.0], [27.1, 422.0], [27.2, 423.0], [27.3, 423.0], [27.4, 424.0], [27.5, 424.0], [27.6, 425.0], [27.7, 425.0], [27.8, 426.0], [27.9, 426.0], [28.0, 427.0], [28.1, 428.0], [28.2, 428.0], [28.3, 428.0], [28.4, 429.0], [28.5, 430.0], [28.6, 430.0], [28.7, 430.0], [28.8, 431.0], [28.9, 431.0], [29.0, 432.0], [29.1, 432.0], [29.2, 433.0], [29.3, 433.0], [29.4, 434.0], [29.5, 434.0], [29.6, 435.0], [29.7, 435.0], [29.8, 435.0], [29.9, 436.0], [30.0, 436.0], [30.1, 437.0], [30.2, 437.0], [30.3, 438.0], [30.4, 438.0], [30.5, 439.0], [30.6, 439.0], [30.7, 439.0], [30.8, 440.0], [30.9, 440.0], [31.0, 441.0], [31.1, 441.0], [31.2, 442.0], [31.3, 442.0], [31.4, 443.0], [31.5, 443.0], [31.6, 444.0], [31.7, 444.0], [31.8, 445.0], [31.9, 445.0], [32.0, 446.0], [32.1, 446.0], [32.2, 447.0], [32.3, 447.0], [32.4, 448.0], [32.5, 449.0], [32.6, 449.0], [32.7, 450.0], [32.8, 450.0], [32.9, 451.0], [33.0, 451.0], [33.1, 452.0], [33.2, 452.0], [33.3, 453.0], [33.4, 454.0], [33.5, 454.0], [33.6, 454.0], [33.7, 455.0], [33.8, 455.0], [33.9, 456.0], [34.0, 457.0], [34.1, 457.0], [34.2, 458.0], [34.3, 458.0], [34.4, 459.0], [34.5, 459.0], [34.6, 460.0], [34.7, 460.0], [34.8, 461.0], [34.9, 461.0], [35.0, 462.0], [35.1, 462.0], [35.2, 463.0], [35.3, 463.0], [35.4, 464.0], [35.5, 464.0], [35.6, 464.0], [35.7, 465.0], [35.8, 466.0], [35.9, 466.0], [36.0, 467.0], [36.1, 467.0], [36.2, 468.0], [36.3, 468.0], [36.4, 469.0], [36.5, 469.0], [36.6, 469.0], [36.7, 470.0], [36.8, 470.0], [36.9, 471.0], [37.0, 471.0], [37.1, 471.0], [37.2, 472.0], [37.3, 472.0], [37.4, 473.0], [37.5, 473.0], [37.6, 473.0], [37.7, 474.0], [37.8, 474.0], [37.9, 475.0], [38.0, 475.0], [38.1, 476.0], [38.2, 476.0], [38.3, 476.0], [38.4, 477.0], [38.5, 478.0], [38.6, 478.0], [38.7, 478.0], [38.8, 479.0], [38.9, 480.0], [39.0, 480.0], [39.1, 481.0], [39.2, 482.0], [39.3, 482.0], [39.4, 482.0], [39.5, 483.0], [39.6, 483.0], [39.7, 483.0], [39.8, 484.0], [39.9, 484.0], [40.0, 484.0], [40.1, 485.0], [40.2, 485.0], [40.3, 486.0], [40.4, 486.0], [40.5, 487.0], [40.6, 487.0], [40.7, 487.0], [40.8, 488.0], [40.9, 489.0], [41.0, 489.0], [41.1, 489.0], [41.2, 490.0], [41.3, 490.0], [41.4, 491.0], [41.5, 491.0], [41.6, 492.0], [41.7, 492.0], [41.8, 493.0], [41.9, 493.0], [42.0, 494.0], [42.1, 494.0], [42.2, 495.0], [42.3, 495.0], [42.4, 496.0], [42.5, 496.0], [42.6, 497.0], [42.7, 497.0], [42.8, 498.0], [42.9, 498.0], [43.0, 499.0], [43.1, 499.0], [43.2, 500.0], [43.3, 500.0], [43.4, 501.0], [43.5, 501.0], [43.6, 501.0], [43.7, 502.0], [43.8, 502.0], [43.9, 503.0], [44.0, 503.0], [44.1, 504.0], [44.2, 504.0], [44.3, 505.0], [44.4, 505.0], [44.5, 505.0], [44.6, 506.0], [44.7, 506.0], [44.8, 507.0], [44.9, 507.0], [45.0, 507.0], [45.1, 508.0], [45.2, 509.0], [45.3, 509.0], [45.4, 510.0], [45.5, 510.0], [45.6, 511.0], [45.7, 511.0], [45.8, 511.0], [45.9, 512.0], [46.0, 512.0], [46.1, 512.0], [46.2, 513.0], [46.3, 513.0], [46.4, 514.0], [46.5, 515.0], [46.6, 515.0], [46.7, 516.0], [46.8, 516.0], [46.9, 517.0], [47.0, 517.0], [47.1, 517.0], [47.2, 518.0], [47.3, 519.0], [47.4, 519.0], [47.5, 519.0], [47.6, 520.0], [47.7, 520.0], [47.8, 521.0], [47.9, 521.0], [48.0, 522.0], [48.1, 522.0], [48.2, 523.0], [48.3, 523.0], [48.4, 524.0], [48.5, 524.0], [48.6, 524.0], [48.7, 525.0], [48.8, 525.0], [48.9, 526.0], [49.0, 526.0], [49.1, 527.0], [49.2, 528.0], [49.3, 528.0], [49.4, 529.0], [49.5, 529.0], [49.6, 530.0], [49.7, 530.0], [49.8, 531.0], [49.9, 531.0], [50.0, 531.0], [50.1, 532.0], [50.2, 532.0], [50.3, 532.0], [50.4, 533.0], [50.5, 533.0], [50.6, 533.0], [50.7, 534.0], [50.8, 534.0], [50.9, 535.0], [51.0, 535.0], [51.1, 536.0], [51.2, 536.0], [51.3, 536.0], [51.4, 537.0], [51.5, 537.0], [51.6, 537.0], [51.7, 538.0], [51.8, 538.0], [51.9, 539.0], [52.0, 539.0], [52.1, 539.0], [52.2, 540.0], [52.3, 540.0], [52.4, 541.0], [52.5, 541.0], [52.6, 541.0], [52.7, 542.0], [52.8, 543.0], [52.9, 543.0], [53.0, 544.0], [53.1, 544.0], [53.2, 544.0], [53.3, 545.0], [53.4, 545.0], [53.5, 546.0], [53.6, 547.0], [53.7, 547.0], [53.8, 548.0], [53.9, 548.0], [54.0, 549.0], [54.1, 549.0], [54.2, 550.0], [54.3, 550.0], [54.4, 550.0], [54.5, 551.0], [54.6, 551.0], [54.7, 552.0], [54.8, 552.0], [54.9, 553.0], [55.0, 554.0], [55.1, 554.0], [55.2, 554.0], [55.3, 555.0], [55.4, 556.0], [55.5, 556.0], [55.6, 557.0], [55.7, 557.0], [55.8, 558.0], [55.9, 558.0], [56.0, 559.0], [56.1, 559.0], [56.2, 559.0], [56.3, 560.0], [56.4, 561.0], [56.5, 561.0], [56.6, 562.0], [56.7, 562.0], [56.8, 563.0], [56.9, 563.0], [57.0, 563.0], [57.1, 564.0], [57.2, 564.0], [57.3, 565.0], [57.4, 565.0], [57.5, 566.0], [57.6, 566.0], [57.7, 567.0], [57.8, 567.0], [57.9, 568.0], [58.0, 568.0], [58.1, 569.0], [58.2, 569.0], [58.3, 569.0], [58.4, 570.0], [58.5, 571.0], [58.6, 571.0], [58.7, 572.0], [58.8, 573.0], [58.9, 574.0], [59.0, 574.0], [59.1, 574.0], [59.2, 575.0], [59.3, 575.0], [59.4, 576.0], [59.5, 576.0], [59.6, 577.0], [59.7, 578.0], [59.8, 578.0], [59.9, 579.0], [60.0, 579.0], [60.1, 580.0], [60.2, 580.0], [60.3, 581.0], [60.4, 581.0], [60.5, 582.0], [60.6, 583.0], [60.7, 583.0], [60.8, 584.0], [60.9, 585.0], [61.0, 586.0], [61.1, 586.0], [61.2, 586.0], [61.3, 587.0], [61.4, 588.0], [61.5, 589.0], [61.6, 589.0], [61.7, 590.0], [61.8, 590.0], [61.9, 591.0], [62.0, 592.0], [62.1, 592.0], [62.2, 593.0], [62.3, 594.0], [62.4, 594.0], [62.5, 595.0], [62.6, 595.0], [62.7, 596.0], [62.8, 597.0], [62.9, 597.0], [63.0, 598.0], [63.1, 598.0], [63.2, 599.0], [63.3, 600.0], [63.4, 601.0], [63.5, 601.0], [63.6, 602.0], [63.7, 602.0], [63.8, 603.0], [63.9, 603.0], [64.0, 604.0], [64.1, 605.0], [64.2, 606.0], [64.3, 606.0], [64.4, 607.0], [64.5, 607.0], [64.6, 608.0], [64.7, 608.0], [64.8, 609.0], [64.9, 610.0], [65.0, 611.0], [65.1, 612.0], [65.2, 612.0], [65.3, 613.0], [65.4, 613.0], [65.5, 614.0], [65.6, 614.0], [65.7, 615.0], [65.8, 616.0], [65.9, 616.0], [66.0, 617.0], [66.1, 618.0], [66.2, 618.0], [66.3, 619.0], [66.4, 619.0], [66.5, 620.0], [66.6, 620.0], [66.7, 621.0], [66.8, 621.0], [66.9, 622.0], [67.0, 623.0], [67.1, 623.0], [67.2, 624.0], [67.3, 624.0], [67.4, 625.0], [67.5, 625.0], [67.6, 626.0], [67.7, 627.0], [67.8, 627.0], [67.9, 628.0], [68.0, 629.0], [68.1, 630.0], [68.2, 631.0], [68.3, 631.0], [68.4, 632.0], [68.5, 633.0], [68.6, 633.0], [68.7, 634.0], [68.8, 634.0], [68.9, 635.0], [69.0, 636.0], [69.1, 636.0], [69.2, 637.0], [69.3, 638.0], [69.4, 638.0], [69.5, 640.0], [69.6, 640.0], [69.7, 641.0], [69.8, 642.0], [69.9, 643.0], [70.0, 643.0], [70.1, 644.0], [70.2, 644.0], [70.3, 645.0], [70.4, 647.0], [70.5, 647.0], [70.6, 648.0], [70.7, 649.0], [70.8, 650.0], [70.9, 651.0], [71.0, 652.0], [71.1, 653.0], [71.2, 654.0], [71.3, 655.0], [71.4, 656.0], [71.5, 657.0], [71.6, 657.0], [71.7, 658.0], [71.8, 659.0], [71.9, 659.0], [72.0, 660.0], [72.1, 661.0], [72.2, 662.0], [72.3, 662.0], [72.4, 663.0], [72.5, 664.0], [72.6, 665.0], [72.7, 666.0], [72.8, 668.0], [72.9, 668.0], [73.0, 669.0], [73.1, 670.0], [73.2, 671.0], [73.3, 672.0], [73.4, 672.0], [73.5, 673.0], [73.6, 675.0], [73.7, 675.0], [73.8, 676.0], [73.9, 677.0], [74.0, 678.0], [74.1, 679.0], [74.2, 681.0], [74.3, 682.0], [74.4, 682.0], [74.5, 683.0], [74.6, 685.0], [74.7, 686.0], [74.8, 688.0], [74.9, 688.0], [75.0, 689.0], [75.1, 690.0], [75.2, 690.0], [75.3, 691.0], [75.4, 691.0], [75.5, 692.0], [75.6, 694.0], [75.7, 695.0], [75.8, 696.0], [75.9, 697.0], [76.0, 698.0], [76.1, 699.0], [76.2, 700.0], [76.3, 700.0], [76.4, 701.0], [76.5, 702.0], [76.6, 703.0], [76.7, 704.0], [76.8, 705.0], [76.9, 706.0], [77.0, 708.0], [77.1, 708.0], [77.2, 709.0], [77.3, 711.0], [77.4, 712.0], [77.5, 713.0], [77.6, 714.0], [77.7, 715.0], [77.8, 716.0], [77.9, 716.0], [78.0, 718.0], [78.1, 719.0], [78.2, 721.0], [78.3, 722.0], [78.4, 723.0], [78.5, 724.0], [78.6, 726.0], [78.7, 727.0], [78.8, 728.0], [78.9, 729.0], [79.0, 731.0], [79.1, 732.0], [79.2, 734.0], [79.3, 735.0], [79.4, 737.0], [79.5, 739.0], [79.6, 740.0], [79.7, 741.0], [79.8, 742.0], [79.9, 743.0], [80.0, 745.0], [80.1, 746.0], [80.2, 747.0], [80.3, 748.0], [80.4, 748.0], [80.5, 749.0], [80.6, 751.0], [80.7, 751.0], [80.8, 752.0], [80.9, 754.0], [81.0, 755.0], [81.1, 756.0], [81.2, 757.0], [81.3, 758.0], [81.4, 761.0], [81.5, 763.0], [81.6, 763.0], [81.7, 765.0], [81.8, 766.0], [81.9, 768.0], [82.0, 768.0], [82.1, 769.0], [82.2, 771.0], [82.3, 771.0], [82.4, 772.0], [82.5, 773.0], [82.6, 774.0], [82.7, 776.0], [82.8, 777.0], [82.9, 779.0], [83.0, 780.0], [83.1, 782.0], [83.2, 785.0], [83.3, 787.0], [83.4, 789.0], [83.5, 791.0], [83.6, 794.0], [83.7, 796.0], [83.8, 799.0], [83.9, 803.0], [84.0, 805.0], [84.1, 807.0], [84.2, 808.0], [84.3, 811.0], [84.4, 812.0], [84.5, 814.0], [84.6, 816.0], [84.7, 817.0], [84.8, 821.0], [84.9, 824.0], [85.0, 826.0], [85.1, 828.0], [85.2, 830.0], [85.3, 831.0], [85.4, 834.0], [85.5, 839.0], [85.6, 841.0], [85.7, 843.0], [85.8, 845.0], [85.9, 848.0], [86.0, 851.0], [86.1, 854.0], [86.2, 857.0], [86.3, 860.0], [86.4, 863.0], [86.5, 867.0], [86.6, 869.0], [86.7, 871.0], [86.8, 874.0], [86.9, 876.0], [87.0, 879.0], [87.1, 883.0], [87.2, 886.0], [87.3, 891.0], [87.4, 898.0], [87.5, 903.0], [87.6, 907.0], [87.7, 911.0], [87.8, 915.0], [87.9, 921.0], [88.0, 925.0], [88.1, 931.0], [88.2, 937.0], [88.3, 948.0], [88.4, 953.0], [88.5, 961.0], [88.6, 966.0], [88.7, 974.0], [88.8, 982.0], [88.9, 988.0], [89.0, 998.0], [89.1, 1007.0], [89.2, 1014.0], [89.3, 1024.0], [89.4, 1030.0], [89.5, 1038.0], [89.6, 1047.0], [89.7, 1054.0], [89.8, 1064.0], [89.9, 1076.0], [90.0, 1085.0], [90.1, 1097.0], [90.2, 1102.0], [90.3, 1106.0], [90.4, 1114.0], [90.5, 1128.0], [90.6, 1134.0], [90.7, 1140.0], [90.8, 1151.0], [90.9, 1158.0], [91.0, 1169.0], [91.1, 1180.0], [91.2, 1187.0], [91.3, 1193.0], [91.4, 1204.0], [91.5, 1211.0], [91.6, 1219.0], [91.7, 1225.0], [91.8, 1234.0], [91.9, 1239.0], [92.0, 1248.0], [92.1, 1253.0], [92.2, 1260.0], [92.3, 1269.0], [92.4, 1280.0], [92.5, 1289.0], [92.6, 1298.0], [92.7, 1307.0], [92.8, 1317.0], [92.9, 1324.0], [93.0, 1335.0], [93.1, 1340.0], [93.2, 1348.0], [93.3, 1361.0], [93.4, 1370.0], [93.5, 1381.0], [93.6, 1389.0], [93.7, 1397.0], [93.8, 1414.0], [93.9, 1428.0], [94.0, 1447.0], [94.1, 1459.0], [94.2, 1470.0], [94.3, 1484.0], [94.4, 1499.0], [94.5, 1511.0], [94.6, 1524.0], [94.7, 1541.0], [94.8, 1549.0], [94.9, 1556.0], [95.0, 1571.0], [95.1, 1582.0], [95.2, 1589.0], [95.3, 1603.0], [95.4, 1612.0], [95.5, 1624.0], [95.6, 1642.0], [95.7, 1660.0], [95.8, 1678.0], [95.9, 1687.0], [96.0, 1702.0], [96.1, 1717.0], [96.2, 1733.0], [96.3, 1747.0], [96.4, 1758.0], [96.5, 1775.0], [96.6, 1789.0], [96.7, 1811.0], [96.8, 1822.0], [96.9, 1833.0], [97.0, 1843.0], [97.1, 1853.0], [97.2, 1870.0], [97.3, 1881.0], [97.4, 1886.0], [97.5, 1895.0], [97.6, 1905.0], [97.7, 1914.0], [97.8, 1922.0], [97.9, 1934.0], [98.0, 1954.0], [98.1, 1958.0], [98.2, 1969.0], [98.3, 1984.0], [98.4, 2016.0], [98.5, 2042.0], [98.6, 2078.0], [98.7, 2124.0], [98.8, 2166.0], [98.9, 2203.0], [99.0, 2266.0], [99.1, 2335.0], [99.2, 2398.0], [99.3, 2443.0], [99.4, 2515.0], [99.5, 2552.0], [99.6, 2666.0], [99.7, 2757.0], [99.8, 2889.0], [99.9, 2964.0], [100.0, 3692.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2291.0, "series": [{"data": [[0.0, 161.0], [600.0, 1474.0], [700.0, 872.0], [800.0, 414.0], [900.0, 179.0], [1000.0, 124.0], [1100.0, 142.0], [1200.0, 146.0], [1300.0, 124.0], [1400.0, 77.0], [1500.0, 98.0], [100.0, 289.0], [1600.0, 80.0], [1700.0, 78.0], [1800.0, 100.0], [1900.0, 95.0], [2000.0, 34.0], [2100.0, 27.0], [2200.0, 20.0], [2300.0, 15.0], [2400.0, 15.0], [2500.0, 25.0], [2600.0, 9.0], [2800.0, 10.0], [2700.0, 11.0], [2900.0, 12.0], [3000.0, 6.0], [200.0, 696.0], [3200.0, 1.0], [3600.0, 2.0], [300.0, 1501.0], [400.0, 2271.0], [500.0, 2291.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 3600.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 638.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5814.0, "series": [{"data": [[0.0, 4947.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5814.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 638.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 101.10597826086943, "minX": 1.79838432E12, "maxY": 140.0, "series": [{"data": [[1.79838444E12, 137.90046347384668], [1.79838432E12, 101.10597826086943], [1.79838438E12, 140.0]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838444E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 51.6, "minX": 4.0, "maxY": 1189.0, "series": [{"data": [[4.0, 637.5], [5.0, 576.0], [6.0, 600.3333333333334], [7.0, 608.0], [8.0, 619.0], [10.0, 407.8], [11.0, 272.0], [13.0, 605.0], [14.0, 375.5], [15.0, 120.0], [16.0, 127.0], [17.0, 60.666666666666664], [19.0, 59.0], [20.0, 296.875], [21.0, 584.3333333333333], [22.0, 178.0], [23.0, 67.0], [24.0, 295.6], [25.0, 82.0], [26.0, 114.75], [27.0, 290.0], [28.0, 74.25], [29.0, 712.5], [30.0, 116.0], [31.0, 69.83333333333333], [32.0, 52.666666666666664], [33.0, 403.7142857142857], [34.0, 60.25], [35.0, 408.75], [36.0, 164.875], [37.0, 51.6], [39.0, 262.0], [38.0, 731.5], [40.0, 187.25], [41.0, 155.85714285714286], [42.0, 90.5], [43.0, 465.44444444444446], [44.0, 155.75], [45.0, 185.5], [46.0, 173.25], [47.0, 167.5], [48.0, 189.0], [49.0, 243.8], [50.0, 178.09090909090907], [51.0, 97.5], [52.0, 79.69999999999999], [53.0, 58.0], [54.0, 69.5], [55.0, 402.2], [56.0, 141.29999999999998], [57.0, 611.0], [58.0, 230.2], [59.0, 240.8], [60.0, 188.8], [61.0, 187.09090909090907], [62.0, 203.16666666666666], [63.0, 134.5], [64.0, 361.58333333333337], [65.0, 140.14285714285714], [66.0, 324.5], [67.0, 116.84615384615384], [69.0, 219.41666666666666], [70.0, 229.16666666666669], [71.0, 285.1666666666667], [68.0, 491.0], [72.0, 244.79999999999998], [73.0, 328.8], [74.0, 318.75], [75.0, 236.55555555555554], [76.0, 345.3333333333333], [77.0, 340.8], [78.0, 364.0], [79.0, 410.88888888888886], [80.0, 466.6], [81.0, 505.0], [82.0, 497.75], [83.0, 585.5], [84.0, 547.6666666666666], [86.0, 780.4375], [87.0, 715.5], [88.0, 1037.3333333333333], [89.0, 722.2857142857141], [90.0, 534.2380952380953], [91.0, 454.71428571428567], [92.0, 683.25], [93.0, 438.22222222222223], [94.0, 215.8], [95.0, 134.0], [96.0, 209.0], [97.0, 245.44444444444446], [98.0, 466.6363636363636], [99.0, 432.0], [100.0, 517.375], [102.0, 543.9166666666666], [103.0, 601.5], [101.0, 803.0], [104.0, 617.7083333333335], [105.0, 510.42857142857144], [106.0, 516.1428571428571], [107.0, 430.6363636363636], [108.0, 383.41176470588243], [109.0, 799.5], [110.0, 306.0], [111.0, 565.6666666666667], [112.0, 433.99999999999994], [113.0, 609.5454545454545], [114.0, 523.2857142857143], [115.0, 408.2], [116.0, 464.5], [118.0, 507.0], [119.0, 603.909090909091], [120.0, 466.62962962962973], [121.0, 501.6923076923077], [122.0, 322.6666666666667], [123.0, 403.8], [124.0, 400.33333333333337], [125.0, 402.5], [126.0, 669.8888888888889], [127.0, 402.0], [128.0, 813.0], [129.0, 573.3333333333334], [130.0, 641.1428571428571], [131.0, 498.0], [132.0, 639.5833333333333], [134.0, 677.6428571428572], [135.0, 649.6666666666666], [136.0, 712.4166666666667], [138.0, 833.3000000000001], [139.0, 839.5999999999999], [140.0, 647.4994231878486], [137.0, 1189.0]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[135.3985437319067, 628.0888674445106]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 140.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 2465.6, "minX": 1.79838432E12, "maxY": 2644517.15, "series": [{"data": [[1.79838444E12, 2078807.6666666667], [1.79838432E12, 506511.31666666665], [1.79838438E12, 2644517.15]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79838444E12, 10119.233333333334], [1.79838432E12, 2465.6], [1.79838438E12, 12872.933333333332]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838444E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 419.17481884057975, "minX": 1.79838432E12, "maxY": 703.1778278972943, "series": [{"data": [[1.79838444E12, 583.4692120944605], [1.79838432E12, 419.17481884057975], [1.79838438E12, 703.1778278972943]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838444E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 368.43206521739137, "minX": 1.79838432E12, "maxY": 638.5959403192227, "series": [{"data": [[1.79838444E12, 538.6195100419313], [1.79838432E12, 368.43206521739137], [1.79838438E12, 638.5959403192227]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838444E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79838432E12, "maxY": 27.758152173913068, "series": [{"data": [[1.79838444E12, 0.0], [1.79838432E12, 27.758152173913068], [1.79838438E12, 14.870229007633599]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838444E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 32.0, "minX": 1.79838432E12, "maxY": 3692.0, "series": [{"data": [[1.79838444E12, 1741.0], [1.79838432E12, 1258.0], [1.79838438E12, 3692.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79838444E12, 123.0], [1.79838432E12, 35.0], [1.79838438E12, 32.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79838444E12, 799.8000000000002], [1.79838432E12, 700.0], [1.79838438E12, 1542.5]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79838444E12, 1443.4800000000032], [1.79838432E12, 1125.7000000000003], [1.79838438E12, 2550.7000000000007]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79838444E12, 549.0], [1.79838432E12, 423.0], [1.79838438E12, 522.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79838444E12, 1042.0], [1.79838432E12, 780.75], [1.79838438E12, 1892.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838444E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 87.5, "minX": 5.0, "maxY": 1841.0, "series": [{"data": [[5.0, 156.0], [11.0, 612.0], [18.0, 104.0], [22.0, 1608.5], [24.0, 712.0], [28.0, 1666.0], [29.0, 444.0], [32.0, 900.5], [34.0, 1106.5], [39.0, 956.0], [41.0, 1822.0], [43.0, 99.0], [44.0, 1091.5], [45.0, 851.0], [47.0, 1152.0], [50.0, 87.5], [51.0, 701.0], [53.0, 141.0], [57.0, 253.0], [59.0, 424.0], [58.0, 1230.5], [62.0, 130.0], [69.0, 1739.0], [74.0, 701.5], [76.0, 1577.0], [77.0, 672.0], [81.0, 561.0], [83.0, 678.0], [82.0, 558.0], [87.0, 303.0], [85.0, 442.0], [88.0, 453.0], [91.0, 429.0], [89.0, 472.5], [90.0, 637.0], [95.0, 478.0], [94.0, 402.0], [92.0, 574.5], [98.0, 685.5], [99.0, 572.0], [97.0, 1358.0], [96.0, 1100.0], [101.0, 554.0], [100.0, 419.0], [103.0, 436.0], [102.0, 562.0], [105.0, 384.0], [106.0, 509.0], [107.0, 495.0], [104.0, 653.0], [111.0, 654.5], [108.0, 519.0], [115.0, 753.0], [114.0, 438.5], [112.0, 595.0], [113.0, 346.0], [119.0, 476.5], [118.0, 451.0], [117.0, 528.0], [121.0, 350.0], [123.0, 547.0], [120.0, 399.0], [124.0, 366.0], [125.0, 401.0], [127.0, 510.0], [132.0, 419.5], [131.0, 498.5], [134.0, 541.0], [128.0, 470.5], [130.0, 403.0], [129.0, 422.0], [133.0, 531.0], [139.0, 1841.0], [142.0, 413.0], [150.0, 1467.0], [146.0, 1762.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 150.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 84.0, "minX": 5.0, "maxY": 1772.0, "series": [{"data": [[5.0, 154.0], [11.0, 595.0], [18.0, 101.5], [22.0, 1567.5], [24.0, 708.5], [28.0, 1663.5], [29.0, 333.5], [32.0, 584.0], [34.0, 1064.0], [39.0, 931.5], [41.0, 1772.0], [43.0, 99.0], [44.0, 1074.0], [45.0, 550.0], [47.0, 903.0], [50.0, 84.0], [51.0, 700.0], [53.0, 139.0], [57.0, 244.0], [59.0, 403.0], [58.0, 1010.5], [62.0, 124.5], [69.0, 1549.0], [74.0, 676.5], [76.0, 1473.5], [77.0, 490.0], [81.0, 493.0], [83.0, 655.0], [82.0, 544.5], [87.0, 213.0], [85.0, 297.0], [88.0, 390.0], [91.0, 390.5], [89.0, 442.0], [90.0, 615.0], [95.0, 438.0], [94.0, 391.5], [92.0, 530.0], [98.0, 607.0], [99.0, 499.0], [97.0, 1085.0], [96.0, 1075.5], [101.0, 511.0], [100.0, 406.5], [103.0, 382.0], [102.0, 468.0], [105.0, 292.0], [106.0, 459.0], [107.0, 423.0], [104.0, 594.0], [111.0, 628.5], [108.0, 484.0], [115.0, 586.0], [114.0, 409.0], [112.0, 564.0], [113.0, 310.0], [119.0, 439.0], [118.0, 413.5], [117.0, 506.0], [121.0, 333.0], [123.0, 532.0], [120.0, 377.0], [124.0, 351.0], [125.0, 364.0], [127.0, 499.0], [132.0, 340.5], [131.0, 423.0], [134.0, 506.5], [128.0, 425.0], [130.0, 376.5], [129.0, 324.0], [133.0, 463.0], [139.0, 1739.0], [142.0, 360.0], [150.0, 1300.0], [146.0, 1749.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 150.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 19.716666666666665, "minX": 1.79838432E12, "maxY": 95.95, "series": [{"data": [[1.79838444E12, 74.31666666666666], [1.79838432E12, 19.716666666666665], [1.79838438E12, 95.95]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838444E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 18.4, "minX": 1.79838432E12, "maxY": 96.06666666666666, "series": [{"data": [[1.79838444E12, 75.51666666666667], [1.79838432E12, 18.4], [1.79838438E12, 96.06666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838444E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 18.4, "minX": 1.79838432E12, "maxY": 96.06666666666666, "series": [{"data": [[1.79838444E12, 75.51666666666667], [1.79838432E12, 18.4], [1.79838438E12, 96.06666666666666]], "isOverall": false, "label": "GET Login Page-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838444E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 18.4, "minX": 1.79838432E12, "maxY": 96.06666666666666, "series": [{"data": [[1.79838444E12, 75.51666666666667], [1.79838432E12, 18.4], [1.79838438E12, 96.06666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838444E12, "title": "Total Transactions Per Second"}},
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

