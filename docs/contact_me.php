<?php
// Check for empty fields
//if(empty($_POST['name'])  		||
//   empty($_POST['email']) 		||
//   empty($_POST['phone']) 		||
//   empty($_POST['message'])	||
//   !filter_var($_POST['email'],FILTER_VALIDATE_EMAIL))
//   {
//	echo "No arguments Provided!";
//	return false;
//   }
	
echo "start";
$name = "testName";//$_POST['name'];
//$email_address = $_POST['email'];
//$phone = $_POST['phone'];
$message = "test";//$_POST['message'];
	
// Create the email and send the message
$to = "info@aranos.cat"; // Add your email address inbetween the '' replacing yourname@yourdomain.com - This is where the form will send a message to.
$email_subject = "Website Contact Form:  $name";
$email_body = "You have received a new message from your website contact form.\n\n"."Here are the details:\n\nName: $name\n\nEmail: $email_address\n\nPhone: $phone\n\nMessage:\n$message";
$headers ="From: noreply@aranos.cat\n"; // This is the email address the generated message will be from. We recommend using something like noreply@yourdomain.com.
$headers .= "Reply-To: $email_address";
echo "$to";
echo "$email_subject";
echo "$email_body \r \n";
$result = mail('caffeinated@example.com', 'Mi título', 'worki');//mail($to,$email_subject,$email_body);
//mail($to,$email_subject,$email_body,$headers);
echo "&nbsp;";
if($result){
  echo "OK!!!";
}else{
  echo "NOK!!";
}
echo "$result";
return false;
?>