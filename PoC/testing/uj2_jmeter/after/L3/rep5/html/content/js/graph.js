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
        data: {"result": {"minY": 48.0, "minX": 0.0, "maxY": 2320.0, "series": [{"data": [[0.0, 48.0], [0.1, 59.0], [0.2, 65.0], [0.3, 74.0], [0.4, 82.0], [0.5, 86.0], [0.6, 90.0], [0.7, 98.0], [0.8, 101.0], [0.9, 106.0], [1.0, 110.0], [1.1, 114.0], [1.2, 118.0], [1.3, 122.0], [1.4, 125.0], [1.5, 129.0], [1.6, 132.0], [1.7, 137.0], [1.8, 140.0], [1.9, 146.0], [2.0, 148.0], [2.1, 151.0], [2.2, 154.0], [2.3, 157.0], [2.4, 160.0], [2.5, 162.0], [2.6, 164.0], [2.7, 166.0], [2.8, 171.0], [2.9, 175.0], [3.0, 177.0], [3.1, 179.0], [3.2, 183.0], [3.3, 186.0], [3.4, 190.0], [3.5, 193.0], [3.6, 196.0], [3.7, 202.0], [3.8, 207.0], [3.9, 213.0], [4.0, 216.0], [4.1, 224.0], [4.2, 229.0], [4.3, 237.0], [4.4, 242.0], [4.5, 247.0], [4.6, 252.0], [4.7, 256.0], [4.8, 259.0], [4.9, 265.0], [5.0, 270.0], [5.1, 277.0], [5.2, 287.0], [5.3, 291.0], [5.4, 294.0], [5.5, 298.0], [5.6, 302.0], [5.7, 306.0], [5.8, 312.0], [5.9, 317.0], [6.0, 320.0], [6.1, 322.0], [6.2, 324.0], [6.3, 327.0], [6.4, 329.0], [6.5, 332.0], [6.6, 335.0], [6.7, 338.0], [6.8, 340.0], [6.9, 342.0], [7.0, 343.0], [7.1, 344.0], [7.2, 345.0], [7.3, 347.0], [7.4, 348.0], [7.5, 349.0], [7.6, 351.0], [7.7, 352.0], [7.8, 353.0], [7.9, 354.0], [8.0, 356.0], [8.1, 357.0], [8.2, 358.0], [8.3, 359.0], [8.4, 360.0], [8.5, 361.0], [8.6, 362.0], [8.7, 363.0], [8.8, 364.0], [8.9, 366.0], [9.0, 366.0], [9.1, 367.0], [9.2, 368.0], [9.3, 369.0], [9.4, 370.0], [9.5, 371.0], [9.6, 372.0], [9.7, 374.0], [9.8, 375.0], [9.9, 376.0], [10.0, 377.0], [10.1, 378.0], [10.2, 379.0], [10.3, 380.0], [10.4, 380.0], [10.5, 381.0], [10.6, 382.0], [10.7, 382.0], [10.8, 383.0], [10.9, 384.0], [11.0, 385.0], [11.1, 386.0], [11.2, 386.0], [11.3, 388.0], [11.4, 389.0], [11.5, 389.0], [11.6, 390.0], [11.7, 391.0], [11.8, 391.0], [11.9, 392.0], [12.0, 393.0], [12.1, 394.0], [12.2, 394.0], [12.3, 395.0], [12.4, 396.0], [12.5, 396.0], [12.6, 397.0], [12.7, 397.0], [12.8, 398.0], [12.9, 399.0], [13.0, 399.0], [13.1, 400.0], [13.2, 401.0], [13.3, 401.0], [13.4, 402.0], [13.5, 403.0], [13.6, 403.0], [13.7, 404.0], [13.8, 405.0], [13.9, 406.0], [14.0, 407.0], [14.1, 407.0], [14.2, 408.0], [14.3, 409.0], [14.4, 409.0], [14.5, 410.0], [14.6, 410.0], [14.7, 411.0], [14.8, 411.0], [14.9, 412.0], [15.0, 413.0], [15.1, 413.0], [15.2, 414.0], [15.3, 415.0], [15.4, 415.0], [15.5, 416.0], [15.6, 417.0], [15.7, 417.0], [15.8, 418.0], [15.9, 419.0], [16.0, 420.0], [16.1, 420.0], [16.2, 421.0], [16.3, 421.0], [16.4, 422.0], [16.5, 422.0], [16.6, 423.0], [16.7, 423.0], [16.8, 423.0], [16.9, 424.0], [17.0, 424.0], [17.1, 425.0], [17.2, 425.0], [17.3, 426.0], [17.4, 426.0], [17.5, 427.0], [17.6, 427.0], [17.7, 428.0], [17.8, 428.0], [17.9, 429.0], [18.0, 430.0], [18.1, 430.0], [18.2, 431.0], [18.3, 431.0], [18.4, 432.0], [18.5, 432.0], [18.6, 433.0], [18.7, 433.0], [18.8, 433.0], [18.9, 434.0], [19.0, 434.0], [19.1, 435.0], [19.2, 435.0], [19.3, 435.0], [19.4, 436.0], [19.5, 436.0], [19.6, 437.0], [19.7, 437.0], [19.8, 438.0], [19.9, 438.0], [20.0, 439.0], [20.1, 439.0], [20.2, 440.0], [20.3, 441.0], [20.4, 441.0], [20.5, 442.0], [20.6, 442.0], [20.7, 442.0], [20.8, 443.0], [20.9, 443.0], [21.0, 443.0], [21.1, 444.0], [21.2, 444.0], [21.3, 445.0], [21.4, 445.0], [21.5, 446.0], [21.6, 446.0], [21.7, 447.0], [21.8, 447.0], [21.9, 447.0], [22.0, 448.0], [22.1, 448.0], [22.2, 449.0], [22.3, 450.0], [22.4, 450.0], [22.5, 451.0], [22.6, 451.0], [22.7, 451.0], [22.8, 452.0], [22.9, 452.0], [23.0, 453.0], [23.1, 453.0], [23.2, 454.0], [23.3, 454.0], [23.4, 455.0], [23.5, 455.0], [23.6, 455.0], [23.7, 456.0], [23.8, 456.0], [23.9, 457.0], [24.0, 458.0], [24.1, 458.0], [24.2, 459.0], [24.3, 459.0], [24.4, 459.0], [24.5, 460.0], [24.6, 460.0], [24.7, 461.0], [24.8, 461.0], [24.9, 461.0], [25.0, 462.0], [25.1, 463.0], [25.2, 463.0], [25.3, 464.0], [25.4, 464.0], [25.5, 465.0], [25.6, 465.0], [25.7, 466.0], [25.8, 467.0], [25.9, 467.0], [26.0, 467.0], [26.1, 468.0], [26.2, 468.0], [26.3, 468.0], [26.4, 469.0], [26.5, 469.0], [26.6, 469.0], [26.7, 470.0], [26.8, 470.0], [26.9, 471.0], [27.0, 471.0], [27.1, 472.0], [27.2, 472.0], [27.3, 473.0], [27.4, 473.0], [27.5, 474.0], [27.6, 474.0], [27.7, 475.0], [27.8, 475.0], [27.9, 476.0], [28.0, 476.0], [28.1, 477.0], [28.2, 477.0], [28.3, 478.0], [28.4, 478.0], [28.5, 478.0], [28.6, 479.0], [28.7, 479.0], [28.8, 480.0], [28.9, 481.0], [29.0, 481.0], [29.1, 482.0], [29.2, 483.0], [29.3, 483.0], [29.4, 484.0], [29.5, 484.0], [29.6, 485.0], [29.7, 485.0], [29.8, 486.0], [29.9, 486.0], [30.0, 487.0], [30.1, 487.0], [30.2, 487.0], [30.3, 488.0], [30.4, 488.0], [30.5, 489.0], [30.6, 489.0], [30.7, 490.0], [30.8, 491.0], [30.9, 492.0], [31.0, 492.0], [31.1, 493.0], [31.2, 493.0], [31.3, 493.0], [31.4, 494.0], [31.5, 494.0], [31.6, 494.0], [31.7, 495.0], [31.8, 495.0], [31.9, 496.0], [32.0, 497.0], [32.1, 497.0], [32.2, 498.0], [32.3, 498.0], [32.4, 499.0], [32.5, 499.0], [32.6, 499.0], [32.7, 500.0], [32.8, 500.0], [32.9, 500.0], [33.0, 501.0], [33.1, 502.0], [33.2, 502.0], [33.3, 502.0], [33.4, 503.0], [33.5, 503.0], [33.6, 504.0], [33.7, 504.0], [33.8, 505.0], [33.9, 505.0], [34.0, 506.0], [34.1, 506.0], [34.2, 507.0], [34.3, 507.0], [34.4, 508.0], [34.5, 508.0], [34.6, 508.0], [34.7, 509.0], [34.8, 509.0], [34.9, 510.0], [35.0, 510.0], [35.1, 510.0], [35.2, 511.0], [35.3, 511.0], [35.4, 512.0], [35.5, 512.0], [35.6, 513.0], [35.7, 513.0], [35.8, 514.0], [35.9, 514.0], [36.0, 515.0], [36.1, 515.0], [36.2, 516.0], [36.3, 516.0], [36.4, 517.0], [36.5, 517.0], [36.6, 518.0], [36.7, 519.0], [36.8, 519.0], [36.9, 520.0], [37.0, 520.0], [37.1, 520.0], [37.2, 521.0], [37.3, 521.0], [37.4, 521.0], [37.5, 522.0], [37.6, 522.0], [37.7, 523.0], [37.8, 524.0], [37.9, 524.0], [38.0, 525.0], [38.1, 526.0], [38.2, 527.0], [38.3, 528.0], [38.4, 528.0], [38.5, 528.0], [38.6, 529.0], [38.7, 529.0], [38.8, 529.0], [38.9, 530.0], [39.0, 530.0], [39.1, 531.0], [39.2, 531.0], [39.3, 532.0], [39.4, 532.0], [39.5, 533.0], [39.6, 533.0], [39.7, 534.0], [39.8, 534.0], [39.9, 535.0], [40.0, 535.0], [40.1, 536.0], [40.2, 536.0], [40.3, 537.0], [40.4, 537.0], [40.5, 538.0], [40.6, 538.0], [40.7, 539.0], [40.8, 539.0], [40.9, 540.0], [41.0, 540.0], [41.1, 541.0], [41.2, 541.0], [41.3, 542.0], [41.4, 543.0], [41.5, 543.0], [41.6, 543.0], [41.7, 544.0], [41.8, 544.0], [41.9, 545.0], [42.0, 545.0], [42.1, 546.0], [42.2, 546.0], [42.3, 547.0], [42.4, 547.0], [42.5, 548.0], [42.6, 548.0], [42.7, 549.0], [42.8, 549.0], [42.9, 550.0], [43.0, 550.0], [43.1, 550.0], [43.2, 551.0], [43.3, 552.0], [43.4, 552.0], [43.5, 552.0], [43.6, 553.0], [43.7, 553.0], [43.8, 554.0], [43.9, 554.0], [44.0, 555.0], [44.1, 555.0], [44.2, 556.0], [44.3, 556.0], [44.4, 557.0], [44.5, 557.0], [44.6, 558.0], [44.7, 558.0], [44.8, 559.0], [44.9, 559.0], [45.0, 560.0], [45.1, 560.0], [45.2, 561.0], [45.3, 561.0], [45.4, 561.0], [45.5, 562.0], [45.6, 562.0], [45.7, 563.0], [45.8, 563.0], [45.9, 564.0], [46.0, 565.0], [46.1, 566.0], [46.2, 567.0], [46.3, 567.0], [46.4, 568.0], [46.5, 568.0], [46.6, 569.0], [46.7, 569.0], [46.8, 570.0], [46.9, 570.0], [47.0, 570.0], [47.1, 571.0], [47.2, 572.0], [47.3, 572.0], [47.4, 573.0], [47.5, 573.0], [47.6, 574.0], [47.7, 574.0], [47.8, 575.0], [47.9, 576.0], [48.0, 576.0], [48.1, 577.0], [48.2, 577.0], [48.3, 578.0], [48.4, 578.0], [48.5, 579.0], [48.6, 579.0], [48.7, 580.0], [48.8, 580.0], [48.9, 581.0], [49.0, 581.0], [49.1, 582.0], [49.2, 583.0], [49.3, 583.0], [49.4, 583.0], [49.5, 584.0], [49.6, 585.0], [49.7, 585.0], [49.8, 585.0], [49.9, 586.0], [50.0, 586.0], [50.1, 587.0], [50.2, 588.0], [50.3, 588.0], [50.4, 589.0], [50.5, 589.0], [50.6, 590.0], [50.7, 590.0], [50.8, 591.0], [50.9, 591.0], [51.0, 592.0], [51.1, 592.0], [51.2, 593.0], [51.3, 594.0], [51.4, 594.0], [51.5, 595.0], [51.6, 595.0], [51.7, 596.0], [51.8, 596.0], [51.9, 597.0], [52.0, 597.0], [52.1, 598.0], [52.2, 598.0], [52.3, 599.0], [52.4, 599.0], [52.5, 600.0], [52.6, 600.0], [52.7, 601.0], [52.8, 602.0], [52.9, 602.0], [53.0, 603.0], [53.1, 603.0], [53.2, 604.0], [53.3, 605.0], [53.4, 605.0], [53.5, 606.0], [53.6, 607.0], [53.7, 607.0], [53.8, 608.0], [53.9, 609.0], [54.0, 609.0], [54.1, 610.0], [54.2, 611.0], [54.3, 612.0], [54.4, 612.0], [54.5, 613.0], [54.6, 614.0], [54.7, 614.0], [54.8, 615.0], [54.9, 615.0], [55.0, 616.0], [55.1, 617.0], [55.2, 617.0], [55.3, 618.0], [55.4, 619.0], [55.5, 620.0], [55.6, 621.0], [55.7, 621.0], [55.8, 621.0], [55.9, 622.0], [56.0, 622.0], [56.1, 623.0], [56.2, 623.0], [56.3, 624.0], [56.4, 625.0], [56.5, 625.0], [56.6, 626.0], [56.7, 626.0], [56.8, 627.0], [56.9, 627.0], [57.0, 628.0], [57.1, 628.0], [57.2, 629.0], [57.3, 629.0], [57.4, 630.0], [57.5, 630.0], [57.6, 631.0], [57.7, 631.0], [57.8, 632.0], [57.9, 632.0], [58.0, 633.0], [58.1, 634.0], [58.2, 634.0], [58.3, 635.0], [58.4, 635.0], [58.5, 636.0], [58.6, 637.0], [58.7, 638.0], [58.8, 638.0], [58.9, 639.0], [59.0, 640.0], [59.1, 640.0], [59.2, 641.0], [59.3, 642.0], [59.4, 642.0], [59.5, 643.0], [59.6, 643.0], [59.7, 644.0], [59.8, 645.0], [59.9, 645.0], [60.0, 646.0], [60.1, 646.0], [60.2, 647.0], [60.3, 647.0], [60.4, 648.0], [60.5, 648.0], [60.6, 650.0], [60.7, 650.0], [60.8, 651.0], [60.9, 651.0], [61.0, 652.0], [61.1, 653.0], [61.2, 654.0], [61.3, 654.0], [61.4, 654.0], [61.5, 655.0], [61.6, 656.0], [61.7, 657.0], [61.8, 657.0], [61.9, 658.0], [62.0, 659.0], [62.1, 659.0], [62.2, 659.0], [62.3, 660.0], [62.4, 660.0], [62.5, 661.0], [62.6, 661.0], [62.7, 662.0], [62.8, 662.0], [62.9, 663.0], [63.0, 663.0], [63.1, 664.0], [63.2, 665.0], [63.3, 665.0], [63.4, 666.0], [63.5, 667.0], [63.6, 667.0], [63.7, 668.0], [63.8, 668.0], [63.9, 669.0], [64.0, 670.0], [64.1, 670.0], [64.2, 671.0], [64.3, 671.0], [64.4, 672.0], [64.5, 672.0], [64.6, 673.0], [64.7, 674.0], [64.8, 675.0], [64.9, 675.0], [65.0, 676.0], [65.1, 676.0], [65.2, 677.0], [65.3, 677.0], [65.4, 678.0], [65.5, 679.0], [65.6, 679.0], [65.7, 679.0], [65.8, 680.0], [65.9, 681.0], [66.0, 681.0], [66.1, 682.0], [66.2, 683.0], [66.3, 683.0], [66.4, 684.0], [66.5, 685.0], [66.6, 686.0], [66.7, 686.0], [66.8, 687.0], [66.9, 688.0], [67.0, 689.0], [67.1, 689.0], [67.2, 690.0], [67.3, 691.0], [67.4, 692.0], [67.5, 693.0], [67.6, 693.0], [67.7, 693.0], [67.8, 694.0], [67.9, 695.0], [68.0, 695.0], [68.1, 696.0], [68.2, 697.0], [68.3, 697.0], [68.4, 698.0], [68.5, 698.0], [68.6, 699.0], [68.7, 699.0], [68.8, 700.0], [68.9, 701.0], [69.0, 701.0], [69.1, 702.0], [69.2, 702.0], [69.3, 703.0], [69.4, 703.0], [69.5, 704.0], [69.6, 705.0], [69.7, 705.0], [69.8, 706.0], [69.9, 707.0], [70.0, 708.0], [70.1, 708.0], [70.2, 709.0], [70.3, 710.0], [70.4, 711.0], [70.5, 712.0], [70.6, 712.0], [70.7, 713.0], [70.8, 713.0], [70.9, 715.0], [71.0, 715.0], [71.1, 716.0], [71.2, 717.0], [71.3, 718.0], [71.4, 719.0], [71.5, 719.0], [71.6, 720.0], [71.7, 721.0], [71.8, 721.0], [71.9, 722.0], [72.0, 723.0], [72.1, 724.0], [72.2, 725.0], [72.3, 726.0], [72.4, 726.0], [72.5, 727.0], [72.6, 728.0], [72.7, 729.0], [72.8, 730.0], [72.9, 731.0], [73.0, 732.0], [73.1, 732.0], [73.2, 733.0], [73.3, 734.0], [73.4, 735.0], [73.5, 735.0], [73.6, 736.0], [73.7, 737.0], [73.8, 738.0], [73.9, 739.0], [74.0, 740.0], [74.1, 741.0], [74.2, 742.0], [74.3, 742.0], [74.4, 743.0], [74.5, 744.0], [74.6, 745.0], [74.7, 746.0], [74.8, 747.0], [74.9, 747.0], [75.0, 748.0], [75.1, 750.0], [75.2, 750.0], [75.3, 751.0], [75.4, 752.0], [75.5, 753.0], [75.6, 755.0], [75.7, 756.0], [75.8, 756.0], [75.9, 758.0], [76.0, 759.0], [76.1, 760.0], [76.2, 760.0], [76.3, 761.0], [76.4, 762.0], [76.5, 763.0], [76.6, 764.0], [76.7, 766.0], [76.8, 766.0], [76.9, 768.0], [77.0, 769.0], [77.1, 770.0], [77.2, 771.0], [77.3, 773.0], [77.4, 774.0], [77.5, 775.0], [77.6, 776.0], [77.7, 778.0], [77.8, 779.0], [77.9, 780.0], [78.0, 782.0], [78.1, 783.0], [78.2, 785.0], [78.3, 786.0], [78.4, 787.0], [78.5, 788.0], [78.6, 789.0], [78.7, 790.0], [78.8, 791.0], [78.9, 792.0], [79.0, 794.0], [79.1, 795.0], [79.2, 797.0], [79.3, 797.0], [79.4, 798.0], [79.5, 799.0], [79.6, 801.0], [79.7, 804.0], [79.8, 805.0], [79.9, 807.0], [80.0, 807.0], [80.1, 809.0], [80.2, 810.0], [80.3, 811.0], [80.4, 813.0], [80.5, 814.0], [80.6, 816.0], [80.7, 818.0], [80.8, 820.0], [80.9, 820.0], [81.0, 822.0], [81.1, 825.0], [81.2, 826.0], [81.3, 829.0], [81.4, 830.0], [81.5, 832.0], [81.6, 834.0], [81.7, 835.0], [81.8, 836.0], [81.9, 838.0], [82.0, 840.0], [82.1, 841.0], [82.2, 842.0], [82.3, 843.0], [82.4, 845.0], [82.5, 847.0], [82.6, 850.0], [82.7, 853.0], [82.8, 854.0], [82.9, 856.0], [83.0, 862.0], [83.1, 864.0], [83.2, 867.0], [83.3, 868.0], [83.4, 871.0], [83.5, 873.0], [83.6, 876.0], [83.7, 878.0], [83.8, 881.0], [83.9, 885.0], [84.0, 887.0], [84.1, 889.0], [84.2, 890.0], [84.3, 892.0], [84.4, 895.0], [84.5, 897.0], [84.6, 900.0], [84.7, 902.0], [84.8, 904.0], [84.9, 907.0], [85.0, 909.0], [85.1, 912.0], [85.2, 914.0], [85.3, 916.0], [85.4, 918.0], [85.5, 921.0], [85.6, 925.0], [85.7, 927.0], [85.8, 930.0], [85.9, 933.0], [86.0, 936.0], [86.1, 939.0], [86.2, 943.0], [86.3, 946.0], [86.4, 951.0], [86.5, 955.0], [86.6, 961.0], [86.7, 963.0], [86.8, 966.0], [86.9, 971.0], [87.0, 973.0], [87.1, 977.0], [87.2, 979.0], [87.3, 982.0], [87.4, 985.0], [87.5, 988.0], [87.6, 993.0], [87.7, 997.0], [87.8, 1002.0], [87.9, 1008.0], [88.0, 1011.0], [88.1, 1014.0], [88.2, 1020.0], [88.3, 1029.0], [88.4, 1034.0], [88.5, 1038.0], [88.6, 1043.0], [88.7, 1047.0], [88.8, 1051.0], [88.9, 1054.0], [89.0, 1059.0], [89.1, 1061.0], [89.2, 1063.0], [89.3, 1065.0], [89.4, 1068.0], [89.5, 1071.0], [89.6, 1074.0], [89.7, 1077.0], [89.8, 1081.0], [89.9, 1083.0], [90.0, 1086.0], [90.1, 1088.0], [90.2, 1092.0], [90.3, 1095.0], [90.4, 1101.0], [90.5, 1106.0], [90.6, 1113.0], [90.7, 1118.0], [90.8, 1121.0], [90.9, 1126.0], [91.0, 1133.0], [91.1, 1137.0], [91.2, 1141.0], [91.3, 1146.0], [91.4, 1151.0], [91.5, 1158.0], [91.6, 1167.0], [91.7, 1172.0], [91.8, 1175.0], [91.9, 1179.0], [92.0, 1183.0], [92.1, 1189.0], [92.2, 1198.0], [92.3, 1206.0], [92.4, 1217.0], [92.5, 1233.0], [92.6, 1242.0], [92.7, 1257.0], [92.8, 1269.0], [92.9, 1285.0], [93.0, 1308.0], [93.1, 1323.0], [93.2, 1341.0], [93.3, 1352.0], [93.4, 1360.0], [93.5, 1370.0], [93.6, 1382.0], [93.7, 1390.0], [93.8, 1398.0], [93.9, 1406.0], [94.0, 1416.0], [94.1, 1421.0], [94.2, 1432.0], [94.3, 1437.0], [94.4, 1444.0], [94.5, 1449.0], [94.6, 1454.0], [94.7, 1456.0], [94.8, 1463.0], [94.9, 1470.0], [95.0, 1474.0], [95.1, 1480.0], [95.2, 1489.0], [95.3, 1497.0], [95.4, 1503.0], [95.5, 1509.0], [95.6, 1521.0], [95.7, 1528.0], [95.8, 1538.0], [95.9, 1548.0], [96.0, 1553.0], [96.1, 1559.0], [96.2, 1567.0], [96.3, 1573.0], [96.4, 1578.0], [96.5, 1582.0], [96.6, 1588.0], [96.7, 1601.0], [96.8, 1613.0], [96.9, 1621.0], [97.0, 1628.0], [97.1, 1634.0], [97.2, 1640.0], [97.3, 1647.0], [97.4, 1657.0], [97.5, 1664.0], [97.6, 1676.0], [97.7, 1683.0], [97.8, 1697.0], [97.9, 1705.0], [98.0, 1718.0], [98.1, 1730.0], [98.2, 1740.0], [98.3, 1748.0], [98.4, 1764.0], [98.5, 1772.0], [98.6, 1787.0], [98.7, 1810.0], [98.8, 1830.0], [98.9, 1855.0], [99.0, 1912.0], [99.1, 1932.0], [99.2, 1949.0], [99.3, 1969.0], [99.4, 2000.0], [99.5, 2025.0], [99.6, 2063.0], [99.7, 2148.0], [99.8, 2201.0], [99.9, 2219.0], [100.0, 2320.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2190.0, "series": [{"data": [[0.0, 81.0], [2100.0, 18.0], [2200.0, 22.0], [2300.0, 1.0], [600.0, 1802.0], [700.0, 1199.0], [800.0, 560.0], [200.0, 210.0], [900.0, 349.0], [1000.0, 290.0], [1100.0, 205.0], [300.0, 831.0], [1200.0, 82.0], [1300.0, 95.0], [1400.0, 169.0], [1500.0, 150.0], [400.0, 2169.0], [100.0, 323.0], [1600.0, 124.0], [1700.0, 95.0], [1800.0, 35.0], [1900.0, 45.0], [500.0, 2190.0], [2000.0, 26.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2300.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 514.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6912.0, "series": [{"data": [[0.0, 3645.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 6912.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 514.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 121.37087378640778, "minX": 1.79838546E12, "maxY": 140.0, "series": [{"data": [[1.79838552E12, 140.0], [1.79838558E12, 121.37087378640778], [1.79838546E12, 131.49081697276762]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838558E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 68.25, "minX": 3.0, "maxY": 1421.5, "series": [{"data": [[3.0, 823.0], [5.0, 842.6666666666666], [7.0, 843.5], [8.0, 843.0], [9.0, 646.0], [12.0, 699.3333333333334], [14.0, 704.0], [15.0, 722.0], [17.0, 831.0], [18.0, 804.0], [19.0, 865.3333333333334], [20.0, 741.0], [21.0, 717.0], [22.0, 702.6666666666666], [23.0, 438.87499999999994], [24.0, 414.5], [25.0, 131.0], [26.0, 130.5], [27.0, 527.5], [28.0, 121.75], [29.0, 303.85714285714283], [30.0, 366.5], [31.0, 369.5], [32.0, 183.5], [33.0, 256.6], [35.0, 159.66666666666666], [36.0, 522.75], [37.0, 162.625], [38.0, 153.75], [39.0, 98.5], [40.0, 101.0], [42.0, 194.4], [43.0, 263.5], [44.0, 68.25], [45.0, 113.0], [47.0, 311.3636363636364], [48.0, 278.0833333333333], [49.0, 348.5], [50.0, 218.16666666666666], [51.0, 189.33333333333334], [52.0, 238.45454545454544], [53.0, 152.75], [54.0, 145.21428571428572], [55.0, 366.0], [56.0, 125.66666666666666], [57.0, 454.1666666666667], [58.0, 68.4], [59.0, 87.57142857142857], [61.0, 202.0], [60.0, 678.3333333333334], [62.0, 285.5], [63.0, 148.5], [64.0, 218.75], [65.0, 77.75], [66.0, 322.72727272727275], [67.0, 257.5], [68.0, 142.4], [69.0, 207.63636363636363], [70.0, 224.6], [71.0, 181.9], [72.0, 185.375], [73.0, 268.72222222222223], [74.0, 146.0], [75.0, 343.0], [76.0, 119.22222222222223], [77.0, 238.88888888888889], [78.0, 108.2], [79.0, 238.38461538461542], [80.0, 217.75], [81.0, 216.41666666666669], [82.0, 173.6363636363636], [83.0, 222.55555555555551], [84.0, 91.69999999999999], [85.0, 536.5], [86.0, 718.0], [89.0, 508.42857142857144], [91.0, 598.8571428571429], [92.0, 667.5], [93.0, 555.8999999999999], [94.0, 530.0], [95.0, 438.0], [96.0, 614.4285714285714], [97.0, 739.25], [98.0, 811.25], [99.0, 716.6666666666666], [100.0, 1140.625], [101.0, 1118.6875], [103.0, 737.5], [106.0, 934.0], [104.0, 793.0], [108.0, 1279.6666666666667], [109.0, 1228.6666666666665], [110.0, 897.9999999999999], [111.0, 877.6], [112.0, 1421.5], [113.0, 1151.2916666666667], [114.0, 953.1818181818182], [115.0, 913.7500000000001], [116.0, 920.2222222222224], [117.0, 655.1874999999999], [118.0, 230.0], [119.0, 264.33333333333337], [120.0, 412.7857142857143], [121.0, 207.7222222222222], [122.0, 184.13333333333338], [123.0, 216.46153846153842], [124.0, 299.9], [125.0, 224.5], [126.0, 248.5], [127.0, 437.14285714285717], [128.0, 285.6428571428572], [129.0, 398.5], [130.0, 349.52173913043475], [131.0, 222.66666666666666], [132.0, 305.92307692307696], [133.0, 464.4285714285714], [134.0, 395.2941176470588], [135.0, 516.7142857142857], [136.0, 420.99999999999994], [137.0, 447.6363636363636], [138.0, 413.6428571428571], [139.0, 495.83333333333337], [140.0, 688.3585783585779]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[135.4925480986358, 665.7731912203055]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 140.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 1150.1666666666667, "minX": 1.79838546E12, "maxY": 2669768.816666667, "series": [{"data": [[1.79838552E12, 2669768.816666667], [1.79838558E12, 236284.7], [1.79838546E12, 2173335.1666666665]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79838552E12, 12995.766666666666], [1.79838558E12, 1150.1666666666667], [1.79838546E12, 10579.3]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838558E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 575.92427184466, "minX": 1.79838546E12, "maxY": 689.8884688090693, "series": [{"data": [[1.79838552E12, 689.8884688090693], [1.79838558E12, 575.92427184466], [1.79838546E12, 645.9178805150954]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838558E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 565.3786407766983, "minX": 1.79838546E12, "maxY": 677.1050008592548, "series": [{"data": [[1.79838552E12, 677.1050008592548], [1.79838558E12, 565.3786407766983], [1.79838546E12, 630.6907325311382]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838558E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79838546E12, "maxY": 7.675533037787648, "series": [{"data": [[1.79838552E12, 3.0647877642206733], [1.79838558E12, 0.0], [1.79838546E12, 7.675533037787648]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838558E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 48.0, "minX": 1.79838546E12, "maxY": 2320.0, "series": [{"data": [[1.79838552E12, 2092.0], [1.79838558E12, 857.0], [1.79838546E12, 2320.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79838552E12, 72.0], [1.79838558E12, 359.0], [1.79838546E12, 48.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79838552E12, 1092.0], [1.79838558E12, 726.0], [1.79838546E12, 1148.1999999999998]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79838552E12, 1855.0], [1.79838558E12, 837.8799999999999], [1.79838546E12, 2031.1799999999957]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79838552E12, 592.0], [1.79838558E12, 595.0], [1.79838546E12, 580.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79838552E12, 1456.0], [1.79838558E12, 756.0], [1.79838546E12, 1556.0999999999995]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838558E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 101.0, "minX": 8.0, "maxY": 2105.0, "series": [{"data": [[8.0, 840.0], [18.0, 502.5], [21.0, 1585.0], [24.0, 1150.5], [28.0, 874.5], [31.0, 147.0], [34.0, 696.5], [37.0, 537.0], [39.0, 101.0], [43.0, 164.0], [45.0, 1551.0], [49.0, 453.0], [53.0, 1765.0], [55.0, 146.0], [54.0, 668.0], [56.0, 140.5], [66.0, 626.0], [67.0, 895.0], [70.0, 137.0], [68.0, 1119.5], [69.0, 718.0], [74.0, 2105.0], [73.0, 1000.0], [76.0, 1140.0], [77.0, 1485.0], [79.0, 1095.0], [80.0, 153.0], [87.0, 685.5], [86.0, 731.5], [84.0, 890.5], [89.0, 1153.0], [88.0, 696.0], [91.0, 598.0], [94.0, 621.0], [93.0, 751.0], [95.0, 1084.0], [99.0, 622.0], [98.0, 562.5], [96.0, 735.0], [97.0, 618.0], [103.0, 572.5], [102.0, 670.0], [101.0, 468.0], [100.0, 615.0], [105.0, 573.0], [107.0, 668.0], [104.0, 640.0], [106.0, 987.0], [109.0, 456.0], [108.0, 651.0], [110.0, 460.0], [111.0, 433.0], [114.0, 531.0], [113.0, 534.0], [112.0, 519.5], [115.0, 523.0], [117.0, 541.0], [116.0, 520.5], [120.0, 586.5], [122.0, 437.0], [121.0, 395.0], [124.0, 481.5], [127.0, 561.0], [131.0, 393.0], [137.0, 832.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 137.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 98.0, "minX": 8.0, "maxY": 2102.5, "series": [{"data": [[8.0, 829.0], [18.0, 496.0], [21.0, 1571.0], [24.0, 647.5], [28.0, 853.5], [31.0, 137.0], [34.0, 691.5], [37.0, 535.0], [39.0, 98.0], [43.0, 161.0], [45.0, 1546.0], [49.0, 446.0], [53.0, 1759.0], [55.0, 141.0], [54.0, 666.0], [56.0, 134.5], [66.0, 600.5], [67.0, 890.0], [70.0, 133.0], [68.0, 1116.0], [69.0, 692.0], [74.0, 2102.5], [73.0, 998.0], [76.0, 1139.0], [77.0, 1470.0], [79.0, 1086.0], [80.0, 138.5], [87.0, 678.5], [86.0, 723.5], [84.0, 887.5], [89.0, 1149.0], [88.0, 688.5], [91.0, 593.0], [94.0, 610.5], [93.0, 737.5], [95.0, 1079.0], [99.0, 612.0], [98.0, 558.0], [96.0, 722.0], [97.0, 613.0], [103.0, 560.5], [102.0, 660.5], [101.0, 461.0], [100.0, 601.0], [105.0, 557.0], [107.0, 662.0], [104.0, 619.0], [106.0, 972.0], [109.0, 445.0], [108.0, 647.5], [110.0, 447.0], [111.0, 422.0], [114.0, 519.0], [113.0, 526.0], [112.0, 506.5], [115.0, 513.0], [117.0, 527.0], [116.0, 509.0], [120.0, 571.0], [122.0, 424.5], [121.0, 391.0], [124.0, 474.5], [127.0, 544.0], [131.0, 358.0], [137.0, 825.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 137.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 7.666666666666667, "minX": 1.79838546E12, "maxY": 96.75, "series": [{"data": [[1.79838552E12, 96.75], [1.79838558E12, 7.666666666666667], [1.79838546E12, 80.1]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838558E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 8.583333333333334, "minX": 1.79838546E12, "maxY": 96.98333333333333, "series": [{"data": [[1.79838552E12, 96.98333333333333], [1.79838558E12, 8.583333333333334], [1.79838546E12, 78.95]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79838558E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 8.583333333333334, "minX": 1.79838546E12, "maxY": 96.98333333333333, "series": [{"data": [[1.79838552E12, 96.98333333333333], [1.79838558E12, 8.583333333333334], [1.79838546E12, 78.95]], "isOverall": false, "label": "GET Login Page-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838558E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 8.583333333333334, "minX": 1.79838546E12, "maxY": 96.98333333333333, "series": [{"data": [[1.79838552E12, 96.98333333333333], [1.79838558E12, 8.583333333333334], [1.79838546E12, 78.95]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79838558E12, "title": "Total Transactions Per Second"}},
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

