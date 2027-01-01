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
        data: {"result": {"minY": 45.0, "minX": 0.0, "maxY": 5040.0, "series": [{"data": [[0.0, 45.0], [0.1, 54.0], [0.2, 59.0], [0.3, 69.0], [0.4, 77.0], [0.5, 83.0], [0.6, 89.0], [0.7, 93.0], [0.8, 100.0], [0.9, 104.0], [1.0, 106.0], [1.1, 111.0], [1.2, 115.0], [1.3, 119.0], [1.4, 122.0], [1.5, 126.0], [1.6, 130.0], [1.7, 134.0], [1.8, 138.0], [1.9, 140.0], [2.0, 144.0], [2.1, 146.0], [2.2, 152.0], [2.3, 157.0], [2.4, 160.0], [2.5, 169.0], [2.6, 174.0], [2.7, 180.0], [2.8, 185.0], [2.9, 190.0], [3.0, 195.0], [3.1, 205.0], [3.2, 210.0], [3.3, 215.0], [3.4, 221.0], [3.5, 228.0], [3.6, 236.0], [3.7, 244.0], [3.8, 254.0], [3.9, 260.0], [4.0, 267.0], [4.1, 274.0], [4.2, 279.0], [4.3, 283.0], [4.4, 288.0], [4.5, 292.0], [4.6, 301.0], [4.7, 304.0], [4.8, 307.0], [4.9, 311.0], [5.0, 314.0], [5.1, 317.0], [5.2, 320.0], [5.3, 323.0], [5.4, 326.0], [5.5, 331.0], [5.6, 335.0], [5.7, 338.0], [5.8, 341.0], [5.9, 344.0], [6.0, 347.0], [6.1, 350.0], [6.2, 351.0], [6.3, 353.0], [6.4, 356.0], [6.5, 359.0], [6.6, 360.0], [6.7, 363.0], [6.8, 365.0], [6.9, 367.0], [7.0, 369.0], [7.1, 370.0], [7.2, 372.0], [7.3, 374.0], [7.4, 375.0], [7.5, 377.0], [7.6, 378.0], [7.7, 380.0], [7.8, 381.0], [7.9, 383.0], [8.0, 384.0], [8.1, 386.0], [8.2, 387.0], [8.3, 389.0], [8.4, 390.0], [8.5, 391.0], [8.6, 393.0], [8.7, 395.0], [8.8, 397.0], [8.9, 398.0], [9.0, 399.0], [9.1, 400.0], [9.2, 401.0], [9.3, 402.0], [9.4, 402.0], [9.5, 404.0], [9.6, 405.0], [9.7, 406.0], [9.8, 407.0], [9.9, 408.0], [10.0, 409.0], [10.1, 410.0], [10.2, 412.0], [10.3, 412.0], [10.4, 413.0], [10.5, 414.0], [10.6, 414.0], [10.7, 415.0], [10.8, 417.0], [10.9, 418.0], [11.0, 419.0], [11.1, 419.0], [11.2, 421.0], [11.3, 421.0], [11.4, 422.0], [11.5, 423.0], [11.6, 423.0], [11.7, 424.0], [11.8, 425.0], [11.9, 425.0], [12.0, 426.0], [12.1, 427.0], [12.2, 428.0], [12.3, 429.0], [12.4, 430.0], [12.5, 430.0], [12.6, 431.0], [12.7, 432.0], [12.8, 432.0], [12.9, 433.0], [13.0, 434.0], [13.1, 434.0], [13.2, 435.0], [13.3, 436.0], [13.4, 436.0], [13.5, 437.0], [13.6, 438.0], [13.7, 439.0], [13.8, 439.0], [13.9, 440.0], [14.0, 440.0], [14.1, 441.0], [14.2, 441.0], [14.3, 442.0], [14.4, 443.0], [14.5, 444.0], [14.6, 444.0], [14.7, 445.0], [14.8, 446.0], [14.9, 447.0], [15.0, 448.0], [15.1, 448.0], [15.2, 449.0], [15.3, 449.0], [15.4, 450.0], [15.5, 451.0], [15.6, 452.0], [15.7, 452.0], [15.8, 453.0], [15.9, 453.0], [16.0, 454.0], [16.1, 455.0], [16.2, 456.0], [16.3, 457.0], [16.4, 457.0], [16.5, 458.0], [16.6, 459.0], [16.7, 459.0], [16.8, 460.0], [16.9, 460.0], [17.0, 461.0], [17.1, 462.0], [17.2, 462.0], [17.3, 463.0], [17.4, 463.0], [17.5, 464.0], [17.6, 464.0], [17.7, 465.0], [17.8, 465.0], [17.9, 465.0], [18.0, 466.0], [18.1, 466.0], [18.2, 467.0], [18.3, 468.0], [18.4, 468.0], [18.5, 469.0], [18.6, 469.0], [18.7, 470.0], [18.8, 470.0], [18.9, 471.0], [19.0, 472.0], [19.1, 472.0], [19.2, 472.0], [19.3, 473.0], [19.4, 473.0], [19.5, 474.0], [19.6, 474.0], [19.7, 475.0], [19.8, 476.0], [19.9, 476.0], [20.0, 477.0], [20.1, 477.0], [20.2, 477.0], [20.3, 478.0], [20.4, 478.0], [20.5, 479.0], [20.6, 479.0], [20.7, 480.0], [20.8, 480.0], [20.9, 481.0], [21.0, 481.0], [21.1, 482.0], [21.2, 482.0], [21.3, 483.0], [21.4, 483.0], [21.5, 484.0], [21.6, 484.0], [21.7, 485.0], [21.8, 485.0], [21.9, 486.0], [22.0, 486.0], [22.1, 486.0], [22.2, 487.0], [22.3, 487.0], [22.4, 488.0], [22.5, 488.0], [22.6, 489.0], [22.7, 489.0], [22.8, 490.0], [22.9, 491.0], [23.0, 491.0], [23.1, 492.0], [23.2, 492.0], [23.3, 492.0], [23.4, 493.0], [23.5, 493.0], [23.6, 494.0], [23.7, 494.0], [23.8, 495.0], [23.9, 495.0], [24.0, 496.0], [24.1, 496.0], [24.2, 497.0], [24.3, 497.0], [24.4, 498.0], [24.5, 498.0], [24.6, 499.0], [24.7, 499.0], [24.8, 499.0], [24.9, 500.0], [25.0, 500.0], [25.1, 501.0], [25.2, 501.0], [25.3, 502.0], [25.4, 502.0], [25.5, 502.0], [25.6, 503.0], [25.7, 503.0], [25.8, 503.0], [25.9, 504.0], [26.0, 504.0], [26.1, 504.0], [26.2, 505.0], [26.3, 505.0], [26.4, 506.0], [26.5, 506.0], [26.6, 507.0], [26.7, 507.0], [26.8, 508.0], [26.9, 508.0], [27.0, 509.0], [27.1, 509.0], [27.2, 509.0], [27.3, 510.0], [27.4, 510.0], [27.5, 510.0], [27.6, 511.0], [27.7, 511.0], [27.8, 512.0], [27.9, 512.0], [28.0, 513.0], [28.1, 513.0], [28.2, 513.0], [28.3, 514.0], [28.4, 514.0], [28.5, 514.0], [28.6, 515.0], [28.7, 515.0], [28.8, 516.0], [28.9, 516.0], [29.0, 516.0], [29.1, 517.0], [29.2, 517.0], [29.3, 517.0], [29.4, 518.0], [29.5, 518.0], [29.6, 519.0], [29.7, 519.0], [29.8, 519.0], [29.9, 520.0], [30.0, 520.0], [30.1, 521.0], [30.2, 521.0], [30.3, 521.0], [30.4, 522.0], [30.5, 522.0], [30.6, 523.0], [30.7, 523.0], [30.8, 523.0], [30.9, 524.0], [31.0, 524.0], [31.1, 524.0], [31.2, 525.0], [31.3, 525.0], [31.4, 525.0], [31.5, 526.0], [31.6, 526.0], [31.7, 526.0], [31.8, 527.0], [31.9, 527.0], [32.0, 528.0], [32.1, 528.0], [32.2, 528.0], [32.3, 529.0], [32.4, 529.0], [32.5, 529.0], [32.6, 530.0], [32.7, 530.0], [32.8, 531.0], [32.9, 531.0], [33.0, 531.0], [33.1, 532.0], [33.2, 532.0], [33.3, 532.0], [33.4, 533.0], [33.5, 533.0], [33.6, 534.0], [33.7, 534.0], [33.8, 535.0], [33.9, 535.0], [34.0, 535.0], [34.1, 536.0], [34.2, 536.0], [34.3, 536.0], [34.4, 537.0], [34.5, 537.0], [34.6, 537.0], [34.7, 538.0], [34.8, 538.0], [34.9, 538.0], [35.0, 539.0], [35.1, 539.0], [35.2, 539.0], [35.3, 539.0], [35.4, 540.0], [35.5, 540.0], [35.6, 540.0], [35.7, 541.0], [35.8, 541.0], [35.9, 542.0], [36.0, 542.0], [36.1, 543.0], [36.2, 543.0], [36.3, 543.0], [36.4, 544.0], [36.5, 544.0], [36.6, 544.0], [36.7, 545.0], [36.8, 545.0], [36.9, 546.0], [37.0, 547.0], [37.1, 547.0], [37.2, 547.0], [37.3, 548.0], [37.4, 548.0], [37.5, 548.0], [37.6, 549.0], [37.7, 549.0], [37.8, 550.0], [37.9, 550.0], [38.0, 551.0], [38.1, 551.0], [38.2, 551.0], [38.3, 552.0], [38.4, 552.0], [38.5, 553.0], [38.6, 553.0], [38.7, 553.0], [38.8, 554.0], [38.9, 554.0], [39.0, 555.0], [39.1, 555.0], [39.2, 555.0], [39.3, 556.0], [39.4, 556.0], [39.5, 557.0], [39.6, 557.0], [39.7, 557.0], [39.8, 558.0], [39.9, 558.0], [40.0, 559.0], [40.1, 559.0], [40.2, 559.0], [40.3, 559.0], [40.4, 560.0], [40.5, 560.0], [40.6, 560.0], [40.7, 561.0], [40.8, 561.0], [40.9, 562.0], [41.0, 562.0], [41.1, 562.0], [41.2, 563.0], [41.3, 563.0], [41.4, 564.0], [41.5, 564.0], [41.6, 565.0], [41.7, 565.0], [41.8, 565.0], [41.9, 566.0], [42.0, 566.0], [42.1, 567.0], [42.2, 567.0], [42.3, 568.0], [42.4, 568.0], [42.5, 569.0], [42.6, 569.0], [42.7, 570.0], [42.8, 570.0], [42.9, 570.0], [43.0, 571.0], [43.1, 571.0], [43.2, 571.0], [43.3, 571.0], [43.4, 572.0], [43.5, 572.0], [43.6, 572.0], [43.7, 573.0], [43.8, 573.0], [43.9, 574.0], [44.0, 574.0], [44.1, 574.0], [44.2, 575.0], [44.3, 575.0], [44.4, 575.0], [44.5, 576.0], [44.6, 576.0], [44.7, 576.0], [44.8, 577.0], [44.9, 577.0], [45.0, 577.0], [45.1, 578.0], [45.2, 578.0], [45.3, 579.0], [45.4, 579.0], [45.5, 579.0], [45.6, 579.0], [45.7, 580.0], [45.8, 581.0], [45.9, 581.0], [46.0, 582.0], [46.1, 582.0], [46.2, 582.0], [46.3, 582.0], [46.4, 583.0], [46.5, 583.0], [46.6, 584.0], [46.7, 584.0], [46.8, 585.0], [46.9, 585.0], [47.0, 586.0], [47.1, 586.0], [47.2, 586.0], [47.3, 587.0], [47.4, 587.0], [47.5, 588.0], [47.6, 588.0], [47.7, 589.0], [47.8, 589.0], [47.9, 590.0], [48.0, 590.0], [48.1, 591.0], [48.2, 592.0], [48.3, 592.0], [48.4, 593.0], [48.5, 593.0], [48.6, 593.0], [48.7, 593.0], [48.8, 594.0], [48.9, 594.0], [49.0, 595.0], [49.1, 595.0], [49.2, 596.0], [49.3, 596.0], [49.4, 596.0], [49.5, 597.0], [49.6, 597.0], [49.7, 598.0], [49.8, 598.0], [49.9, 598.0], [50.0, 599.0], [50.1, 599.0], [50.2, 599.0], [50.3, 600.0], [50.4, 600.0], [50.5, 601.0], [50.6, 601.0], [50.7, 602.0], [50.8, 602.0], [50.9, 603.0], [51.0, 603.0], [51.1, 603.0], [51.2, 604.0], [51.3, 604.0], [51.4, 605.0], [51.5, 605.0], [51.6, 606.0], [51.7, 606.0], [51.8, 606.0], [51.9, 606.0], [52.0, 607.0], [52.1, 608.0], [52.2, 608.0], [52.3, 608.0], [52.4, 609.0], [52.5, 609.0], [52.6, 609.0], [52.7, 610.0], [52.8, 610.0], [52.9, 611.0], [53.0, 611.0], [53.1, 612.0], [53.2, 612.0], [53.3, 612.0], [53.4, 612.0], [53.5, 613.0], [53.6, 613.0], [53.7, 613.0], [53.8, 614.0], [53.9, 614.0], [54.0, 615.0], [54.1, 615.0], [54.2, 615.0], [54.3, 616.0], [54.4, 616.0], [54.5, 617.0], [54.6, 617.0], [54.7, 618.0], [54.8, 618.0], [54.9, 618.0], [55.0, 619.0], [55.1, 619.0], [55.2, 620.0], [55.3, 620.0], [55.4, 621.0], [55.5, 621.0], [55.6, 622.0], [55.7, 622.0], [55.8, 623.0], [55.9, 623.0], [56.0, 623.0], [56.1, 624.0], [56.2, 625.0], [56.3, 625.0], [56.4, 625.0], [56.5, 626.0], [56.6, 626.0], [56.7, 627.0], [56.8, 627.0], [56.9, 628.0], [57.0, 628.0], [57.1, 628.0], [57.2, 629.0], [57.3, 629.0], [57.4, 630.0], [57.5, 630.0], [57.6, 631.0], [57.7, 631.0], [57.8, 632.0], [57.9, 632.0], [58.0, 633.0], [58.1, 633.0], [58.2, 634.0], [58.3, 635.0], [58.4, 636.0], [58.5, 636.0], [58.6, 637.0], [58.7, 637.0], [58.8, 638.0], [58.9, 638.0], [59.0, 639.0], [59.1, 640.0], [59.2, 640.0], [59.3, 641.0], [59.4, 642.0], [59.5, 642.0], [59.6, 643.0], [59.7, 643.0], [59.8, 644.0], [59.9, 644.0], [60.0, 645.0], [60.1, 646.0], [60.2, 646.0], [60.3, 647.0], [60.4, 647.0], [60.5, 648.0], [60.6, 648.0], [60.7, 649.0], [60.8, 649.0], [60.9, 650.0], [61.0, 651.0], [61.1, 651.0], [61.2, 652.0], [61.3, 653.0], [61.4, 653.0], [61.5, 654.0], [61.6, 654.0], [61.7, 655.0], [61.8, 656.0], [61.9, 656.0], [62.0, 657.0], [62.1, 658.0], [62.2, 659.0], [62.3, 660.0], [62.4, 660.0], [62.5, 661.0], [62.6, 661.0], [62.7, 662.0], [62.8, 663.0], [62.9, 663.0], [63.0, 664.0], [63.1, 665.0], [63.2, 666.0], [63.3, 666.0], [63.4, 667.0], [63.5, 667.0], [63.6, 668.0], [63.7, 669.0], [63.8, 670.0], [63.9, 670.0], [64.0, 671.0], [64.1, 672.0], [64.2, 673.0], [64.3, 674.0], [64.4, 675.0], [64.5, 676.0], [64.6, 677.0], [64.7, 677.0], [64.8, 678.0], [64.9, 679.0], [65.0, 680.0], [65.1, 681.0], [65.2, 681.0], [65.3, 682.0], [65.4, 683.0], [65.5, 684.0], [65.6, 685.0], [65.7, 685.0], [65.8, 685.0], [65.9, 686.0], [66.0, 687.0], [66.1, 688.0], [66.2, 689.0], [66.3, 690.0], [66.4, 691.0], [66.5, 691.0], [66.6, 692.0], [66.7, 693.0], [66.8, 694.0], [66.9, 696.0], [67.0, 696.0], [67.1, 697.0], [67.2, 698.0], [67.3, 698.0], [67.4, 699.0], [67.5, 699.0], [67.6, 700.0], [67.7, 701.0], [67.8, 702.0], [67.9, 703.0], [68.0, 704.0], [68.1, 704.0], [68.2, 705.0], [68.3, 706.0], [68.4, 706.0], [68.5, 707.0], [68.6, 708.0], [68.7, 709.0], [68.8, 710.0], [68.9, 711.0], [69.0, 712.0], [69.1, 712.0], [69.2, 713.0], [69.3, 714.0], [69.4, 714.0], [69.5, 715.0], [69.6, 716.0], [69.7, 717.0], [69.8, 718.0], [69.9, 719.0], [70.0, 719.0], [70.1, 720.0], [70.2, 721.0], [70.3, 722.0], [70.4, 723.0], [70.5, 724.0], [70.6, 726.0], [70.7, 727.0], [70.8, 729.0], [70.9, 730.0], [71.0, 731.0], [71.1, 732.0], [71.2, 733.0], [71.3, 734.0], [71.4, 735.0], [71.5, 737.0], [71.6, 738.0], [71.7, 739.0], [71.8, 740.0], [71.9, 741.0], [72.0, 742.0], [72.1, 744.0], [72.2, 745.0], [72.3, 746.0], [72.4, 747.0], [72.5, 748.0], [72.6, 749.0], [72.7, 750.0], [72.8, 751.0], [72.9, 753.0], [73.0, 755.0], [73.1, 755.0], [73.2, 757.0], [73.3, 758.0], [73.4, 760.0], [73.5, 762.0], [73.6, 763.0], [73.7, 764.0], [73.8, 765.0], [73.9, 766.0], [74.0, 767.0], [74.1, 769.0], [74.2, 771.0], [74.3, 773.0], [74.4, 775.0], [74.5, 776.0], [74.6, 778.0], [74.7, 779.0], [74.8, 781.0], [74.9, 783.0], [75.0, 784.0], [75.1, 785.0], [75.2, 787.0], [75.3, 789.0], [75.4, 791.0], [75.5, 793.0], [75.6, 794.0], [75.7, 795.0], [75.8, 797.0], [75.9, 798.0], [76.0, 800.0], [76.1, 802.0], [76.2, 804.0], [76.3, 806.0], [76.4, 809.0], [76.5, 811.0], [76.6, 812.0], [76.7, 815.0], [76.8, 817.0], [76.9, 818.0], [77.0, 820.0], [77.1, 822.0], [77.2, 825.0], [77.3, 826.0], [77.4, 829.0], [77.5, 831.0], [77.6, 832.0], [77.7, 835.0], [77.8, 837.0], [77.9, 839.0], [78.0, 841.0], [78.1, 843.0], [78.2, 845.0], [78.3, 848.0], [78.4, 851.0], [78.5, 854.0], [78.6, 856.0], [78.7, 857.0], [78.8, 859.0], [78.9, 863.0], [79.0, 866.0], [79.1, 869.0], [79.2, 874.0], [79.3, 879.0], [79.4, 882.0], [79.5, 884.0], [79.6, 887.0], [79.7, 890.0], [79.8, 893.0], [79.9, 897.0], [80.0, 900.0], [80.1, 902.0], [80.2, 905.0], [80.3, 909.0], [80.4, 913.0], [80.5, 915.0], [80.6, 919.0], [80.7, 922.0], [80.8, 924.0], [80.9, 928.0], [81.0, 931.0], [81.1, 933.0], [81.2, 936.0], [81.3, 939.0], [81.4, 940.0], [81.5, 943.0], [81.6, 945.0], [81.7, 948.0], [81.8, 950.0], [81.9, 952.0], [82.0, 954.0], [82.1, 956.0], [82.2, 958.0], [82.3, 961.0], [82.4, 965.0], [82.5, 968.0], [82.6, 972.0], [82.7, 974.0], [82.8, 977.0], [82.9, 980.0], [83.0, 984.0], [83.1, 987.0], [83.2, 990.0], [83.3, 991.0], [83.4, 995.0], [83.5, 999.0], [83.6, 1003.0], [83.7, 1006.0], [83.8, 1008.0], [83.9, 1010.0], [84.0, 1013.0], [84.1, 1015.0], [84.2, 1017.0], [84.3, 1019.0], [84.4, 1021.0], [84.5, 1025.0], [84.6, 1028.0], [84.7, 1029.0], [84.8, 1033.0], [84.9, 1036.0], [85.0, 1037.0], [85.1, 1042.0], [85.2, 1043.0], [85.3, 1047.0], [85.4, 1050.0], [85.5, 1052.0], [85.6, 1055.0], [85.7, 1057.0], [85.8, 1059.0], [85.9, 1063.0], [86.0, 1065.0], [86.1, 1068.0], [86.2, 1070.0], [86.3, 1073.0], [86.4, 1076.0], [86.5, 1079.0], [86.6, 1080.0], [86.7, 1083.0], [86.8, 1087.0], [86.9, 1089.0], [87.0, 1093.0], [87.1, 1096.0], [87.2, 1101.0], [87.3, 1105.0], [87.4, 1108.0], [87.5, 1111.0], [87.6, 1113.0], [87.7, 1115.0], [87.8, 1117.0], [87.9, 1121.0], [88.0, 1124.0], [88.1, 1127.0], [88.2, 1129.0], [88.3, 1132.0], [88.4, 1134.0], [88.5, 1137.0], [88.6, 1141.0], [88.7, 1145.0], [88.8, 1149.0], [88.9, 1156.0], [89.0, 1159.0], [89.1, 1163.0], [89.2, 1169.0], [89.3, 1173.0], [89.4, 1174.0], [89.5, 1181.0], [89.6, 1186.0], [89.7, 1192.0], [89.8, 1198.0], [89.9, 1204.0], [90.0, 1212.0], [90.1, 1219.0], [90.2, 1227.0], [90.3, 1234.0], [90.4, 1244.0], [90.5, 1250.0], [90.6, 1257.0], [90.7, 1267.0], [90.8, 1275.0], [90.9, 1278.0], [91.0, 1285.0], [91.1, 1290.0], [91.2, 1291.0], [91.3, 1298.0], [91.4, 1303.0], [91.5, 1308.0], [91.6, 1317.0], [91.7, 1324.0], [91.8, 1332.0], [91.9, 1336.0], [92.0, 1341.0], [92.1, 1345.0], [92.2, 1347.0], [92.3, 1351.0], [92.4, 1356.0], [92.5, 1361.0], [92.6, 1364.0], [92.7, 1371.0], [92.8, 1376.0], [92.9, 1387.0], [93.0, 1392.0], [93.1, 1396.0], [93.2, 1403.0], [93.3, 1409.0], [93.4, 1412.0], [93.5, 1416.0], [93.6, 1422.0], [93.7, 1430.0], [93.8, 1435.0], [93.9, 1438.0], [94.0, 1449.0], [94.1, 1460.0], [94.2, 1466.0], [94.3, 1476.0], [94.4, 1486.0], [94.5, 1492.0], [94.6, 1499.0], [94.7, 1506.0], [94.8, 1514.0], [94.9, 1521.0], [95.0, 1526.0], [95.1, 1534.0], [95.2, 1540.0], [95.3, 1548.0], [95.4, 1556.0], [95.5, 1562.0], [95.6, 1567.0], [95.7, 1575.0], [95.8, 1580.0], [95.9, 1586.0], [96.0, 1591.0], [96.1, 1594.0], [96.2, 1601.0], [96.3, 1606.0], [96.4, 1614.0], [96.5, 1622.0], [96.6, 1630.0], [96.7, 1641.0], [96.8, 1651.0], [96.9, 1657.0], [97.0, 1669.0], [97.1, 1683.0], [97.2, 1697.0], [97.3, 1706.0], [97.4, 1722.0], [97.5, 1741.0], [97.6, 1756.0], [97.7, 1785.0], [97.8, 1811.0], [97.9, 1825.0], [98.0, 1845.0], [98.1, 1860.0], [98.2, 1875.0], [98.3, 1897.0], [98.4, 1905.0], [98.5, 1931.0], [98.6, 1968.0], [98.7, 1984.0], [98.8, 1993.0], [98.9, 2002.0], [99.0, 2017.0], [99.1, 2033.0], [99.2, 2053.0], [99.3, 2065.0], [99.4, 2091.0], [99.5, 2185.0], [99.6, 2250.0], [99.7, 2353.0], [99.8, 2577.0], [99.9, 2901.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2739.0, "series": [{"data": [[0.0, 86.0], [600.0, 1865.0], [700.0, 909.0], [800.0, 438.0], [900.0, 379.0], [1000.0, 394.0], [1100.0, 286.0], [1200.0, 164.0], [1300.0, 194.0], [1400.0, 158.0], [1500.0, 168.0], [100.0, 247.0], [1600.0, 117.0], [1700.0, 54.0], [1800.0, 61.0], [1900.0, 60.0], [2000.0, 60.0], [2100.0, 13.0], [2300.0, 11.0], [2200.0, 8.0], [2400.0, 5.0], [2500.0, 4.0], [2600.0, 6.0], [2800.0, 1.0], [2700.0, 3.0], [2900.0, 3.0], [3100.0, 1.0], [200.0, 158.0], [3300.0, 1.0], [4000.0, 1.0], [4200.0, 1.0], [4300.0, 1.0], [4400.0, 1.0], [4600.0, 1.0], [300.0, 486.0], [5000.0, 1.0], [400.0, 1700.0], [500.0, 2739.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 5000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 581.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 7505.0, "series": [{"data": [[0.0, 2699.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 7505.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 581.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 21.257142857142853, "minX": 1.79838504E12, "maxY": 138.16946935724968, "series": [{"data": [[1.79838504E12, 21.257142857142853], [1.7983851E12, 132.86235642830664], [1.79838516E12, 138.16946935724968]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838516E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 70.0, "minX": 1.0, "maxY": 807.875, "series": [{"data": [[2.0, 494.0], [6.0, 453.75], [9.0, 221.0], [10.0, 419.0], [11.0, 103.5], [12.0, 295.6666666666667], [14.0, 410.0], [15.0, 363.4], [16.0, 89.5], [18.0, 121.0], [19.0, 328.5714285714286], [20.0, 177.8], [21.0, 103.5], [23.0, 336.0], [25.0, 223.42857142857142], [26.0, 152.0], [27.0, 287.8], [28.0, 183.2], [29.0, 120.0], [30.0, 147.6], [31.0, 257.6666666666667], [32.0, 81.5], [33.0, 122.5], [34.0, 222.5], [35.0, 252.14285714285717], [36.0, 139.0], [37.0, 154.0], [38.0, 143.0], [39.0, 108.0], [40.0, 252.83333333333334], [41.0, 188.33333333333331], [42.0, 70.0], [43.0, 394.0], [44.0, 313.0], [45.0, 304.9166666666667], [46.0, 202.3], [47.0, 135.33333333333334], [48.0, 196.77777777777777], [49.0, 431.0], [50.0, 121.75], [51.0, 139.0], [52.0, 246.46153846153848], [53.0, 145.0], [54.0, 271.45454545454544], [55.0, 162.33333333333331], [56.0, 85.0], [57.0, 183.07692307692307], [58.0, 178.16666666666669], [59.0, 183.60000000000002], [60.0, 89.6], [61.0, 106.22222222222223], [62.0, 118.875], [64.0, 479.1666666666667], [65.0, 258.6], [66.0, 309.3846153846154], [67.0, 289.0], [68.0, 437.0], [69.0, 406.2352941176471], [70.0, 396.6], [71.0, 416.0], [72.0, 473.27272727272725], [73.0, 481.2], [74.0, 373.80000000000007], [75.0, 321.5], [76.0, 149.39999999999998], [77.0, 315.0], [78.0, 256.0], [79.0, 210.66666666666669], [80.0, 214.76923076923077], [82.0, 265.5], [83.0, 424.6666666666667], [84.0, 317.125], [85.0, 257.88235294117646], [86.0, 149.76923076923075], [87.0, 210.28571428571428], [88.0, 128.83333333333331], [89.0, 252.625], [90.0, 145.0], [91.0, 260.85714285714283], [92.0, 156.14285714285714], [93.0, 215.39999999999998], [94.0, 320.6], [95.0, 298.61538461538464], [96.0, 355.57142857142856], [97.0, 404.1666666666667], [98.0, 369.6666666666667], [99.0, 386.79999999999995], [100.0, 441.6666666666667], [101.0, 534.6666666666666], [102.0, 510.1111111111111], [103.0, 512.1666666666667], [104.0, 515.4], [106.0, 684.2857142857143], [107.0, 704.3333333333334], [105.0, 500.0], [108.0, 755.5], [109.0, 781.0625], [110.0, 783.0], [111.0, 807.875], [112.0, 802.6666666666666], [113.0, 647.9285714285713], [114.0, 773.4210526315788], [115.0, 694.625], [116.0, 657.5454545454546], [117.0, 559.0000000000001], [118.0, 595.6], [119.0, 529.2142857142858], [120.0, 512.5], [121.0, 487.6], [122.0, 480.5], [123.0, 564.1538461538461], [124.0, 577.9090909090909], [125.0, 547.5999999999999], [126.0, 501.0], [127.0, 515.1818181818181], [128.0, 528.6923076923077], [129.0, 541.4666666666667], [130.0, 565.6111111111112], [131.0, 592.0], [132.0, 550.4285714285714], [133.0, 641.5], [134.0, 600.7222222222222], [135.0, 476.0740740740741], [136.0, 403.50000000000006], [137.0, 349.1666666666667], [138.0, 369.47368421052636], [139.0, 478.57142857142856], [140.0, 741.2748208802462], [1.0, 412.0]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[135.1337969401949, 708.0361613351864]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 140.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 78.16666666666667, "minX": 1.79838504E12, "maxY": 2476594.433333333, "series": [{"data": [[1.79838504E12, 16057.383333333333], [1.7983851E12, 2476594.433333333], [1.79838516E12, 2455495.0]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79838504E12, 78.16666666666667], [1.7983851E12, 12055.533333333333], [1.79838516E12, 11952.8]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838516E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 143.5142857142857, "minX": 1.79838504E12, "maxY": 753.4263826606862, "series": [{"data": [[1.79838504E12, 143.5142857142857], [1.7983851E12, 666.6930344572085], [1.79838516E12, 753.4263826606862]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838516E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 139.48571428571432, "minX": 1.79838504E12, "maxY": 735.8008221225696, "series": [{"data": [[1.79838504E12, 139.48571428571432], [1.7983851E12, 655.9255279733248], [1.79838516E12, 735.8008221225696]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838516E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 2.553723601333818, "minX": 1.79838504E12, "maxY": 26.657142857142862, "series": [{"data": [[1.79838504E12, 26.657142857142862], [1.7983851E12, 2.553723601333818], [1.79838516E12, 11.04185351270551]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838516E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 45.0, "minX": 1.79838504E12, "maxY": 5040.0, "series": [{"data": [[1.79838504E12, 236.0], [1.7983851E12, 1851.0], [1.79838516E12, 5040.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79838504E12, 77.0], [1.7983851E12, 45.0], [1.79838516E12, 50.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79838504E12, 221.4], [1.7983851E12, 1083.0], [1.79838516E12, 1329.0999999999995]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79838504E12, 236.0], [1.7983851E12, 1601.0200000000004], [1.79838516E12, 2185.4700000000003]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79838504E12, 138.0], [1.7983851E12, 600.5], [1.79838516E12, 598.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79838504E12, 228.79999999999995], [1.7983851E12, 1374.0500000000002], [1.79838516E12, 1724.3999999999978]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838516E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 109.0, "minX": 1.0, "maxY": 1659.5, "series": [{"data": [[11.0, 121.0], [22.0, 1024.5], [23.0, 138.0], [24.0, 731.0], [33.0, 109.0], [32.0, 882.0], [38.0, 1296.5], [40.0, 715.0], [48.0, 1394.0], [51.0, 140.0], [54.0, 114.0], [56.0, 572.0], [58.0, 768.5], [59.0, 1147.0], [60.0, 761.5], [62.0, 1659.5], [67.0, 367.0], [64.0, 1392.5], [65.0, 1162.0], [66.0, 434.0], [68.0, 387.0], [71.0, 415.0], [70.0, 1503.0], [74.0, 1259.5], [72.0, 1352.0], [75.0, 1264.5], [78.0, 1435.5], [76.0, 822.5], [82.0, 1106.5], [80.0, 1586.5], [87.0, 163.0], [84.0, 1026.5], [86.0, 1024.0], [90.0, 599.0], [91.0, 613.0], [88.0, 617.5], [92.0, 625.0], [95.0, 800.0], [93.0, 721.0], [94.0, 592.5], [98.0, 702.5], [97.0, 582.0], [99.0, 652.0], [96.0, 632.5], [100.0, 602.5], [101.0, 1337.0], [103.0, 566.0], [102.0, 634.0], [105.0, 504.0], [104.0, 582.0], [107.0, 543.0], [109.0, 560.0], [108.0, 609.0], [111.0, 483.0], [114.0, 540.0], [113.0, 602.0], [112.0, 596.0], [115.0, 497.0], [116.0, 545.5], [119.0, 525.0], [117.0, 516.0], [118.0, 480.0], [121.0, 558.0], [122.0, 477.0], [120.0, 568.0], [124.0, 600.5], [128.0, 448.0], [156.0, 1181.0], [1.0, 221.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 156.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 102.0, "minX": 1.0, "maxY": 1577.5, "series": [{"data": [[11.0, 102.0], [22.0, 1020.0], [23.0, 134.0], [24.0, 709.0], [33.0, 108.0], [32.0, 851.5], [38.0, 1209.0], [40.0, 711.0], [48.0, 1247.5], [51.0, 137.0], [54.0, 107.5], [56.0, 558.0], [58.0, 748.5], [59.0, 1145.0], [60.0, 755.0], [62.0, 1538.5], [67.0, 365.0], [64.0, 1386.5], [65.0, 1137.0], [66.0, 427.5], [68.0, 385.0], [71.0, 413.0], [70.0, 1496.5], [74.0, 1256.0], [72.0, 1341.5], [75.0, 1247.5], [78.0, 1424.5], [76.0, 812.0], [82.0, 1097.5], [80.0, 1577.5], [87.0, 154.0], [84.0, 1021.5], [86.0, 1020.0], [90.0, 592.5], [91.0, 595.0], [88.0, 610.0], [92.0, 609.0], [95.0, 793.0], [93.0, 709.0], [94.0, 586.5], [98.0, 683.5], [97.0, 568.5], [99.0, 641.0], [96.0, 622.5], [100.0, 592.0], [101.0, 1324.0], [103.0, 561.0], [102.0, 613.5], [105.0, 493.0], [104.0, 576.0], [107.0, 533.0], [109.0, 545.5], [108.0, 600.0], [111.0, 475.0], [114.0, 533.0], [113.0, 586.0], [112.0, 582.0], [115.0, 485.0], [116.0, 538.0], [119.0, 511.5], [117.0, 504.0], [118.0, 464.0], [121.0, 548.0], [122.0, 467.5], [120.0, 550.0], [124.0, 575.5], [128.0, 445.0], [156.0, 1005.5], [1.0, 218.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 156.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 0.6833333333333333, "minX": 1.79838504E12, "maxY": 90.75, "series": [{"data": [[1.79838504E12, 0.6833333333333333], [1.7983851E12, 90.75], [1.79838516E12, 88.31666666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838516E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.5833333333333334, "minX": 1.79838504E12, "maxY": 89.96666666666667, "series": [{"data": [[1.79838504E12, 0.5833333333333334], [1.7983851E12, 89.96666666666667], [1.79838516E12, 89.2]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838516E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.5833333333333334, "minX": 1.79838504E12, "maxY": 89.96666666666667, "series": [{"data": [[1.79838504E12, 0.5833333333333334], [1.7983851E12, 89.96666666666667], [1.79838516E12, 89.2]], "isOverall": false, "label": "GET Login Page-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838516E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.5833333333333334, "minX": 1.79838504E12, "maxY": 89.96666666666667, "series": [{"data": [[1.79838504E12, 0.5833333333333334], [1.7983851E12, 89.96666666666667], [1.79838516E12, 89.2]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838516E12, "title": "Total Transactions Per Second"}},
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

