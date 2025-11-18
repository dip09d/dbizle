var error_icon='<span class=" icon-line-awesome-exclamation-circle" aria-hidden="true"></span>';
function FormPost(e,formType,calback) {
	var url=VPATH;
	var formID="invalid";
	var buttonsection="invalid";
	var formdata=[];
	if(formType=='Login_form'){
		var url=url+"ajax/login-check";
		formID=$(e).closest('form').attr('id');
		formdata=$('#'+formID).serialize();
		buttonsection=$(e);
		buttonval = $(e).html();
	}else if(formType=='Register_form'){
		var url=url+"ajax/signup-check";
		formID=$(e).closest('form').attr('id');
		formdata=$('#'+formID).serialize();
		buttonsection=$(e);
		buttonval = $(e).html();
	}else if(formType=='Forget_form'){
		var url=url+"ajax/forget-check";
		formID=$(e).closest('form').attr('id');
		formdata=$('#'+formID).serialize();
		buttonsection=$(e);
		buttonval = $(e).html();
	}
	buttonsection.html('<i class="fa fa-spinner fa-spin fa-fw"></i><span class="sr-only">Loading...</span>').attr('disabled','disabled');
    $.ajax({
        type: "POST",
        url: url,
        data:formdata,
        dataType: "json",
        cache: false,
		success: function(msg) {
			buttonsection.html(buttonval).removeAttr('disabled');
			if (msg['status'] == 'OK') {
				if(msg['popup_message']){
					bootbox.alert({
						title:msg['popup_title'],
						message: msg['popup_message'],
						buttons: {
						'ok': {
							label: 'Ok',
							className: 'btn-primary pull-right'
							}
						},
						callback: function () {
							if(msg['redirect']){
								window.location.replace( msg['redirect']);
								return false;
							}
					    }
					});
				}else if(msg['redirect']){
					window.location.replace( msg['redirect']);
					return false;
				}
				if(msg['calback']){
					var fnName = msg['calback'];
					var param=[];
					if(msg['calbackdata']){
						var params = msg['calbackdata'];
					}
					window[fnName](params);
					//var fn = window[msg['calback']];

				    // is object a function?
				    /*if (typeof fn === "function"){
				    	 fn.apply(null, msg['calbackdata']);
				    	 fn();
				    };*/

				}else{
					$('#'+formID).trigger('reset');
					$('#'+formID).hide();
				}
				
				clearErrors();
				
			} else if (msg['status'] == 'FAIL') {
				registerFormPostResponse(formID,msg['errors']);
			}
		},
        error: function(msg) {
            buttonsection.html(buttonval).removeAttr('disabled');
        }
    });
    return false;
}
 function registerFormPostResponse(formnameid,errors) {
    clearErrors();
	 $('#'+formnameid+' input[type="text"] , #'+formnameid+' input[type="password"], #'+formnameid+' input[type="date"], #'+formnameid+' input[type="number"] , #'+formnameid+' textarea').removeClass('is-invalid').addClass('is-valid');
    if (errors.length > 0) {
        for (i = 0; i < errors.length; i++) {
            // showError(formnameid,errors[i].id, errors[i].message);
			let fieldId = errors[i].id.replace(/\[/g, '_').replace(/\]/g, '');
			showError(formnameid, fieldId, errors[i].message);
        }
    }
   
	/*var error_ele = $('.rerror').not(':empty').offset();
	if(error_ele){
		$(window).scrollTop(error_ele.top - 150);
	}*/
}
function clearErrors() {
    $('.is-invalid').removeClass('is-invalid');
    $('.rerror').hide();
    $('.invalid-feedback').removeClass('invalid-feedback');
    
    /*$(".rtfLoading  .errmsg").remove();
	$(".rtfLoading").removeClass('rtfError');
	$(".rtfLoading").addClass('rtfOk');
	$(".rtfLoading").removeClass('rtfLoading');*/
    	
}
function showError(formnameid,field,message) {
	
	if(formnameid=='postprojectform'){
		$('#'+formnameid+' #'+field).removeClass('is-valid');
		$('#'+formnameid+' #'+field).addClass('is-invalid');
		$('#'+formnameid+' #item-'+field+'-p').removeClass('rtfTip');
		$('#'+formnameid+' #item-'+field+'-p').removeClass('rtfOk');
		$('#'+formnameid+' #item-'+field+'-p').addClass('rtfLoading');		
		$('#'+formnameid+' #item-'+field+'-p').addClass('rtfError'); 
		$('#'+formnameid+' #item-'+field+'-p .errmsg').remove();
		$('#'+formnameid+' #item-'+field+'-p .tip').prepend('<span class="errmsg errin">'+message+'<br></span>');
		$('#'+formnameid+' #item-'+field+'-p').find('.tip').show(); 
		$('#'+formnameid+' #item-'+field+'-p .realtip').slideUp('slow');
		
	}else{
		$('#'+formnameid+' #'+field).addClass('is-invalid');
		$('#'+formnameid+' #'+field+'Error').addClass('invalid-feedback').html(error_icon+' '+message).show();
		if($("#"+formnameid+" input[name=recaptcha_response_field]").length){
			Recaptcha.reload();
		}
	}
}