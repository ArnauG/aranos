var VIEW = (function () {
    var _path = [];
    var _currentNode;

    var GenerateStepHtml = function (step) {
        var stepHtml = $("<div class=\"row\">");
        var additionalInfo = step.HelpInformation != '';
        var txt;

        txt = "<div class=\"opcions col-xs-10 col-sm-10 col-lg-10\">";
       
        var classTxt = 'btn-option btn-success btn-lg';

        txt += "<p class='js-step "+ classTxt +"' data-stepId=" + step.Id + " title=" + DecodeText(step.HelpInformation) + ">" + DecodeText(step.Information) + "</p></div>";

        if (additionalInfo) {
            txt += "<a href=\"#aranos-modal-"+step.Id+"\" class=\".col-xs-6 .col-lg-2 btn btn-success btn-help glyphicon glyphicon-question-sign\" aria-hidden=\"true\" data-toggle=\"modal\"></a>";
        }
       
        txt += "</div>";
        txt += "</div>";

        stepHtml.append(txt);

        if (additionalInfo) {
            var modal = AddAddiotionalInfoModal(step);           
            $("#aranos-modals").append(modal);           
        }

        return stepHtml;
    };

    var DecodeText = function (value) {
        
        var decoded = value.replace(/&nbsp;/gi, " ");        
        return decoded;
    }

    var AddAddiotionalInfoModal = function (step) {
        var info = DecodeText(step.HelpInformation);
        var txt ="<div class=\"portfolio-modal modal fade\" id=\"aranos-modal-" + step.Id + "\" tabindex=\"-1\" role=\"dialog\" aria-hidden=\"true\">";
        txt+= "<div class=\"modal-content\">";
            txt+="<div class=\"close-modal\" data-dismiss=\"modal\">";
                txt+="<div class=\"lr\">";
                    txt+="<div class=\"rl\">";
                    txt+="</div>";
                txt+="</div>";
            txt+="</div>";
            txt+="<div class=\"container\">";
                txt+="<div class=\"row\">";
                    txt+="<div class=\"col-lg-8 col-lg-offset-2\">";
                        txt+="<div class=\"modal-body\">";
                        txt += "<p>"+info+"</p>";
                        txt+="</div>";
                    txt+="</div>";
                txt+="</div>";
            txt+="</div>";
        txt+="</div>";        
        return txt;
    }

    var GenerateStepListHtmlFromId = function (nodeId) {

        _currentNode = nodeId;
        var stepsList = ARANOS.GetStepsFromOrigin(nodeId);
        GenerateStepListHtmlFromList(stepsList);
    };

    var GenerateStepListHtmlFromList = function (stepsList) {

        AddQuestionsHtml(stepsList[0].Origin);
        ActivateButtons(stepsList[0].Origin);
        AddOptionsHtml(stepsList);

        if (ARANOS.GetNumberOfChilds(stepsList[0].Id) > 0) {
            AddEventsToSteps();
        }
    };

    var AddQuestionsHtml = function (originId) {
        $("#preguntes").empty();
        $("#preguntes").append(ARANOS.GetQuestion(originId).Text);
    }

    var AddOptionsHtml = function (stepsList) {
        $("#opcions").empty();
        $("#aranos-modals").empty();
        for (i = 0; i < stepsList.length; i++) {
            var step = stepsList[i];
            var stepHtml = GenerateStepHtml(step);
            $("#opcions").append(stepHtml);
        }
    };

    var AddEventsToSteps = function () {
        $(".js-step").each(function () {
            $(this).on("click", function () {
                GenerateStepListHtmlFromId($(this).attr("data-stepId"));                
                _path.push($(this).attr("data-stepId"));
            });
        });
    }

    var ActivateButtons = function (stepId) {

        var disableAtInit = stepId == "0";

        document.getElementById("inici").disabled = disableAtInit;
        document.getElementById("anterior").disabled = disableAtInit;

    }

    var Inici = function () {
        GenerateStepListHtmlFromId("0");
        _path = [];
        _path.push("0");
    }

    return {
        Init: function () {
            $("#inici").on("click", function () {
                Inici();
            });

            $("#anterior").on("click", function () {
                //var stepsList = ARANOS.GetParentSteps();
                if (_path.length > 0)
                {   
                    var node;
                    if (_path.lastIndexOf(_currentNode) >= 0) {
                        node = _path.pop();
                    }
                    node = _path.pop();
                    GenerateStepListHtmlFromId(node);
                    _path.push(node);
                } else {
                    Inici();
                }
            });

            Inici();
        }
    }
})();

$(document).ready(function () {
    VIEW.Init();
});