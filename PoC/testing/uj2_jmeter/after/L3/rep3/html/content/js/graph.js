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
        data: {"result": {"minY": 37.0, "minX": 0.0, "maxY": 10138.0, "series": [{"data": [[0.0, 37.0], [0.1, 46.0], [0.2, 51.0], [0.3, 55.0], [0.4, 59.0], [0.5, 63.0], [0.6, 68.0], [0.7, 71.0], [0.8, 77.0], [0.9, 81.0], [1.0, 83.0], [1.1, 88.0], [1.2, 93.0], [1.3, 96.0], [1.4, 100.0], [1.5, 104.0], [1.6, 107.0], [1.7, 111.0], [1.8, 116.0], [1.9, 124.0], [2.0, 127.0], [2.1, 135.0], [2.2, 139.0], [2.3, 143.0], [2.4, 148.0], [2.5, 153.0], [2.6, 156.0], [2.7, 160.0], [2.8, 165.0], [2.9, 168.0], [3.0, 171.0], [3.1, 177.0], [3.2, 184.0], [3.3, 190.0], [3.4, 194.0], [3.5, 198.0], [3.6, 200.0], [3.7, 205.0], [3.8, 210.0], [3.9, 213.0], [4.0, 217.0], [4.1, 220.0], [4.2, 222.0], [4.3, 227.0], [4.4, 232.0], [4.5, 234.0], [4.6, 237.0], [4.7, 239.0], [4.8, 242.0], [4.9, 245.0], [5.0, 249.0], [5.1, 252.0], [5.2, 254.0], [5.3, 258.0], [5.4, 263.0], [5.5, 264.0], [5.6, 267.0], [5.7, 269.0], [5.8, 270.0], [5.9, 272.0], [6.0, 273.0], [6.1, 276.0], [6.2, 278.0], [6.3, 280.0], [6.4, 282.0], [6.5, 283.0], [6.6, 284.0], [6.7, 286.0], [6.8, 287.0], [6.9, 289.0], [7.0, 290.0], [7.1, 291.0], [7.2, 293.0], [7.3, 294.0], [7.4, 295.0], [7.5, 295.0], [7.6, 296.0], [7.7, 298.0], [7.8, 300.0], [7.9, 300.0], [8.0, 302.0], [8.1, 303.0], [8.2, 305.0], [8.3, 306.0], [8.4, 307.0], [8.5, 309.0], [8.6, 310.0], [8.7, 311.0], [8.8, 311.0], [8.9, 312.0], [9.0, 313.0], [9.1, 314.0], [9.2, 315.0], [9.3, 315.0], [9.4, 317.0], [9.5, 317.0], [9.6, 318.0], [9.7, 319.0], [9.8, 319.0], [9.9, 320.0], [10.0, 321.0], [10.1, 321.0], [10.2, 322.0], [10.3, 322.0], [10.4, 324.0], [10.5, 324.0], [10.6, 325.0], [10.7, 326.0], [10.8, 326.0], [10.9, 327.0], [11.0, 327.0], [11.1, 328.0], [11.2, 329.0], [11.3, 329.0], [11.4, 330.0], [11.5, 331.0], [11.6, 332.0], [11.7, 332.0], [11.8, 333.0], [11.9, 334.0], [12.0, 334.0], [12.1, 335.0], [12.2, 335.0], [12.3, 336.0], [12.4, 337.0], [12.5, 338.0], [12.6, 339.0], [12.7, 339.0], [12.8, 340.0], [12.9, 340.0], [13.0, 341.0], [13.1, 341.0], [13.2, 342.0], [13.3, 342.0], [13.4, 343.0], [13.5, 344.0], [13.6, 344.0], [13.7, 345.0], [13.8, 346.0], [13.9, 346.0], [14.0, 347.0], [14.1, 348.0], [14.2, 348.0], [14.3, 349.0], [14.4, 350.0], [14.5, 351.0], [14.6, 351.0], [14.7, 352.0], [14.8, 352.0], [14.9, 353.0], [15.0, 354.0], [15.1, 355.0], [15.2, 356.0], [15.3, 357.0], [15.4, 357.0], [15.5, 358.0], [15.6, 358.0], [15.7, 359.0], [15.8, 360.0], [15.9, 360.0], [16.0, 361.0], [16.1, 361.0], [16.2, 362.0], [16.3, 363.0], [16.4, 363.0], [16.5, 364.0], [16.6, 365.0], [16.7, 365.0], [16.8, 366.0], [16.9, 367.0], [17.0, 367.0], [17.1, 368.0], [17.2, 368.0], [17.3, 369.0], [17.4, 370.0], [17.5, 371.0], [17.6, 371.0], [17.7, 372.0], [17.8, 372.0], [17.9, 373.0], [18.0, 374.0], [18.1, 375.0], [18.2, 376.0], [18.3, 377.0], [18.4, 377.0], [18.5, 378.0], [18.6, 378.0], [18.7, 379.0], [18.8, 379.0], [18.9, 380.0], [19.0, 380.0], [19.1, 381.0], [19.2, 382.0], [19.3, 382.0], [19.4, 383.0], [19.5, 383.0], [19.6, 384.0], [19.7, 385.0], [19.8, 385.0], [19.9, 386.0], [20.0, 387.0], [20.1, 388.0], [20.2, 388.0], [20.3, 389.0], [20.4, 390.0], [20.5, 391.0], [20.6, 392.0], [20.7, 392.0], [20.8, 393.0], [20.9, 394.0], [21.0, 395.0], [21.1, 395.0], [21.2, 396.0], [21.3, 396.0], [21.4, 397.0], [21.5, 398.0], [21.6, 398.0], [21.7, 398.0], [21.8, 399.0], [21.9, 399.0], [22.0, 400.0], [22.1, 401.0], [22.2, 401.0], [22.3, 402.0], [22.4, 402.0], [22.5, 403.0], [22.6, 404.0], [22.7, 405.0], [22.8, 405.0], [22.9, 406.0], [23.0, 406.0], [23.1, 407.0], [23.2, 408.0], [23.3, 408.0], [23.4, 409.0], [23.5, 409.0], [23.6, 410.0], [23.7, 410.0], [23.8, 411.0], [23.9, 412.0], [24.0, 412.0], [24.1, 413.0], [24.2, 414.0], [24.3, 414.0], [24.4, 415.0], [24.5, 415.0], [24.6, 416.0], [24.7, 416.0], [24.8, 417.0], [24.9, 418.0], [25.0, 418.0], [25.1, 419.0], [25.2, 420.0], [25.3, 421.0], [25.4, 421.0], [25.5, 422.0], [25.6, 422.0], [25.7, 422.0], [25.8, 423.0], [25.9, 424.0], [26.0, 425.0], [26.1, 425.0], [26.2, 426.0], [26.3, 427.0], [26.4, 428.0], [26.5, 428.0], [26.6, 429.0], [26.7, 429.0], [26.8, 430.0], [26.9, 431.0], [27.0, 432.0], [27.1, 433.0], [27.2, 433.0], [27.3, 434.0], [27.4, 434.0], [27.5, 435.0], [27.6, 436.0], [27.7, 436.0], [27.8, 437.0], [27.9, 437.0], [28.0, 437.0], [28.1, 438.0], [28.2, 439.0], [28.3, 440.0], [28.4, 440.0], [28.5, 441.0], [28.6, 441.0], [28.7, 442.0], [28.8, 443.0], [28.9, 443.0], [29.0, 444.0], [29.1, 445.0], [29.2, 446.0], [29.3, 447.0], [29.4, 448.0], [29.5, 448.0], [29.6, 448.0], [29.7, 449.0], [29.8, 450.0], [29.9, 450.0], [30.0, 451.0], [30.1, 452.0], [30.2, 452.0], [30.3, 453.0], [30.4, 453.0], [30.5, 454.0], [30.6, 454.0], [30.7, 455.0], [30.8, 455.0], [30.9, 456.0], [31.0, 456.0], [31.1, 457.0], [31.2, 457.0], [31.3, 458.0], [31.4, 458.0], [31.5, 459.0], [31.6, 459.0], [31.7, 460.0], [31.8, 460.0], [31.9, 461.0], [32.0, 462.0], [32.1, 463.0], [32.2, 463.0], [32.3, 464.0], [32.4, 464.0], [32.5, 465.0], [32.6, 465.0], [32.7, 466.0], [32.8, 466.0], [32.9, 467.0], [33.0, 468.0], [33.1, 468.0], [33.2, 469.0], [33.3, 469.0], [33.4, 470.0], [33.5, 471.0], [33.6, 471.0], [33.7, 471.0], [33.8, 472.0], [33.9, 472.0], [34.0, 473.0], [34.1, 474.0], [34.2, 474.0], [34.3, 475.0], [34.4, 475.0], [34.5, 476.0], [34.6, 476.0], [34.7, 477.0], [34.8, 477.0], [34.9, 478.0], [35.0, 479.0], [35.1, 479.0], [35.2, 480.0], [35.3, 480.0], [35.4, 481.0], [35.5, 481.0], [35.6, 482.0], [35.7, 482.0], [35.8, 483.0], [35.9, 483.0], [36.0, 483.0], [36.1, 484.0], [36.2, 484.0], [36.3, 485.0], [36.4, 485.0], [36.5, 486.0], [36.6, 486.0], [36.7, 487.0], [36.8, 487.0], [36.9, 488.0], [37.0, 489.0], [37.1, 489.0], [37.2, 489.0], [37.3, 490.0], [37.4, 490.0], [37.5, 491.0], [37.6, 492.0], [37.7, 493.0], [37.8, 493.0], [37.9, 493.0], [38.0, 494.0], [38.1, 494.0], [38.2, 494.0], [38.3, 495.0], [38.4, 495.0], [38.5, 496.0], [38.6, 496.0], [38.7, 497.0], [38.8, 497.0], [38.9, 498.0], [39.0, 498.0], [39.1, 499.0], [39.2, 499.0], [39.3, 500.0], [39.4, 500.0], [39.5, 501.0], [39.6, 501.0], [39.7, 502.0], [39.8, 502.0], [39.9, 503.0], [40.0, 503.0], [40.1, 504.0], [40.2, 504.0], [40.3, 505.0], [40.4, 505.0], [40.5, 506.0], [40.6, 506.0], [40.7, 507.0], [40.8, 507.0], [40.9, 508.0], [41.0, 509.0], [41.1, 509.0], [41.2, 510.0], [41.3, 511.0], [41.4, 511.0], [41.5, 511.0], [41.6, 512.0], [41.7, 512.0], [41.8, 513.0], [41.9, 514.0], [42.0, 514.0], [42.1, 515.0], [42.2, 516.0], [42.3, 516.0], [42.4, 517.0], [42.5, 517.0], [42.6, 518.0], [42.7, 518.0], [42.8, 519.0], [42.9, 519.0], [43.0, 520.0], [43.1, 520.0], [43.2, 521.0], [43.3, 521.0], [43.4, 522.0], [43.5, 522.0], [43.6, 523.0], [43.7, 523.0], [43.8, 524.0], [43.9, 524.0], [44.0, 525.0], [44.1, 525.0], [44.2, 526.0], [44.3, 527.0], [44.4, 527.0], [44.5, 528.0], [44.6, 529.0], [44.7, 529.0], [44.8, 530.0], [44.9, 530.0], [45.0, 530.0], [45.1, 531.0], [45.2, 531.0], [45.3, 532.0], [45.4, 532.0], [45.5, 533.0], [45.6, 534.0], [45.7, 534.0], [45.8, 535.0], [45.9, 535.0], [46.0, 536.0], [46.1, 537.0], [46.2, 537.0], [46.3, 538.0], [46.4, 538.0], [46.5, 538.0], [46.6, 539.0], [46.7, 539.0], [46.8, 540.0], [46.9, 541.0], [47.0, 542.0], [47.1, 542.0], [47.2, 542.0], [47.3, 543.0], [47.4, 543.0], [47.5, 544.0], [47.6, 544.0], [47.7, 545.0], [47.8, 546.0], [47.9, 546.0], [48.0, 547.0], [48.1, 547.0], [48.2, 548.0], [48.3, 548.0], [48.4, 549.0], [48.5, 549.0], [48.6, 550.0], [48.7, 550.0], [48.8, 551.0], [48.9, 551.0], [49.0, 552.0], [49.1, 552.0], [49.2, 553.0], [49.3, 554.0], [49.4, 554.0], [49.5, 555.0], [49.6, 556.0], [49.7, 556.0], [49.8, 557.0], [49.9, 557.0], [50.0, 558.0], [50.1, 559.0], [50.2, 559.0], [50.3, 560.0], [50.4, 561.0], [50.5, 561.0], [50.6, 561.0], [50.7, 562.0], [50.8, 563.0], [50.9, 563.0], [51.0, 564.0], [51.1, 564.0], [51.2, 565.0], [51.3, 565.0], [51.4, 566.0], [51.5, 567.0], [51.6, 567.0], [51.7, 567.0], [51.8, 568.0], [51.9, 569.0], [52.0, 570.0], [52.1, 570.0], [52.2, 571.0], [52.3, 571.0], [52.4, 572.0], [52.5, 573.0], [52.6, 573.0], [52.7, 574.0], [52.8, 575.0], [52.9, 576.0], [53.0, 576.0], [53.1, 576.0], [53.2, 577.0], [53.3, 578.0], [53.4, 578.0], [53.5, 579.0], [53.6, 580.0], [53.7, 580.0], [53.8, 581.0], [53.9, 582.0], [54.0, 583.0], [54.1, 583.0], [54.2, 584.0], [54.3, 584.0], [54.4, 585.0], [54.5, 586.0], [54.6, 586.0], [54.7, 587.0], [54.8, 588.0], [54.9, 589.0], [55.0, 589.0], [55.1, 590.0], [55.2, 591.0], [55.3, 591.0], [55.4, 592.0], [55.5, 592.0], [55.6, 593.0], [55.7, 594.0], [55.8, 594.0], [55.9, 595.0], [56.0, 595.0], [56.1, 596.0], [56.2, 597.0], [56.3, 597.0], [56.4, 598.0], [56.5, 598.0], [56.6, 599.0], [56.7, 600.0], [56.8, 601.0], [56.9, 601.0], [57.0, 602.0], [57.1, 602.0], [57.2, 603.0], [57.3, 603.0], [57.4, 604.0], [57.5, 605.0], [57.6, 605.0], [57.7, 606.0], [57.8, 607.0], [57.9, 607.0], [58.0, 608.0], [58.1, 609.0], [58.2, 609.0], [58.3, 610.0], [58.4, 610.0], [58.5, 611.0], [58.6, 612.0], [58.7, 613.0], [58.8, 614.0], [58.9, 615.0], [59.0, 615.0], [59.1, 615.0], [59.2, 616.0], [59.3, 616.0], [59.4, 617.0], [59.5, 618.0], [59.6, 618.0], [59.7, 619.0], [59.8, 619.0], [59.9, 620.0], [60.0, 621.0], [60.1, 622.0], [60.2, 622.0], [60.3, 623.0], [60.4, 624.0], [60.5, 624.0], [60.6, 625.0], [60.7, 625.0], [60.8, 626.0], [60.9, 627.0], [61.0, 628.0], [61.1, 628.0], [61.2, 629.0], [61.3, 629.0], [61.4, 630.0], [61.5, 631.0], [61.6, 631.0], [61.7, 632.0], [61.8, 632.0], [61.9, 633.0], [62.0, 634.0], [62.1, 634.0], [62.2, 635.0], [62.3, 635.0], [62.4, 636.0], [62.5, 637.0], [62.6, 637.0], [62.7, 638.0], [62.8, 638.0], [62.9, 639.0], [63.0, 640.0], [63.1, 641.0], [63.2, 641.0], [63.3, 642.0], [63.4, 643.0], [63.5, 644.0], [63.6, 644.0], [63.7, 645.0], [63.8, 645.0], [63.9, 646.0], [64.0, 647.0], [64.1, 648.0], [64.2, 648.0], [64.3, 649.0], [64.4, 649.0], [64.5, 650.0], [64.6, 651.0], [64.7, 652.0], [64.8, 653.0], [64.9, 654.0], [65.0, 654.0], [65.1, 655.0], [65.2, 655.0], [65.3, 656.0], [65.4, 657.0], [65.5, 658.0], [65.6, 659.0], [65.7, 659.0], [65.8, 660.0], [65.9, 661.0], [66.0, 662.0], [66.1, 663.0], [66.2, 663.0], [66.3, 664.0], [66.4, 665.0], [66.5, 666.0], [66.6, 666.0], [66.7, 667.0], [66.8, 668.0], [66.9, 669.0], [67.0, 669.0], [67.1, 670.0], [67.2, 671.0], [67.3, 671.0], [67.4, 672.0], [67.5, 673.0], [67.6, 674.0], [67.7, 675.0], [67.8, 676.0], [67.9, 678.0], [68.0, 678.0], [68.1, 679.0], [68.2, 680.0], [68.3, 681.0], [68.4, 682.0], [68.5, 683.0], [68.6, 684.0], [68.7, 684.0], [68.8, 685.0], [68.9, 687.0], [69.0, 687.0], [69.1, 688.0], [69.2, 689.0], [69.3, 690.0], [69.4, 691.0], [69.5, 692.0], [69.6, 693.0], [69.7, 694.0], [69.8, 696.0], [69.9, 698.0], [70.0, 699.0], [70.1, 700.0], [70.2, 701.0], [70.3, 701.0], [70.4, 702.0], [70.5, 703.0], [70.6, 703.0], [70.7, 704.0], [70.8, 705.0], [70.9, 706.0], [71.0, 708.0], [71.1, 709.0], [71.2, 711.0], [71.3, 712.0], [71.4, 713.0], [71.5, 715.0], [71.6, 716.0], [71.7, 718.0], [71.8, 719.0], [71.9, 720.0], [72.0, 721.0], [72.1, 722.0], [72.2, 723.0], [72.3, 725.0], [72.4, 725.0], [72.5, 727.0], [72.6, 728.0], [72.7, 729.0], [72.8, 730.0], [72.9, 731.0], [73.0, 732.0], [73.1, 734.0], [73.2, 735.0], [73.3, 736.0], [73.4, 737.0], [73.5, 739.0], [73.6, 740.0], [73.7, 742.0], [73.8, 743.0], [73.9, 746.0], [74.0, 747.0], [74.1, 748.0], [74.2, 749.0], [74.3, 750.0], [74.4, 752.0], [74.5, 754.0], [74.6, 756.0], [74.7, 757.0], [74.8, 758.0], [74.9, 760.0], [75.0, 763.0], [75.1, 765.0], [75.2, 766.0], [75.3, 768.0], [75.4, 769.0], [75.5, 771.0], [75.6, 772.0], [75.7, 773.0], [75.8, 774.0], [75.9, 775.0], [76.0, 778.0], [76.1, 779.0], [76.2, 781.0], [76.3, 783.0], [76.4, 784.0], [76.5, 786.0], [76.6, 788.0], [76.7, 790.0], [76.8, 792.0], [76.9, 794.0], [77.0, 795.0], [77.1, 796.0], [77.2, 798.0], [77.3, 800.0], [77.4, 802.0], [77.5, 803.0], [77.6, 805.0], [77.7, 806.0], [77.8, 808.0], [77.9, 810.0], [78.0, 812.0], [78.1, 815.0], [78.2, 817.0], [78.3, 819.0], [78.4, 822.0], [78.5, 824.0], [78.6, 826.0], [78.7, 828.0], [78.8, 830.0], [78.9, 832.0], [79.0, 833.0], [79.1, 835.0], [79.2, 837.0], [79.3, 839.0], [79.4, 841.0], [79.5, 843.0], [79.6, 845.0], [79.7, 848.0], [79.8, 849.0], [79.9, 851.0], [80.0, 853.0], [80.1, 855.0], [80.2, 856.0], [80.3, 857.0], [80.4, 859.0], [80.5, 860.0], [80.6, 862.0], [80.7, 864.0], [80.8, 866.0], [80.9, 868.0], [81.0, 871.0], [81.1, 873.0], [81.2, 874.0], [81.3, 876.0], [81.4, 879.0], [81.5, 881.0], [81.6, 882.0], [81.7, 884.0], [81.8, 886.0], [81.9, 888.0], [82.0, 890.0], [82.1, 892.0], [82.2, 893.0], [82.3, 896.0], [82.4, 897.0], [82.5, 899.0], [82.6, 901.0], [82.7, 903.0], [82.8, 906.0], [82.9, 908.0], [83.0, 910.0], [83.1, 912.0], [83.2, 914.0], [83.3, 916.0], [83.4, 920.0], [83.5, 921.0], [83.6, 924.0], [83.7, 927.0], [83.8, 928.0], [83.9, 930.0], [84.0, 933.0], [84.1, 934.0], [84.2, 937.0], [84.3, 938.0], [84.4, 941.0], [84.5, 943.0], [84.6, 945.0], [84.7, 949.0], [84.8, 951.0], [84.9, 953.0], [85.0, 956.0], [85.1, 959.0], [85.2, 963.0], [85.3, 966.0], [85.4, 967.0], [85.5, 970.0], [85.6, 975.0], [85.7, 978.0], [85.8, 982.0], [85.9, 987.0], [86.0, 989.0], [86.1, 993.0], [86.2, 997.0], [86.3, 999.0], [86.4, 1003.0], [86.5, 1007.0], [86.6, 1013.0], [86.7, 1014.0], [86.8, 1017.0], [86.9, 1019.0], [87.0, 1021.0], [87.1, 1023.0], [87.2, 1026.0], [87.3, 1029.0], [87.4, 1032.0], [87.5, 1037.0], [87.6, 1042.0], [87.7, 1047.0], [87.8, 1050.0], [87.9, 1053.0], [88.0, 1056.0], [88.1, 1060.0], [88.2, 1064.0], [88.3, 1067.0], [88.4, 1070.0], [88.5, 1072.0], [88.6, 1076.0], [88.7, 1080.0], [88.8, 1082.0], [88.9, 1086.0], [89.0, 1088.0], [89.1, 1091.0], [89.2, 1093.0], [89.3, 1094.0], [89.4, 1097.0], [89.5, 1100.0], [89.6, 1101.0], [89.7, 1105.0], [89.8, 1108.0], [89.9, 1111.0], [90.0, 1115.0], [90.1, 1117.0], [90.2, 1119.0], [90.3, 1120.0], [90.4, 1123.0], [90.5, 1126.0], [90.6, 1128.0], [90.7, 1131.0], [90.8, 1134.0], [90.9, 1137.0], [91.0, 1141.0], [91.1, 1146.0], [91.2, 1151.0], [91.3, 1156.0], [91.4, 1158.0], [91.5, 1165.0], [91.6, 1176.0], [91.7, 1181.0], [91.8, 1187.0], [91.9, 1198.0], [92.0, 1204.0], [92.1, 1217.0], [92.2, 1224.0], [92.3, 1243.0], [92.4, 1253.0], [92.5, 1271.0], [92.6, 1292.0], [92.7, 1302.0], [92.8, 1321.0], [92.9, 1335.0], [93.0, 1345.0], [93.1, 1355.0], [93.2, 1373.0], [93.3, 1386.0], [93.4, 1393.0], [93.5, 1403.0], [93.6, 1420.0], [93.7, 1458.0], [93.8, 1497.0], [93.9, 1522.0], [94.0, 1536.0], [94.1, 1550.0], [94.2, 1561.0], [94.3, 1601.0], [94.4, 1673.0], [94.5, 1718.0], [94.6, 1777.0], [94.7, 1839.0], [94.8, 1893.0], [94.9, 1969.0], [95.0, 2008.0], [95.1, 2030.0], [95.2, 2049.0], [95.3, 2065.0], [95.4, 2076.0], [95.5, 2088.0], [95.6, 2098.0], [95.7, 2121.0], [95.8, 2135.0], [95.9, 2148.0], [96.0, 2166.0], [96.1, 2185.0], [96.2, 2207.0], [96.3, 2224.0], [96.4, 2240.0], [96.5, 2253.0], [96.6, 2266.0], [96.7, 2279.0], [96.8, 2289.0], [96.9, 2294.0], [97.0, 2306.0], [97.1, 2328.0], [97.2, 2338.0], [97.3, 2354.0], [97.4, 2374.0], [97.5, 2394.0], [97.6, 2419.0], [97.7, 2481.0], [97.8, 2607.0], [97.9, 2685.0], [98.0, 3029.0], [98.1, 3256.0], [98.2, 3892.0], [98.3, 4496.0], [98.4, 4765.0], [98.5, 5092.0], [98.6, 5976.0], [98.7, 7170.0], [98.8, 7847.0], [98.9, 8042.0], [99.0, 8356.0], [99.1, 9301.0], [99.2, 9678.0], [99.3, 9889.0], [99.4, 9956.0], [99.5, 10004.0], [99.6, 10010.0], [99.7, 10012.0], [99.8, 10022.0], [99.9, 10045.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1778.0, "series": [{"data": [[0.0, 141.0], [600.0, 1363.0], [700.0, 733.0], [800.0, 537.0], [900.0, 385.0], [1000.0, 323.0], [1100.0, 248.0], [1200.0, 77.0], [1300.0, 82.0], [1400.0, 34.0], [1500.0, 49.0], [1600.0, 13.0], [1700.0, 20.0], [1800.0, 20.0], [1900.0, 15.0], [2000.0, 65.0], [2100.0, 60.0], [2200.0, 79.0], [2300.0, 58.0], [2400.0, 18.0], [2500.0, 6.0], [2600.0, 14.0], [2700.0, 8.0], [2800.0, 1.0], [3000.0, 6.0], [3100.0, 3.0], [3200.0, 3.0], [3300.0, 2.0], [3400.0, 4.0], [3700.0, 1.0], [3600.0, 1.0], [3800.0, 1.0], [4000.0, 2.0], [4100.0, 1.0], [4500.0, 8.0], [4600.0, 1.0], [4400.0, 7.0], [4800.0, 7.0], [4700.0, 3.0], [4900.0, 1.0], [5100.0, 2.0], [5000.0, 1.0], [5400.0, 2.0], [5500.0, 2.0], [5600.0, 1.0], [5800.0, 1.0], [5700.0, 1.0], [5900.0, 3.0], [6500.0, 1.0], [6800.0, 1.0], [6700.0, 3.0], [6900.0, 2.0], [7100.0, 1.0], [7300.0, 2.0], [7600.0, 1.0], [7500.0, 2.0], [7700.0, 4.0], [7800.0, 2.0], [7900.0, 5.0], [8000.0, 7.0], [8100.0, 1.0], [8200.0, 2.0], [8300.0, 6.0], [8700.0, 4.0], [9100.0, 1.0], [9200.0, 2.0], [9000.0, 1.0], [9300.0, 4.0], [9600.0, 4.0], [9500.0, 3.0], [9700.0, 3.0], [9800.0, 7.0], [9900.0, 18.0], [10000.0, 51.0], [10100.0, 2.0], [100.0, 221.0], [200.0, 431.0], [300.0, 1444.0], [400.0, 1762.0], [500.0, 1778.0]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 10100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 40.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5540.0, "series": [{"data": [[0.0, 4019.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5540.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 590.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 40.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 63.66738197424891, "minX": 1.79838468E12, "maxY": 138.2495961227785, "series": [{"data": [[1.79838474E12, 138.2495961227785], [1.7983848E12, 137.2094537220493], [1.79838468E12, 63.66738197424891]], "isOverall": false, "label": "Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7983848E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 49.0, "minX": 3.0, "maxY": 850.2071365444083, "series": [{"data": [[3.0, 651.0], [5.0, 641.0], [7.0, 663.2], [9.0, 667.0], [10.0, 194.66666666666666], [12.0, 655.0], [13.0, 517.1666666666666], [14.0, 77.0], [15.0, 86.0], [16.0, 553.25], [17.0, 149.66666666666666], [18.0, 698.5], [19.0, 281.0], [20.0, 67.0], [21.0, 376.8333333333333], [22.0, 394.0], [23.0, 72.66666666666667], [24.0, 49.0], [25.0, 578.0], [26.0, 142.0], [27.0, 55.0], [28.0, 322.0], [29.0, 85.5], [30.0, 309.0], [31.0, 186.8], [32.0, 150.33333333333331], [33.0, 254.33333333333334], [34.0, 198.5], [35.0, 144.0], [36.0, 154.0], [37.0, 243.28571428571428], [38.0, 191.0], [39.0, 55.666666666666664], [40.0, 68.4], [41.0, 61.333333333333336], [42.0, 281.66666666666663], [44.0, 504.75], [45.0, 226.50000000000003], [46.0, 127.75], [47.0, 116.0], [48.0, 357.375], [49.0, 228.66666666666666], [50.0, 174.0], [51.0, 91.5], [52.0, 240.5], [53.0, 131.08333333333334], [54.0, 265.0], [55.0, 142.83333333333334], [56.0, 245.7], [57.0, 392.5], [58.0, 266.5], [59.0, 461.0], [60.0, 440.1666666666667], [61.0, 367.0], [62.0, 328.8], [63.0, 432.07692307692304], [64.0, 289.6666666666667], [65.0, 382.2666666666666], [66.0, 175.8571428571429], [67.0, 117.75], [68.0, 81.57142857142857], [69.0, 291.6363636363636], [70.0, 126.5], [71.0, 126.0], [72.0, 112.14285714285714], [73.0, 109.5], [74.0, 475.5], [75.0, 250.33333333333334], [76.0, 242.70000000000002], [77.0, 275.6666666666667], [78.0, 256.8], [79.0, 255.09999999999997], [80.0, 312.9375], [81.0, 205.53333333333333], [82.0, 136.55555555555554], [83.0, 132.66666666666666], [84.0, 302.0], [85.0, 154.6], [86.0, 289.29999999999995], [87.0, 290.9285714285714], [88.0, 213.85714285714286], [89.0, 237.8947368421053], [90.0, 163.20000000000002], [91.0, 194.93749999999997], [92.0, 227.66666666666666], [93.0, 120.25], [94.0, 216.0], [95.0, 297.66666666666663], [96.0, 192.07142857142858], [97.0, 320.6666666666667], [98.0, 387.14285714285717], [99.0, 388.04545454545456], [100.0, 317.79999999999995], [101.0, 265.1333333333334], [102.0, 219.0], [103.0, 247.2], [104.0, 212.375], [105.0, 216.9090909090909], [106.0, 178.0], [107.0, 206.53333333333333], [108.0, 208.06666666666666], [109.0, 208.5], [110.0, 258.1363636363636], [111.0, 257.0], [112.0, 337.90000000000003], [113.0, 325.2], [114.0, 450.61538461538464], [115.0, 338.27777777777777], [116.0, 356.90000000000003], [117.0, 421.64285714285717], [118.0, 369.5], [119.0, 375.5238095238095], [120.0, 395.0], [121.0, 396.6], [122.0, 429.9411764705883], [123.0, 460.0714285714286], [124.0, 358.15384615384613], [125.0, 373.6363636363636], [126.0, 359.78571428571433], [127.0, 386.3636363636364], [128.0, 370.7142857142857], [129.0, 408.05882352941177], [130.0, 328.08333333333337], [131.0, 304.00000000000006], [132.0, 394.0], [133.0, 325.42857142857144], [134.0, 309.29999999999995], [135.0, 366.81249999999994], [136.0, 295.6470588235294], [137.0, 468.75], [138.0, 397.7826086956522], [139.0, 377.2631578947368], [140.0, 850.2071365444083]], "isOverall": false, "label": "GET Login Page", "isController": false}, {"data": [[134.47786828933087, 788.0489743841421]], "isOverall": false, "label": "GET Login Page-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 140.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 1040.7333333333333, "minX": 1.79838468E12, "maxY": 2839975.4833333334, "series": [{"data": [[1.79838474E12, 2839975.4833333334], [1.7983848E12, 1604676.55], [1.79838468E12, 213795.23333333334]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79838474E12, 13824.333333333334], [1.7983848E12, 7801.033333333334], [1.79838468E12, 1040.7333333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7983848E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 173.05150214592288, "minX": 1.79838468E12, "maxY": 1242.929804698556, "series": [{"data": [[1.79838474E12, 574.7201938610659], [1.7983848E12, 1242.929804698556], [1.79838468E12, 173.05150214592288]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7983848E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 167.0922746781116, "minX": 1.79838468E12, "maxY": 1106.1876592131312, "series": [{"data": [[1.79838474E12, 553.5775444264935], [1.7983848E12, 1106.1876592131312], [1.79838468E12, 167.0922746781116]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7983848E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 3.9148032833286193, "minX": 1.79838468E12, "maxY": 14.206008583690995, "series": [{"data": [[1.79838474E12, 3.923586429725359], [1.7983848E12, 3.9148032833286193], [1.79838468E12, 14.206008583690995]], "isOverall": false, "label": "GET Login Page", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7983848E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 37.0, "minX": 1.79838468E12, "maxY": 10118.0, "series": [{"data": [[1.79838474E12, 2273.0], [1.7983848E12, 10118.0], [1.79838468E12, 524.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79838474E12, 67.0], [1.7983848E12, 200.0], [1.79838468E12, 37.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79838474E12, 846.8000000000011], [1.7983848E12, 2029.6], [1.79838468E12, 313.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79838474E12, 2121.0], [1.7983848E12, 9859.96], [1.79838468E12, 457.65999999999997]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79838474E12, 504.0], [1.7983848E12, 746.0], [1.79838468E12, 154.5]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79838474E12, 1126.0], [1.7983848E12, 2683.5999999999995], [1.79838468E12, 357.65]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7983848E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 77.0, "minX": 2.0, "maxY": 10032.0, "series": [{"data": [[2.0, 6791.0], [3.0, 3037.5], [5.0, 3893.5], [8.0, 8939.5], [9.0, 5407.0], [12.0, 121.0], [14.0, 1808.5], [20.0, 2200.0], [21.0, 8002.5], [24.0, 440.0], [26.0, 1125.5], [28.0, 1553.0], [31.0, 9937.0], [39.0, 77.0], [41.0, 2374.0], [45.0, 111.0], [46.0, 198.0], [57.0, 719.5], [62.0, 1114.5], [63.0, 605.0], [65.0, 549.0], [66.0, 1676.5], [70.0, 929.5], [75.0, 1229.0], [74.0, 710.5], [78.0, 483.5], [79.0, 1003.0], [80.0, 1059.0], [85.0, 201.5], [87.0, 682.0], [84.0, 552.5], [86.0, 887.5], [88.0, 210.5], [89.0, 1176.0], [91.0, 595.0], [93.0, 521.0], [92.0, 759.0], [95.0, 475.0], [94.0, 642.5], [99.0, 400.0], [98.0, 519.0], [97.0, 591.0], [96.0, 758.5], [100.0, 591.5], [102.0, 583.5], [101.0, 705.5], [104.0, 545.0], [106.0, 472.0], [107.0, 1193.0], [105.0, 510.5], [109.0, 510.5], [108.0, 841.0], [111.0, 573.0], [110.0, 527.5], [114.0, 420.0], [112.0, 490.5], [113.0, 734.5], [115.0, 490.0], [118.0, 473.0], [117.0, 370.0], [116.0, 487.0], [121.0, 540.5], [120.0, 412.0], [123.0, 434.0], [122.0, 677.0], [125.0, 503.0], [126.0, 398.0], [130.0, 309.5], [134.0, 494.0], [140.0, 636.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[21.0, 10032.0], [46.0, 10012.0], [26.0, 10020.5], [31.0, 10012.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 140.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 0.0, "minX": 2.0, "maxY": 9937.0, "series": [{"data": [[2.0, 6552.5], [3.0, 2972.0], [5.0, 3598.0], [8.0, 8920.5], [9.0, 5056.0], [12.0, 117.5], [14.0, 1807.5], [20.0, 2195.5], [21.0, 8001.0], [24.0, 435.5], [26.0, 1123.0], [28.0, 1552.0], [31.0, 9937.0], [39.0, 77.0], [41.0, 2360.0], [45.0, 108.0], [46.0, 197.0], [57.0, 708.5], [62.0, 1105.5], [63.0, 605.0], [65.0, 540.0], [66.0, 1660.0], [70.0, 921.0], [75.0, 1226.5], [74.0, 708.5], [78.0, 476.5], [79.0, 1000.0], [80.0, 1054.5], [85.0, 194.5], [87.0, 663.0], [84.0, 534.0], [86.0, 875.5], [88.0, 202.0], [89.0, 1168.5], [91.0, 582.0], [93.0, 463.0], [92.0, 749.0], [95.0, 458.0], [94.0, 578.0], [99.0, 392.0], [98.0, 501.0], [97.0, 569.0], [96.0, 747.0], [100.0, 571.5], [102.0, 573.0], [101.0, 698.0], [104.0, 525.5], [106.0, 458.0], [107.0, 1130.0], [105.0, 498.0], [109.0, 499.0], [108.0, 827.0], [111.0, 552.0], [110.0, 516.0], [114.0, 402.5], [112.0, 419.5], [113.0, 726.5], [115.0, 481.0], [118.0, 453.0], [117.0, 349.0], [116.0, 474.0], [121.0, 487.0], [120.0, 397.0], [123.0, 421.5], [122.0, 677.0], [125.0, 477.5], [126.0, 377.0], [130.0, 299.5], [134.0, 479.0], [140.0, 544.5]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[21.0, 0.0], [46.0, 0.0], [26.0, 0.0], [31.0, 0.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 140.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 8.1, "minX": 1.79838468E12, "maxY": 103.91666666666667, "series": [{"data": [[1.79838474E12, 103.91666666666667], [1.7983848E12, 57.8], [1.79838468E12, 8.1]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7983848E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.6666666666666666, "minX": 1.79838468E12, "maxY": 103.16666666666667, "series": [{"data": [[1.79838474E12, 103.16666666666667], [1.7983848E12, 58.21666666666667], [1.79838468E12, 7.766666666666667]], "isOverall": false, "label": "200", "isController": false}, {"data": [[1.7983848E12, 0.6666666666666666]], "isOverall": false, "label": "Non HTTP response code: java.net.SocketTimeoutException", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7983848E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.6666666666666666, "minX": 1.79838468E12, "maxY": 103.16666666666667, "series": [{"data": [[1.79838474E12, 103.16666666666667], [1.7983848E12, 58.21666666666667], [1.79838468E12, 7.766666666666667]], "isOverall": false, "label": "GET Login Page-success", "isController": false}, {"data": [[1.7983848E12, 0.6666666666666666]], "isOverall": false, "label": "GET Login Page-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7983848E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.6666666666666666, "minX": 1.79838468E12, "maxY": 103.16666666666667, "series": [{"data": [[1.79838474E12, 103.16666666666667], [1.7983848E12, 58.21666666666667], [1.79838468E12, 7.766666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.7983848E12, 0.6666666666666666]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7983848E12, "title": "Total Transactions Per Second"}},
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

